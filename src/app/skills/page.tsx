import type { Metadata } from "next";
import Link from "next/link";
import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";
import { SKILL_CATEGORIES, type SkillCategory } from "@/lib/validators";
import PageHeader from "@/components/ui/PageHeader";
import SkillCard from "@/components/skills/SkillCard";
import { CATEGORY_ICONS } from "@/components/skills/categoryIcons";
import EmptyState from "@/components/ui/EmptyState";
import SearchForm from "@/components/ui/SearchForm";
import SortTabs from "@/components/ui/SortTabs";
import { Plus, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "AI 스킬" };

type SearchParams = { q?: string; category?: string; sort?: string };

export default async function SkillsPage({ searchParams }: { searchParams: SearchParams }) {
  await requireUser();
  const q = searchParams.q?.trim() ?? "";
  const category = searchParams.category as SkillCategory | undefined;
  const sort = searchParams.sort === "popular" ? "popular" : "latest";

  const where: Prisma.SkillWhereInput = {
    ...(category && category in SKILL_CATEGORIES ? { category } : {}),
    ...(q
      ? {
          OR: [
            { title: { contains: q, mode: "insensitive" } },
            { summary: { contains: q, mode: "insensitive" } },
            { tags: { contains: q, mode: "insensitive" } },
            { content: { contains: q, mode: "insensitive" } },
          ],
        }
      : {}),
  };

  const skills = await prisma.skill.findMany({
    where,
    include: { author: { select: { name: true } }, _count: { select: { likes: true, comments: true } } },
    orderBy: sort === "popular" ? [{ likes: { _count: "desc" } }, { views: "desc" }] : { createdAt: "desc" },
    take: 60,
  });

  const href = (patch: Partial<SearchParams>) => {
    const p = new URLSearchParams();
    const merged = { q, category, sort, ...patch };
    Object.entries(merged).forEach(([k, v]) => v && p.set(k, v));
    return `/skills?${p.toString()}`;
  };

  return (
    <div className="container-page py-10">
      <PageHeader
        icon={Sparkles}
        eyebrow="skills / prompts"
        title="AI 스킬 공유"
        description="동지들이 검증한 프롬프트·Claude 스킬·에이전트 워크플로우를 찾아 바로 복사해 쓰세요."
        action={
          <Link href="/skills/new" className="btn-primary w-full sm:w-auto">
            <Plus className="h-4 w-4" aria-hidden /> 스킬 공유하기
          </Link>
        }
      />

      <div className="mt-8 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <nav aria-label="카테고리" className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 lg:mx-0 lg:flex-wrap lg:px-0 lg:pb-0">
          <Link href={href({ category: undefined })} aria-current={!category ? "page" : undefined} className={cn("chip shrink-0", !category && "chip-active")}>
            전체
          </Link>
          {Object.entries(SKILL_CATEGORIES).map(([key, label]) => {
            const Icon = CATEGORY_ICONS[key as SkillCategory];
            return (
              <Link key={key} href={href({ category: key })} aria-current={category === key ? "page" : undefined} className={cn("chip shrink-0", category === key && "chip-active")}>
                <Icon className="h-4 w-4" aria-hidden /> {label}
              </Link>
            );
          })}
        </nav>
        <SearchForm action="/skills" q={q} placeholder="제목, 태그, 내용 검색" hidden={{ category, sort }} className="lg:w-72" />
      </div>

      <div className="mt-5 flex items-center justify-between">
        <SortTabs
          current={sort}
          items={[
            { key: "latest", label: "최신순", href: href({ sort: "latest" }) },
            { key: "popular", label: "인기순", href: href({ sort: "popular" }) },
          ]}
        />
        <span className="tabular-nums text-xs text-tertiary">{skills.length}개</span>
      </div>

      <div className="mt-5">
        {skills.length === 0 ? (
          <EmptyState
            icon={Sparkles}
            title={q || category ? "조건에 맞는 스킬이 없어요" : "아직 공유된 스킬이 없어요"}
            description={q || category ? "다른 검색어나 카테고리로 찾아보세요." : "내가 자주 쓰는 프롬프트 하나로 시작해 보세요."}
            action={<Link href="/skills/new" className="btn-primary"><Plus className="h-4 w-4" aria-hidden /> 첫 스킬 공유하기</Link>}
          />
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((s) => (
              <SkillCard key={s.id} skill={s} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
