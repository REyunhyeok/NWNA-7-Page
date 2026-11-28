import Link from "next/link";
import { ArrowRight, FileUp, FolderOpen, Globe, Heart, MessageCircle, Plus, Sparkles, Users } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { SKILL_CATEGORIES, type SkillCategory } from "@/lib/validators";
import { formatBytes, formatDate } from "@/lib/utils";
import Avatar from "@/components/ui/Avatar";
import FileIcon from "@/components/drive/FileIcon";
import { SiteThumb, hostOf } from "@/components/sites/SiteCard";

function greeting() {
  const h = Number(new Intl.DateTimeFormat("en-US", { hour: "numeric", hour12: false, timeZone: "Asia/Seoul" }).format(new Date()));
  if (h < 6) return "늦은 밤까지 수고 많아요";
  if (h < 12) return "좋은 아침이에요";
  if (h < 18) return "좋은 오후예요";
  return "좋은 저녁이에요";
}

function SectionHead({ title, href, icon: Icon }: { title: string; href: string; icon: typeof Sparkles }) {
  return (
    <div className="flex items-center justify-between">
      <h2 className="flex items-center gap-2 font-bold">
        <Icon className="h-5 w-5 text-primary" aria-hidden /> {title}
      </h2>
      <Link href={href} className="inline-flex h-9 cursor-pointer items-center gap-1 rounded-lg px-2 text-sm text-secondary transition-colors duration-200 hover:bg-muted hover:text-foreground">
        전체 보기 <ArrowRight className="h-4 w-4" aria-hidden />
      </Link>
    </div>
  );
}

export default async function MemberHome({ user }: { user: { id: string; name: string } }) {
  const [counts, skills, sites, files, newMembers, mine] = await Promise.all([
    Promise.all([prisma.user.count(), prisma.skill.count(), prisma.site.count(), prisma.fileItem.count()]),
    prisma.skill.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
      include: { author: { select: { name: true } }, _count: { select: { likes: true, comments: true } } },
    }),
    prisma.site.findMany({ take: 3, orderBy: { createdAt: "desc" }, include: { author: { select: { name: true } } } }),
    prisma.fileItem.findMany({ take: 5, orderBy: { createdAt: "desc" }, include: { uploader: { select: { name: true } } } }),
    prisma.user.findMany({ take: 8, orderBy: { createdAt: "desc" }, select: { id: true, name: true, bio: true } }),
    prisma.user.findUnique({ where: { id: user.id }, select: { bio: true, _count: { select: { skills: true, sites: true } } } }),
  ]);
  const [members, skillCount, siteCount, fileCount] = counts;
  const needsProfile = !mine?.bio;

  return (
    <div className="container-page py-10">
      {/* 인사 + 빠른 실행 */}
      <section className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="eyebrow">dashboard</p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
            {greeting()}, {user.name}님
          </h1>
          <p className="mt-1.5 text-secondary">오늘 동지들은 무엇을 나눴을까요?</p>
        </div>
        <div className="grid grid-cols-3 gap-2 sm:flex">
          <Link href="/skills/new" className="btn-primary">
            <Plus className="h-4 w-4" aria-hidden /> <span className="hidden sm:inline">스킬 공유</span><span className="sm:hidden">스킬</span>
          </Link>
          <Link href="/sites/new" className="btn-ghost">
            <Globe className="h-4 w-4" aria-hidden /> <span className="hidden sm:inline">홈페이지 소개</span><span className="sm:hidden">홈피</span>
          </Link>
          <Link href="/drive" className="btn-ghost">
            <FileUp className="h-4 w-4" aria-hidden /> <span className="hidden sm:inline">파일 올리기</span><span className="sm:hidden">파일</span>
          </Link>
        </div>
      </section>

      {needsProfile && (
        <Link
          href="/profile"
          className="mt-6 flex cursor-pointer items-center justify-between gap-4 rounded-2xl border border-primary/30 bg-primary-soft px-5 py-4 text-sm text-primary-soft-fg transition-colors duration-200 hover:border-primary/60"
        >
          <span>
            <b>프로필을 채워주세요.</b> 한 줄 소개와 GitHub를 적으면 동지들이 나를 더 쉽게 찾을 수 있어요.
          </span>
          <ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
        </Link>
      )}

      {/* 지표 */}
      <dl className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[
          { k: "동지", v: members, href: "/members", icon: Users },
          { k: "AI 스킬", v: skillCount, href: "/skills", icon: Sparkles },
          { k: "홈페이지", v: siteCount, href: "/sites", icon: Globe },
          { k: "자료", v: fileCount, href: "/drive", icon: FolderOpen },
        ].map(({ k, v, href, icon: Icon }) => (
          <Link key={k} href={href} className="card-interactive flex items-center justify-between p-4">
            <div>
              <dt className="text-xs text-secondary">{k}</dt>
              <dd className="mt-1 font-mono text-2xl font-semibold">{v}</dd>
            </div>
            <Icon className="h-5 w-5 text-tertiary" aria-hidden />
          </Link>
        ))}
      </dl>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        {/* 최근 스킬 */}
        <section>
          <SectionHead title="최근 AI 스킬" href="/skills" icon={Sparkles} />
          {skills.length === 0 ? (
            <p className="mt-4 rounded-2xl border border-dashed border-border-strong p-6 text-sm text-secondary">아직 스킬이 없어요. 첫 스킬을 공유해 보세요!</p>
          ) : (
            <ul className="mt-4 divide-y divide-border overflow-hidden rounded-2xl border border-border bg-surface">
              {skills.map((s) => (
                <li key={s.id}>
                  <Link href={`/skills/${s.id}`} className="flex cursor-pointer items-center gap-4 px-4 py-3.5 transition-colors duration-200 hover:bg-muted/60">
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="badge-primary shrink-0">{SKILL_CATEGORIES[s.category as SkillCategory]}</span>
                        <p className="truncate font-medium">{s.title}</p>
                      </div>
                      <p className="mt-1 truncate text-sm text-secondary">{s.summary}</p>
                    </div>
                    <div className="hidden shrink-0 items-center gap-3 font-mono text-xs text-tertiary sm:flex">
                      <span className="flex items-center gap-1"><Heart className="h-3.5 w-3.5" aria-label="좋아요" /> {s._count.likes}</span>
                      <span className="flex items-center gap-1"><MessageCircle className="h-3.5 w-3.5" aria-label="댓글" /> {s._count.comments}</span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* 새 동지 */}
        <section>
          <SectionHead title="새로 합류한 동지" href="/members" icon={Users} />
          <ul className="mt-4 grid gap-2">
            {newMembers.map((m) => (
              <li key={m.id} className="flex items-center gap-3 rounded-xl border border-border bg-surface px-3 py-2.5">
                <Avatar name={m.name} />
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">
                    {m.name} {m.id === user.id && <span className="badge ml-1">나</span>}
                  </p>
                  <p className="truncate text-xs text-tertiary">{m.bio || "아직 소개가 없어요"}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* 최근 홈페이지 */}
        <section>
          <SectionHead title="최근 소개된 홈페이지" href="/sites" icon={Globe} />
          {sites.length === 0 ? (
            <p className="mt-4 rounded-2xl border border-dashed border-border-strong p-6 text-sm text-secondary">첫 번째로 내 홈페이지를 소개해 보세요!</p>
          ) : (
            <div className="mt-4 grid gap-3 sm:grid-cols-3 lg:grid-cols-3">
              {sites.map((s) => (
                <Link key={s.id} href={`/sites/${s.id}`} className="group cursor-pointer overflow-hidden rounded-2xl border border-border bg-surface transition-colors duration-200 hover:border-primary/40">
                  <SiteThumb title={s.title} className="h-20" />
                  <div className="p-3">
                    <p className="truncate text-sm font-semibold group-hover:text-primary">{s.title}</p>
                    <p className="truncate font-mono text-xs text-tertiary">{hostOf(s.url)}</p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>

        {/* 최근 자료 */}
        <section>
          <SectionHead title="최근 올라온 자료" href="/drive" icon={FolderOpen} />
          {files.length === 0 ? (
            <p className="mt-4 rounded-2xl border border-dashed border-border-strong p-6 text-sm text-secondary">아직 올라온 자료가 없어요.</p>
          ) : (
            <ul className="mt-4 grid gap-2">
              {files.map((f) => (
                <li key={f.id}>
                  <a href={`/api/files/${f.id}`} className="flex cursor-pointer items-center gap-3 rounded-xl border border-border bg-surface px-3 py-2.5 transition-colors duration-200 hover:border-primary/40">
                    <FileIcon name={f.name} />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">{f.name}</p>
                      <p className="truncate font-mono text-xs text-tertiary">
                        {f.folder} · {formatBytes(f.size)} · {formatDate(f.createdAt)}
                      </p>
                    </div>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
