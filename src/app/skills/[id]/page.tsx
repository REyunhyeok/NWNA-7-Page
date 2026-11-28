import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";
import { SKILL_CATEGORIES, type SkillCategory } from "@/lib/validators";
import { formatDate, parseTags } from "@/lib/utils";
import { CalendarDays, ExternalLink, Eye, Pencil, Trash2 } from "lucide-react";
import Avatar from "@/components/ui/Avatar";
import BackLink from "@/components/detail/BackLink";
import LikeButton from "@/components/detail/LikeButton";
import CommentSection from "@/components/detail/CommentSection";
import { CATEGORY_ICONS } from "@/components/skills/categoryIcons";
import CopyButton from "@/components/CopyButton";
import ConfirmButton from "@/components/ConfirmButton";
import { addComment, deleteComment, deleteSkill, toggleLike } from "../actions";

type Params = { params: { id: string } };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const s = await prisma.skill.findUnique({ where: { id: params.id }, select: { title: true } });
  return { title: s?.title ?? "스킬" };
}

export default async function SkillDetailPage({ params }: Params) {
  const user = await requireUser();

  const skill = await prisma.skill
    .update({ where: { id: params.id }, data: { views: { increment: 1 } }, include: {
      author: { select: { id: true, name: true } },
      comments: { include: { author: { select: { id: true, name: true } } }, orderBy: { createdAt: "asc" } },
      _count: { select: { likes: true } },
    } })
    .catch(() => null);
  if (!skill) notFound();

  const liked = !!(await prisma.skillLike.findUnique({
    where: { userId_skillId: { userId: user.id, skillId: skill.id } },
  }));
  const canEdit = skill.author.id === user.id || user.role === "ADMIN";

  const CatIcon = CATEGORY_ICONS[skill.category as SkillCategory];

  return (
    <div className="container-page max-w-4xl py-8">
      <BackLink href="/skills" label="스킬 목록" />

      <header className="mt-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="badge-primary">
            {CatIcon && <CatIcon className="h-3 w-3" aria-hidden />}
            {SKILL_CATEGORIES[skill.category as SkillCategory]}
          </span>
          {parseTags(skill.tags).map((t) => (
            <Link key={t} href={`/skills?q=${encodeURIComponent(t)}`} className="cursor-pointer font-mono text-xs text-tertiary transition-colors duration-200 hover:text-primary">
              #{t}
            </Link>
          ))}
        </div>
        <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">{skill.title}</h1>
        <p className="mt-2 text-lg text-secondary">{skill.summary}</p>
        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-secondary">
          <span className="flex items-center gap-2">
            <Avatar name={skill.author.name} size="sm" /> <b className="text-foreground">{skill.author.name}</b>
          </span>
          <span className="flex items-center gap-1.5 font-mono text-xs"><CalendarDays className="h-4 w-4" aria-hidden /> {formatDate(skill.createdAt)}</span>
          <span className="flex items-center gap-1.5 font-mono text-xs"><Eye className="h-4 w-4" aria-label="조회수" /> {skill.views}</span>
          {skill.sourceUrl && (
            <a href={skill.sourceUrl} target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-1">
              참고 링크 <ExternalLink className="h-3.5 w-3.5" aria-hidden />
            </a>
          )}
        </div>
      </header>

      <section aria-label="프롬프트 본문" className="mt-8 overflow-hidden rounded-2xl border border-slate-800 bg-slate-950">
        <div className="flex items-center justify-between border-b border-slate-800 py-2 pl-4 pr-2">
          <span className="flex items-center gap-2 font-mono text-xs text-slate-400">
            <span className="flex gap-1.5" aria-hidden>
              <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
              <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
              <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
            </span>
            prompt.md
          </span>
          <CopyButton text={skill.content} label="프롬프트 복사" />
        </div>
        <pre className="max-h-[60vh] overflow-auto whitespace-pre-wrap break-words p-5 font-mono text-[13px] leading-relaxed text-slate-100">
          {skill.content}
        </pre>
      </section>

      <div className="mt-5 flex flex-wrap items-center gap-2">
        <LikeButton action={toggleLike.bind(null, skill.id)} liked={liked} count={skill._count.likes} />
        {canEdit && (
          <div className="ml-auto flex gap-2">
            <Link href={`/skills/${skill.id}/edit`} className="btn-ghost">
              <Pencil className="h-4 w-4" aria-hidden /> 수정
            </Link>
            <form action={deleteSkill.bind(null, skill.id)}>
              <ConfirmButton message="이 스킬을 삭제할까요?" className="btn-danger">
                <Trash2 className="h-4 w-4" aria-hidden /> 삭제
              </ConfirmButton>
            </form>
          </div>
        )}
      </div>

      <CommentSection
        title="댓글"
        comments={skill.comments}
        me={user}
        onAdd={addComment.bind(null, skill.id)}
        onDelete={(id) => deleteComment.bind(null, id)}
        placeholder="사용 후기나 개선 아이디어를 남겨주세요"
      />
    </div>
  );
}
