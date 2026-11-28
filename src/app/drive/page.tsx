import type { Metadata } from "next";
import Link from "next/link";
import type { Prisma } from "@prisma/client";
import { Download, Folder, FolderOpen, HardDrive } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";
import { DRIVE_FOLDERS } from "@/lib/validators";
import { storageMode } from "@/lib/storage";
import { cn, formatBytes, formatDate } from "@/lib/utils";
import PageHeader from "@/components/ui/PageHeader";
import EmptyState from "@/components/ui/EmptyState";
import SearchForm from "@/components/ui/SearchForm";
import Avatar from "@/components/ui/Avatar";
import UploadPanel from "@/components/drive/UploadPanel";
import DeleteFileButton from "@/components/drive/DeleteFileButton";
import FileIcon from "@/components/drive/FileIcon";

export const metadata: Metadata = { title: "드라이브" };

export default async function DrivePage({ searchParams }: { searchParams: { folder?: string; q?: string } }) {
  const user = await requireUser();
  const folder = (DRIVE_FOLDERS as readonly string[]).includes(searchParams.folder ?? "") ? searchParams.folder : undefined;
  const q = searchParams.q?.trim() ?? "";

  const where: Prisma.FileItemWhereInput = {
    ...(folder ? { folder } : {}),
    ...(q ? { OR: [{ name: { contains: q, mode: "insensitive" } }, { description: { contains: q, mode: "insensitive" } }] } : {}),
  };

  const [files, counts, total] = await Promise.all([
    prisma.fileItem.findMany({
      where,
      include: { uploader: { select: { id: true, name: true } } },
      orderBy: { createdAt: "desc" },
      take: 200,
    }),
    prisma.fileItem.groupBy({ by: ["folder"], _count: true }),
    prisma.fileItem.aggregate({ _sum: { size: true } }),
  ]);
  const countOf = (f: string) => counts.find((c) => c.folder === f)?._count ?? 0;
  const all = counts.reduce((a, c) => a + c._count, 0);

  const folderLink = (f: string | undefined, label: string, n: number) => {
    const active = folder === f;
    const Icon = active ? FolderOpen : Folder;
    return (
      <Link
        key={label}
        href={f ? `/drive?folder=${encodeURIComponent(f)}` : "/drive"}
        aria-current={active ? "page" : undefined}
        className={cn(
          "flex h-11 shrink-0 cursor-pointer items-center justify-between gap-3 whitespace-nowrap rounded-md px-3 text-sm transition-colors duration-200",
          active ? "bg-primary-soft font-semibold text-primary-soft-fg" : "text-secondary hover:bg-muted hover:text-foreground",
        )}
      >
        <span className="flex items-center gap-2.5">
          <Icon className="h-4 w-4" aria-hidden /> {label}
        </span>
        <span className="tabular-nums text-xs opacity-70">{n}</span>
      </Link>
    );
  };

  return (
    <div className="container-page py-10">
      <PageHeader
        icon={FolderOpen}
        eyebrow="drive / archive"
        title="7기 자료 드라이브"
        description="강의자료·과제·프로젝트 문서를 폴더별로 모아두는 공간"
      />

      <div className="mt-8 grid gap-6 lg:grid-cols-[240px_1fr]">
        <aside className="min-w-0 space-y-4">
          <nav aria-label="폴더" className="-mx-4 flex gap-1 overflow-x-auto px-4 lg:mx-0 lg:flex-col lg:px-0">
            {folderLink(undefined, "전체", all)}
            {DRIVE_FOLDERS.map((f) => folderLink(f, f, countOf(f)))}
          </nav>
          <div className="hidden items-center gap-3 rounded-md border border-border bg-surface p-3 text-xs text-secondary lg:flex">
            <HardDrive className="h-4 w-4 text-tertiary" aria-hidden />
            전체 용량 <b className="ml-auto tabular-nums text-foreground">{formatBytes(total._sum.size ?? 0)}</b>
          </div>
        </aside>

        <div className="min-w-0 space-y-4">
          <UploadPanel defaultFolder={folder ?? "일반"} mode={storageMode} />
          <SearchForm action="/drive" q={q} placeholder="파일명, 설명 검색" hidden={{ folder }} />

          {files.length === 0 ? (
            <EmptyState
              icon={FolderOpen}
              title={q ? "검색 결과가 없어요" : "이 폴더는 비어 있어요"}
              description={q ? "다른 검색어로 찾아보세요." : "위 업로드 영역에 파일을 끌어다 놓아 첫 자료를 올려보세요."}
            />
          ) : (
            <ul className="divide-y divide-border overflow-hidden rounded-lg border border-border bg-surface">
              {files.map((f) => (
                <li key={f.id} className="flex items-center gap-3 px-4 py-3 transition-colors duration-200 hover:bg-muted/50">
                  <FileIcon name={f.name} />
                  <div className="min-w-0 flex-1">
                    <a href={`/api/files/${f.id}`} className="block cursor-pointer truncate font-medium transition-colors duration-200 hover:text-primary">
                      {f.name}
                    </a>
                    <p className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-tertiary">
                      <span className="badge px-1.5 py-0">{f.folder}</span>
                      <span className="tabular-nums">{formatBytes(f.size)}</span>
                      <span className="hidden tabular-nums sm:inline">· {formatDate(f.createdAt)}</span>
                      <span className="hidden items-center gap-1 md:inline-flex">
                        · <Avatar name={f.uploader.name} size="sm" className="h-5 w-5 text-[10px]" /> {f.uploader.name}
                      </span>
                      {f.description && <span className="w-full truncate text-secondary sm:w-auto">{f.description}</span>}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-1">
                    <a href={`/api/files/${f.id}`} className="btn-icon" aria-label={`${f.name} 내려받기 (다운로드 ${f.downloads}회)`} title={`다운로드 ${f.downloads}회`}>
                      <Download className="h-5 w-5" aria-hidden />
                    </a>
                    {(f.uploader.id === user.id || user.role === "ADMIN") && <DeleteFileButton id={f.id} name={f.name} />}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
