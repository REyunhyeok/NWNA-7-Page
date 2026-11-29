import { createHash, createHmac, randomInt, timingSafeEqual } from "crypto";
import { prisma } from "./prisma";

/** 가입용 이메일 인증번호: 6자리, 3분 유효, 코드당 5번까지 시도, 같은 이메일은 60초에 한 번·1시간에 5번까지 발송 */
export const CODE_TTL_SEC = 180;
const TTL_MS = CODE_TTL_SEC * 1000;
const RESEND_MS = 60 * 1000;
const MAX_PER_HOUR = 5;
const MAX_ATTEMPTS = 5;

function hash(email: string, code: string) {
  return createHash("sha256").update(`${code}:${email}:${process.env.NEXTAUTH_SECRET ?? ""}`).digest("hex");
}

export type IssueResult = { ok: true; code: string } | { ok: false; reason: "TOO_SOON" | "TOO_MANY"; waitSec?: number };

export async function issueCode(email: string): Promise<IssueResult> {
  const now = Date.now();
  const recent = await prisma.emailVerification.findMany({
    where: { email, createdAt: { gt: new Date(now - 60 * 60 * 1000) } },
    orderBy: { createdAt: "desc" },
  });
  if (recent[0] && now - recent[0].createdAt.getTime() < RESEND_MS) {
    return { ok: false, reason: "TOO_SOON", waitSec: Math.ceil((RESEND_MS - (now - recent[0].createdAt.getTime())) / 1000) };
  }
  if (recent.length >= MAX_PER_HOUR) return { ok: false, reason: "TOO_MANY" };

  const code = String(randomInt(0, 1_000_000)).padStart(6, "0");
  await prisma.emailVerification.create({ data: { email, codeHash: hash(email, code), expiresAt: new Date(now + TTL_MS) } });
  return { ok: true, code };
}

export type CheckResult = "OK" | "WRONG" | "EXPIRED" | "LOCKED" | "NONE";

/** 가장 최근 인증번호와 비교. 맞으면 사용 처리(consumed) */
export async function checkCode(email: string, code: string): Promise<CheckResult> {
  const v = await prisma.emailVerification.findFirst({ where: { email, consumedAt: null }, orderBy: { createdAt: "desc" } });
  if (!v) return "NONE";
  if (v.expiresAt.getTime() < Date.now()) return "EXPIRED";
  if (v.attempts >= MAX_ATTEMPTS) return "LOCKED";
  const a = Buffer.from(v.codeHash, "hex");
  const b = Buffer.from(hash(email, code.trim()), "hex");
  if (a.length !== b.length || !timingSafeEqual(a, b)) {
    await prisma.emailVerification.update({ where: { id: v.id }, data: { attempts: { increment: 1 } } });
    return "WRONG";
  }
  await prisma.emailVerification.update({ where: { id: v.id }, data: { consumedAt: new Date() } });
  return "OK";
}

/** 인증을 마친 이메일에 붙이는 서명 토큰 (30분 유효). 가입 신청 때 이메일과 함께 검사한다 */
const TOKEN_TTL_MS = 30 * 60 * 1000;
const sign = (payload: string) => createHmac("sha256", `email-verified:${process.env.NEXTAUTH_SECRET ?? ""}`).update(payload).digest("hex");

export function makeEmailToken(email: string) {
  const exp = Date.now() + TOKEN_TTL_MS;
  return `${exp}.${sign(`${email}:${exp}`)}`;
}

export function checkEmailToken(email: string, token: string): "OK" | "EXPIRED" | "INVALID" {
  const [expStr, sig] = token.split(".");
  const exp = Number(expStr);
  if (!exp || !sig) return "INVALID";
  const a = Buffer.from(sig, "hex");
  const b = Buffer.from(sign(`${email}:${exp}`), "hex");
  if (a.length !== b.length || !timingSafeEqual(a, b)) return "INVALID";
  return exp < Date.now() ? "EXPIRED" : "OK";
}
