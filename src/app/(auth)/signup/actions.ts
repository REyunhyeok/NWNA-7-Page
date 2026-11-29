"use server";

import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { emailSchema, signupSchema, usernameSchema } from "@/lib/validators";
import { checkCode, checkEmailToken, issueCode, makeEmailToken } from "@/lib/verification";
import { mailConfigured, mailTemplates, sendMail } from "@/lib/mail";

type Field = "username" | "password" | "passwordConfirm" | "name" | "email" | "emailToken" | "cohort" | "form";
export type SignupState = { errors?: Partial<Record<Field, string>> };
export type CodeResult = { ok: boolean; message: string; token?: string };

/** 이미 있는 계정이면 상태에 맞는 안내 */
async function emailTaken(email: string) {
  const u = await prisma.user.findUnique({ where: { email }, select: { status: true } });
  if (!u) return null;
  if (u.status === "PENDING") return "이 이메일로 이미 가입 신청을 했어요. 운영진 승인을 기다려 주세요.";
  if (u.status === "REJECTED") return "이 이메일의 가입 신청은 승인되지 않았어요. 운영진에게 연락해 주세요.";
  return "이미 가입된 이메일이에요. 로그인해 주세요.";
}

/** [인증번호 받기] */
export async function sendSignupCode(rawEmail: string): Promise<CodeResult> {
  const parsed = emailSchema.safeParse({ email: rawEmail });
  if (!parsed.success) return { ok: false, message: parsed.error.issues[0].message };
  const email = parsed.data.email;

  const taken = await emailTaken(email);
  if (taken) return { ok: false, message: taken };
  if (!mailConfigured()) return { ok: false, message: "메일 발송 설정이 아직 안 되어 있어요. 운영진에게 알려 주세요." };

  const issued = await issueCode(email);
  if (!issued.ok) {
    return {
      ok: false,
      message: issued.reason === "TOO_SOON" ? `인증번호는 ${issued.waitSec}초 뒤에 다시 받을 수 있어요.` : "인증번호를 너무 여러 번 요청했어요. 1시간 뒤에 다시 시도해 주세요.",
    };
  }
  try {
    await sendMail({ to: email, ...mailTemplates.code(issued.code) });
  } catch (e) {
    console.error("[signup] mail failed", e);
    return { ok: false, message: "인증번호 메일을 보내지 못했어요. 잠시 뒤 다시 시도해 주세요." };
  }
  return { ok: true, message: "인증번호를 보냈어요. 3분 안에 입력해 주세요. 메일이 안 보이면 스팸함도 확인해 주세요." };
}

/** [확인] — 맞으면 이 이메일이 인증됐다는 서명 토큰을 돌려준다 */
export async function verifySignupCode(rawEmail: string, code: string): Promise<CodeResult> {
  const parsed = emailSchema.safeParse({ email: rawEmail });
  if (!parsed.success) return { ok: false, message: parsed.error.issues[0].message };
  if (!/^\d{6}$/.test(code.trim())) return { ok: false, message: "메일로 받은 6자리 숫자를 입력하세요." };

  const result = await checkCode(parsed.data.email, code);
  if (result !== "OK") {
    return {
      ok: false,
      message: {
        WRONG: "인증번호가 맞지 않아요. 메일에 적힌 6자리를 다시 확인해 주세요.",
        EXPIRED: "인증번호 유효 시간(3분)이 지났어요. [다시 받기]를 눌러 새 번호를 받아 주세요.",
        LOCKED: "인증번호를 5번 틀렸어요. 인증번호를 다시 받아 주세요.",
        NONE: "먼저 [인증번호 받기]를 눌러 주세요.",
      }[result],
    };
  }
  return { ok: true, message: "이메일 인증을 마쳤어요.", token: makeEmailToken(parsed.data.email) };
}

/** [아이디 중복 확인] (입력칸을 벗어날 때 자동 확인) */
export async function checkUsername(raw: string): Promise<CodeResult> {
  const parsed = usernameSchema.safeParse(raw);
  if (!parsed.success) return { ok: false, message: parsed.error.issues[0].message };
  const exists = await prisma.user.findFirst({ where: { username: parsed.data }, select: { id: true } });
  return exists ? { ok: false, message: "이미 쓰고 있는 아이디예요. 다른 아이디를 입력해 주세요." } : { ok: true, message: "쓸 수 있는 아이디예요." };
}

/** [가입 신청하기] */
export async function applySignup(_prev: SignupState, formData: FormData): Promise<SignupState> {
  const parsed = signupSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    const errors: SignupState["errors"] = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as Field;
      errors[key] ??= issue.message;
    }
    return { errors };
  }
  const { username, password, name, email, emailToken, cohort } = parsed.data;

  const tokenState = checkEmailToken(email, emailToken);
  if (tokenState !== "OK") {
    return { errors: { email: tokenState === "EXPIRED" ? "이메일 인증이 30분이 지나 만료됐어요. 인증번호를 다시 받아 주세요." : "이메일 인증을 다시 해 주세요." } };
  }
  const taken = await emailTaken(email);
  if (taken) return { errors: { email: taken } };
  if (await prisma.user.findFirst({ where: { username }, select: { id: true } })) {
    return { errors: { username: "이미 쓰고 있는 아이디예요. 다른 아이디를 입력해 주세요." } };
  }

  await prisma.user.create({
    data: { username, email, name, cohort, status: "PENDING", passwordHash: await bcrypt.hash(password, 12) },
  });

  // 운영진에게 새 신청 알림 (실패해도 신청은 접수)
  try {
    const admins = await prisma.user.findMany({ where: { role: "ADMIN", status: "ACTIVE" }, select: { email: true } });
    const to = Array.from(new Set([...admins.map((a) => a.email), ...(process.env.ADMIN_NOTIFY_EMAIL ? [process.env.ADMIN_NOTIFY_EMAIL] : [])]));
    if (to.length && mailConfigured()) await sendMail({ to: to.join(","), ...mailTemplates.newRequest(name, cohort, email) });
  } catch (e) {
    console.error("[signup] admin notify failed", e);
  }

  redirect("/signup/done");
}
