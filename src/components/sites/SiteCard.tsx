import Link from "next/link";
import type { Site } from "@prisma/client";
import { Eye, Heart, MessageCircle } from "lucide-react";
import { parseTags } from "@/lib/utils";
import Avatar from "@/components/ui/Avatar";

type Props = {
  site: Site & { author: { name: string }; _count: { likes: number; comments: number } };
};

export function hostOf(url: string) {
  try {
    return new URL(url).host.replace(/^www\./, "");
  } catch {
    return url;
  }
}

const palettes = ["bg-[#1B2A4A]", "bg-[#24365E]", "bg-[#111111]", "bg-[#2E3F63]"];

/** 사이트 이름 첫 글자로 만든 썸네일 (외부 이미지 요청 없이 일정한 색) */
export function SiteThumb({ title, className = "h-32" }: { title: string; className?: string }) {
  const idx = Array.from(title).reduce((a, c) => a + c.charCodeAt(0), 0) % palettes.length;
  return (
    <div aria-hidden className={`relative grid place-items-center overflow-hidden ${palettes[idx]} ${className}`}>
            <span className="relative font-serif text-4xl font-medium text-white">{Array.from(title)[0]}</span>
    </div>
  );
}

export default function SiteCard({ site }: Props) {
  return (
    <Link
      href={`/sites/${site.id}`}
      className="lift group flex cursor-pointer flex-col overflow-hidden rounded-lg border border-border bg-surface transition-colors duration-200 hover:border-foreground"
    >
      <SiteThumb title={site.title} />
      <div className="flex flex-1 flex-col p-5">
        <p className="truncate tabular-nums text-xs text-tertiary">{hostOf(site.url)}</p>
        <h3 className="mt-1 line-clamp-1 font-semibold transition-colors duration-200 group-hover:text-primary">{site.title}</h3>
        <p className="mt-1 line-clamp-2 flex-1 text-sm text-secondary">{site.summary}</p>
        <div className="mt-3 flex flex-wrap gap-1">
          {parseTags(site.techStack).slice(0, 4).map((t) => (
            <span key={t} className="badge">{t}</span>
          ))}
        </div>
        <div className="mt-4 flex items-center justify-between border-t border-border pt-3 text-xs text-secondary">
          <span className="flex min-w-0 items-center gap-2">
            <Avatar name={site.author.name} size="sm" />
            <span className="truncate">{site.author.name}</span>
          </span>
          <span className="flex shrink-0 gap-3 tabular-nums text-tertiary">
            <span className="flex items-center gap-1"><Heart className="h-3.5 w-3.5" aria-label="좋아요" />{site._count.likes}</span>
            <span className="flex items-center gap-1"><MessageCircle className="h-3.5 w-3.5" aria-label="피드백" />{site._count.comments}</span>
            <span className="flex items-center gap-1"><Eye className="h-3.5 w-3.5" aria-label="조회수" />{site.views}</span>
          </span>
        </div>
      </div>
    </Link>
  );
}
