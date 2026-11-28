import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";
import { formatDate, parseTags } from "@/lib/utils";
import ConfirmButton from "@/components/ConfirmButton";
import { SiteThumb, hostOf } from "@/components/sites/SiteCard";
import { CalendarDays, ExternalLink, Eye, Github, Pencil, Trash2 } from "lucide-react";
import Avatar from "@/components/ui/Avatar";
import BackLink from "@/components/detail/BackLink";
import LikeButton from "@/components/detail/LikeButton";
import CommentSection from "@/components/detail/CommentSection";
import { addSiteComment, deleteSite, deleteSiteComment, toggleSiteLike } from "../actions";

type Params = { params: { id: string } };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const s = await prisma.site.findUnique({ where: { id: params.id }, select: { title: true } });
  return { title: s?.title ?? "동지 홈페이지" };
}

export default async function SiteDetailPage({ params }: Params) {
  const user = await requireUser();

  const site = await prisma.site
    .update({
      where: { id: params.id },
      data: { views: { increment: 1 } },
      include: {
        author: { select: { id: true, name: true, github: true } },
        comments: { include: { author: { select: { id: true, name: true } } }, orderBy: { createdAt: "asc" } },
        _count: { select: { likes: true } },
      },
    })
    .catch(() => null);
  if (!site) notFound();

  const liked = !!(await prisma.siteLike.findUnique({
    where: { userId_siteId: { userId: user.id, siteId: site.id } },
  }));
  const canEdit = site.author.id === user.id || user.role === "ADMIN";

  return (
    <div className="container-page max-w-4xl py-8">
      <BackLink href="/sites" label="홈페이지 목록" />

      <article className="mt-4 overflow-hidden rounded-lg border border-border bg-surface">
        <SiteThumb title={site.title} className="h-40 sm:h-52" />
        <div className="p-6 sm:p-8">
          <p className="tabular-nums text-xs text-tertiary">{hostOf(site.url)}</p>
          <h1 className="mt-1 font-serif text-3xl font-medium tracking-tight sm:text-4xl">{site.title}</h1>
          <p className="mt-2 text-lg text-secondary">{site.summary}</p>

          {parseTags(site.techStack).length > 0 && (
            <ul aria-label="사용 기술" className="mt-5 flex flex-wrap gap-1.5">
              {parseTags(site.techStack).map((t) => (
                <li key={t}>
                  <Link href={`/sites?q=${encodeURIComponent(t)}`} className="badge cursor-pointer transition-colors duration-200 hover:bg-border">{t}</Link>
                </li>
              ))}
            </ul>
          )}

          <div className="mt-6 flex flex-col gap-2 sm:flex-row">
            <a href={site.url} target="_blank" rel="noopener noreferrer" className="btn-primary">
              홈페이지 방문하기 <ExternalLink className="h-4 w-4" aria-hidden />
            </a>
            {site.repoUrl && (
              <a href={site.repoUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                <Github className="h-4 w-4" aria-hidden /> GitHub 저장소
              </a>
            )}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border pt-5 text-sm text-secondary">
            <span className="flex items-center gap-2">
              <Avatar name={site.author.name} size="sm" /> <b className="text-foreground">{site.author.name}</b>
              {site.author.github && (
                <a href={`https://github.com/${site.author.github}`} target="_blank" rel="noopener noreferrer" className="cursor-pointer tabular-nums text-xs text-tertiary hover:text-primary">
                  @{site.author.github}
                </a>
              )}
            </span>
            <span className="flex items-center gap-1.5 tabular-nums text-xs"><CalendarDays className="h-4 w-4" aria-hidden /> {formatDate(site.createdAt)}</span>
            <span className="flex items-center gap-1.5 tabular-nums text-xs"><Eye className="h-4 w-4" aria-label="조회수" /> {site.views}</span>
          </div>
        </div>
      </article>

      <section className="card mt-5 p-6 sm:p-8" aria-labelledby="desc">
        <h2 id="desc" className="font-bold">소개</h2>
        <p className="mt-3 whitespace-pre-wrap break-words leading-relaxed text-secondary">{site.description}</p>
      </section>

      <div className="mt-5 flex flex-wrap items-center gap-2">
        <LikeButton action={toggleSiteLike.bind(null, site.id)} liked={liked} count={site._count.likes} />
        {canEdit && (
          <div className="ml-auto flex gap-2">
            <Link href={`/sites/${site.id}/edit`} className="btn-ghost">
              <Pencil className="h-4 w-4" aria-hidden /> 수정
            </Link>
            <form action={deleteSite.bind(null, site.id)}>
              <ConfirmButton message="이 홈페이지 소개를 삭제할까요?" className="btn-danger">
                <Trash2 className="h-4 w-4" aria-hidden /> 삭제
              </ConfirmButton>
            </form>
          </div>
        )}
      </div>

      <CommentSection
        title="피드백"
        comments={site.comments}
        me={user}
        onAdd={addSiteComment.bind(null, site.id)}
        onDelete={(id) => deleteSiteComment.bind(null, id)}
        placeholder="응원이나 개선 아이디어를 남겨주세요"
      />
    </div>
  );
}
