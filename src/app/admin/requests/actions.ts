"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";
import { mailConfigured, mailTemplates, sendMail } from "@/lib/mail";

async function requireAdmin() {
  const user = await requireUser();
  if (user.role !== "ADMIN") throw new Error("운영진만 가입 신청을 처리할 수 있습니다.");
  return user;
}

async function decide(userId: string, status: "ACTIVE" | "REJECTED") {
  await requireAdmin();
  const u = await prisma.user.update({ where: { id: userId }, data: { status, reviewedAt: new Date() }, select: { name: true, email: true } });
  // 결과 메일 (실패해도 처리는 유지)
  try {
    if (mailConfigured()) await sendMail({ to: u.email, ...(status === "ACTIVE" ? mailTemplates.approved(u.name) : mailTemplates.rejected(u.name)) });
  } catch (e) {
    console.error("[admin] result mail failed", e);
  }
  revalidatePath("/admin/requests");
  revalidatePath("/members");
  revalidatePath("/");
}

export async function approveRequest(userId: string) {
  await decide(userId, "ACTIVE");
}

export async function rejectRequest(userId: string) {
  await decide(userId, "REJECTED");
}
