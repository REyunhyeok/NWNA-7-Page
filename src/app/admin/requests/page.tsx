import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";
import { formatDate } from "@/lib/utils";
import { mailConfigured } from "@/lib/mail";
import PageHeader from "@/components/ui/PageHeader";
import EmptyState from "@/components/ui/EmptyState";
import SubmitButton from "@/components/SubmitButton";
import ConfirmButton from "@/components/ConfirmButton";
import { approveRequest, rejectRequest } from "./actions";

export const metadata: Metadata = { title: "가입 신청 관리" };

export default async function RequestsPage() {
  const me = await requireUser();
  if (me.role !== "ADMIN") redirect("/");

  const [pending, rejected] = await Promise.all([
    prisma.user.findMany({ where: { status: "PENDING" }, orderBy: { createdAt: "asc" }, select: { id: true, name: true, cohort: true, username: true, email: true, createdAt: true } }),
    prisma.user.findMany({ where: { status: "REJECTED" }, orderBy: { reviewedAt: "desc" }, take: 20, select: { id: true, name: true, cohort: true, email: true, reviewedAt: true } }),
  ]);

  return (
    <div className="container-page py-12">
      <PageHeader title="가입 신청" description={`승인을 기다리는 신청 ${pending.length}건. 이름과 기수를 확인하고 맞으면 승인하세요.`} />

      {!mailConfigured() && (
        <p role="status" className="mt-6 rounded-2xl border border-danger/40 bg-danger-soft px-5 py-4 text-sm font-medium text-danger">
          메일 발송 설정(SMTP)이 없어 인증번호와 승인 메일이 나가지 않습니다. README의 &lsquo;메일 설정&rsquo;을 확인해 주세요.
        </p>
      )}

      <section aria-labelledby="pending-h" className="mt-10">
        <h2 id="pending-h" className="font-display text-3xl">대기 중</h2>
        {pending.length === 0 ? (
          <div className="mt-5">
            <EmptyState title="새 신청이 없어요" description="새 가입 신청이 들어오면 운영진 이메일로도 알려 드립니다." />
          </div>
        ) : (
          <ul className="mt-5 grid gap-4">
            {pending.map((u) => (
              <li key={u.id} className="grid gap-4 rounded-[20px] bg-muted p-6 md:grid-cols-[1fr_auto] md:items-center">
                <div className="min-w-0">
                  <p className="font-display text-4xl">
                    {u.name} <span className="text-secondary">· {u.cohort ? `${u.cohort}기` : "기수 없음"}</span>
                  </p>
                  <p className="mt-2 truncate text-sm text-secondary">
                    아이디 {u.username ?? "-"} · {u.email} · <span className="tabular-nums">{formatDate(u.createdAt)}</span> 신청
                  </p>
                </div>
                <div className="flex gap-2">
                  <form action={approveRequest.bind(null, u.id)}>
                    <SubmitButton className="btn-primary h-12 px-7" pendingText="승인하는 중…">
                      승인
                    </SubmitButton>
                  </form>
                  <form action={rejectRequest.bind(null, u.id)}>
                    <ConfirmButton message={`${u.name}님의 가입 신청을 거절할까요? 신청자에게 결과 메일이 갑니다.`} className="btn-danger h-12 px-6">
                      거절
                    </ConfirmButton>
                  </form>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      {rejected.length > 0 && (
        <section aria-labelledby="rejected-h" className="mt-14">
          <h2 id="rejected-h" className="font-display text-3xl">거절한 신청</h2>
          <p className="mt-2 text-secondary">잘못 거절했다면 여기서 다시 승인할 수 있습니다.</p>
          <ul className="mt-5 divide-y divide-border border-y border-border">
            {rejected.map((u) => (
              <li key={u.id} className="flex flex-wrap items-center justify-between gap-3 py-4">
                <div className="min-w-0">
                  <p className="font-semibold">
                    {u.name} · {u.cohort ? `${u.cohort}기` : "기수 없음"} <span className="font-normal text-secondary">· {u.email}</span>
                  </p>
                </div>
                <form action={approveRequest.bind(null, u.id)}>
                  <SubmitButton className="btn-ghost btn-sm" pendingText="승인하는 중…">
                    다시 승인
                  </SubmitButton>
                </form>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
