import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";
import { formatDate } from "@/lib/utils";
import PageHeader from "@/components/ui/PageHeader";
import ConfirmButton from "@/components/ConfirmButton";
import Avatar from "@/components/ui/Avatar";
import EmptyState from "@/components/ui/EmptyState";
import SearchForm from "@/components/ui/SearchForm";
import { FolderOpen, Github, Globe, ShieldCheck, Sparkles, Users } from "lucide-react";
import { removeMember, setRole } from "./actions";

export const metadata: Metadata = { title: "동지들" };

export default async function MembersPage({ searchParams }: { searchParams: { q?: string } }) {
  const me = await requireUser();
  const isAdmin = me.role === "ADMIN";

  const q = searchParams.q?.trim() ?? "";
  const members = await prisma.user.findMany({
    where: q
      ? { OR: [{ name: { contains: q, mode: "insensitive" } }, { bio: { contains: q, mode: "insensitive" } }, { github: { contains: q, mode: "insensitive" } }] }
      : {},
    orderBy: [{ role: "asc" }, { createdAt: "asc" }],
    select: {
      id: true, name: true, email: true, role: true, bio: true, github: true, createdAt: true,
      _count: { select: { skills: true, sites: true, files: true } },
    },
  });

  return (
    <div className="container-page py-10">
      <PageHeader icon={Users} eyebrow="members" title="7기 동지들" description={q ? `'${q}' 검색 결과 ${members.length}명` : `함께하는 동지 ${members.length}명`} />

      <SearchForm action="/members" q={q} placeholder="이름, 소개, GitHub 아이디로 찾기" className="mt-8 sm:max-w-sm" />

      {members.length === 0 ? (
        <div className="mt-6">
          <EmptyState icon={Users} title="찾는 동지가 없어요" description="다른 이름이나 키워드로 찾아보세요." />
        </div>
      ) : (
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {members.map((m) => (
            <li key={m.id} className="card flex flex-col">
              <div className="flex items-center gap-3">
                <Avatar name={m.name} size="lg" />
                <div className="min-w-0">
                  <p className="flex flex-wrap items-center gap-1.5 font-semibold">
                    {m.name}
                    {m.role === "ADMIN" && (
                      <span className="badge-primary">
                        <ShieldCheck className="h-3 w-3" aria-hidden /> 운영진
                      </span>
                    )}
                    {m.id === me.id && <span className="badge">나</span>}
                  </p>
                  {m.github && (
                    <a href={`https://github.com/${m.github}`} target="_blank" rel="noopener noreferrer" className="inline-flex cursor-pointer items-center gap-1 tabular-nums text-xs text-tertiary transition-colors duration-200 hover:text-primary">
                      <Github className="h-3.5 w-3.5" aria-hidden /> {m.github}
                    </a>
                  )}
                </div>
              </div>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-secondary">{m.bio || "아직 소개가 없어요."}</p>
              <dl className="mt-4 grid grid-cols-3 gap-2 border-t border-border pt-4 text-center">
                {[
                  { k: "스킬", v: m._count.skills, icon: Sparkles },
                  { k: "홈페이지", v: m._count.sites, icon: Globe },
                  { k: "자료", v: m._count.files, icon: FolderOpen },
                ].map(({ k, v, icon: Icon }) => (
                  <div key={k}>
                    <dd className="tabular-nums text-lg font-semibold">{v}</dd>
                    <dt className="flex items-center justify-center gap-1 text-xs text-tertiary">
                      <Icon className="h-3 w-3" aria-hidden /> {k}
                    </dt>
                  </div>
                ))}
              </dl>
              <p className="mt-3 text-center tabular-nums text-xs text-tertiary">{formatDate(m.createdAt)} 합류</p>

              {isAdmin && m.id !== me.id && (
                <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-dashed border-border pt-4">
                  <p className="mr-auto min-w-0 truncate text-xs text-tertiary">{m.email}</p>
                  <form action={setRole.bind(null, m.id, m.role === "ADMIN" ? "MEMBER" : "ADMIN")}>
                    <button type="submit" className="btn-ghost btn-sm">{m.role === "ADMIN" ? "운영진 해제" : "운영진 지정"}</button>
                  </form>
                  <form action={removeMember.bind(null, m.id)}>
                    <ConfirmButton message={`${m.name}님을 탈퇴 처리할까요? 작성한 스킬과 파일 기록도 함께 삭제됩니다.`} className="btn-danger btn-sm">
                      탈퇴
                    </ConfirmButton>
                  </form>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
