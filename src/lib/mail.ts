import nodemailer from "nodemailer";
import { SITE, siteUrl } from "./site";

/**
 * 메일 발송 (SMTP). Gmail·네이버 메일·Resend SMTP 등 어떤 SMTP 서버든 환경 변수로 연결한다.
 *   SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, MAIL_FROM
 * 로컬 테스트용: MAIL_TRANSPORT=log 이면 메일을 보내지 않고 서버 로그에 내용을 찍는다.
 */
export function mailConfigured() {
  return process.env.MAIL_TRANSPORT === "log" || !!(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);
}

let transport: ReturnType<typeof nodemailer.createTransport> | null = null;
function getTransport() {
  if (!transport) {
    const port = Number(process.env.SMTP_PORT ?? 465);
    transport = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port,
      secure: port === 465,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    });
  }
  return transport;
}

export async function sendMail({ to, subject, text }: { to: string; subject: string; text: string }) {
  if (process.env.MAIL_TRANSPORT === "log") {
    console.log(`[mail:log] to=${to} subject=${subject}\n${text}`);
    return;
  }
  if (!mailConfigured()) throw new Error("MAIL_NOT_CONFIGURED");
  const html = `<div style="font-family:sans-serif;font-size:15px;line-height:1.7;color:#111">${text
    .split("\n")
    .map((l) => l.replace(/&/g, "&amp;").replace(/</g, "&lt;"))
    .join("<br>")}</div>`;
  await getTransport().sendMail({ from: process.env.MAIL_FROM ?? process.env.SMTP_USER, to, subject, text, html });
}

export const mailTemplates = {
  code: (code: string) => ({
    subject: `[${SITE.shortName}] 가입 인증번호 ${code}`,
    text: `${SITE.name} 가입 인증번호입니다.\n\n${code}\n\n10분 안에 가입 화면에 입력해 주세요. 직접 요청하지 않았다면 이 메일은 무시하셔도 됩니다.`,
  }),
  newRequest: (name: string, cohort: number, email: string) => ({
    subject: `[${SITE.shortName}] 새 가입 신청: ${name} (기본학교 ${cohort}기)`,
    text: `새 가입 신청이 들어왔습니다.\n\n이름: ${name}\n기수: 기본학교 ${cohort}기\n이메일: ${email}\n\n이름과 기수를 확인하고 승인해 주세요: ${siteUrl()}/admin/requests`,
  }),
  approved: (name: string) => ({
    subject: `[${SITE.shortName}] 가입이 승인되었습니다`,
    text: `${name}님, ${SITE.name} 가입이 승인되었습니다.\n\n지금 로그인할 수 있습니다: ${siteUrl()}/login`,
  }),
  rejected: (name: string) => ({
    subject: `[${SITE.shortName}] 가입 신청 결과 안내`,
    text: `${name}님, ${SITE.name} 가입 신청이 승인되지 않았습니다.\n\n기본학교 동지라면 운영진에게 따로 연락해 주세요.`,
  }),
};
