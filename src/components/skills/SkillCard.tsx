import Link from "next/link";
import type { Skill } from "@prisma/client";
import { Eye, Heart, MessageCircle } from "lucide-react";
import { SKILL_CATEGORIES, type SkillCategory } from "@/lib/validators";
import { formatDate, parseTags } from "@/lib/utils";
import Avatar from "@/components/ui/Avatar";
import { CATEGORY_ICONS } from "./categoryIcons";

type Props = {
  skill: Skill & { author: { name: string }; _count: { likes: number; comments: number } };
};

export default function SkillCard({ skill }: Props) {
  const Icon = CATEGORY_ICONS[skill.category as SkillCategory];
  return (
    <Link href={`/skills/${skill.id}`} className="card-interactive group flex flex-col">
      <div className="flex items-center justify-between">
        <span className="badge-primary">
          {Icon && <Icon className="h-3 w-3" aria-hidden />}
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
          <span className="flex items-center gap-1"><Heart className="h-3.5 w-3.5" aria-label="좋아요" />{skill._count.likes}</span>
          <span className="flex items-center gap-1"><MessageCircle className="h-3.5 w-3.5" aria-label="댓글" />{skill._count.comments}</span>
          <span className="flex items-center gap-1"><Eye className="h-3.5 w-3.5" aria-label="조회수" />{skill.views}</span>
        </span>
      </div>
    </Link>
  );
}
