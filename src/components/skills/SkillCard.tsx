import Link from "next/link";
import type { Skill } from "@prisma/client";
import { SKILL_CATEGORIES, type SkillCategory } from "@/lib/validators";
import { formatDate, parseTags } from "@/lib/utils";
import Avatar from "@/components/ui/Avatar";

type Props = {
  skill: Skill & { author: { name: string }; _count: { likes: number; comments: number } };
};

export default function SkillCard({ skill }: Props) {
  return (
    <Link href={`/skills/${skill.id}`} className="card-interactive group flex flex-col">
      <div className="flex items-center justify-between">
        <span className="badge-primary"> 
          {SKILL_CATEGORIES[skill.category as SkillCategory] ?? skill.category}
        </span>
        <span className="tabular-nums text-xs text-tertiary">{formatDate(skill.createdAt)}</span>
      </div>
      <h3 className="mt-3 line-clamp-1 font-semibold transition-colors duration-200 group-hover:text-primary">{skill.title}</h3>
      <p className="mt-1 line-clamp-2 flex-1 text-sm text-secondary">{skill.summary}</p>
      <div className="mt-3 flex flex-wrap gap-x-2 gap-y-1">
        {parseTags(skill.tags).slice(0, 4).map((t) => (
          <span key={t} className="tabular-nums text-xs text-tertiary">#{t}</span>
        ))}
      </div>
      <div className="mt-4 flex items-center justify-between border-t border-border pt-3 text-xs text-secondary">
        <span className="flex min-w-0 items-center gap-2">
          <Avatar name={skill.author.name} size="sm" />
          <span className="truncate">{skill.author.name}</span>
        </span>
        <span className="flex shrink-0 gap-3 tabular-nums text-tertiary">
          <span>좋아요 {skill._count.likes}</span>
          <span>댓글 {skill._count.comments}</span>
          <span>조회 {skill.views}</span>
        </span>
      </div>
    </Link>
  );
}
