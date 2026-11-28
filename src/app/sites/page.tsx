import type { Metadata } from "next";
import Link from "next/link";
import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";
import PageHeader from "@/components/ui/PageHeader";
import SiteCard from "@/components/sites/SiteCard";
import EmptyState from "@/components/ui/EmptyState";
import SearchForm from "@/components/ui/SearchForm";
import SortTabs from "@/components/ui/SortTabs";
import { Globe, Plus } from "lucide-react";

export const metadata: Metadata = { title: "동지 홈페이지" };

type SearchParams = { q?: string; sort?: string };

export default async function SitesPage({ searchParams }: { searchParams: SearchParams }) {
  await requireUser();
  const q = searchParams.q?.trim() ?? "";
  const sort = searchParams.sort === "popular" ? "popular" : "latest";

  const where: Prisma.SiteWhereInput = q
    ? {
        OR: [
          { title: { contains: q, mode: "insensitive" } },
          { summary: { contains: q, mode: "insensitive" } },
          { techStack: { contains: q, mode: "insensitive" } },
          { author: { name: { contains: q, mode: "insensitive" } } },
        ],
      }
    : {};

  const sites = await prisma.site.findMany({
    where,
    include: { author: { select: { name: true } }, _count: { select: { likes: true, comments: true } } },
    orderBy: sort === "popular" ? [{ likes: { _count: "desc" } }, { views: "desc" }] : { createdAt: "desc" },
    take: 60,
  });

  const href = (s: string) => `/sites?${new URLSearchParams({ ...(q ? { q } : {}), sort: s })}`;

  return (
    <div className="container-page py-10">
      <PageHeader
        icon={Globe}
        eyebrow="showcase / sites"
        title="동지 홈페이지"
        description="7기 동지들이 직접 만든 홈페이지를 소개하고 서로 피드백을 나눠요."
        action={
          <Link href="/sites/new" className="btn-primary w-full sm:w-auto">
            <Plus className="h-4 w-4" aria-hidden /> 내 홈페이지 소개하기
          </Link>
        }
      />

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <SortTabs
            current={sort}
            items={[
              { key: "latest", label: "최신순", href: href("latest") },
              { key: "popular", label: "인기순", href: href("popular") },
            ]}
          />
          <span className="tabular-nums text-xs text-tertiary">{sites.length}개</span>
        </div>
        <SearchForm action="/sites" q={q} placeholder="이름, 기술, 만든 사람 검색" hidden={{ sort }} className="sm:w-72" />
      </div>

      <div className="mt-6">
        {sites.length === 0 ? (
          <EmptyState
            icon={Globe}
            title={q ? "검색 결과가 없어요" : "아직 소개된 홈페이지가 없어요"}
            description={q ? "다른 검색어로 찾아보세요." : "첫 번째로 내 홈페이지를 소개해 보세요."}
            action={<Link href="/sites/new" className="btn-primary"><Plus className="h-4 w-4" aria-hidden /> 내 홈페이지 소개하기</Link>}
          />
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {sites.map((s) => <SiteCard key={s.id} site={s} />)}
          </div>
        )}
      </div>
    </div>
  );
}
