import { File, FileArchive, FileCode, FileImage, FileSpreadsheet, FileText, Presentation, type LucideIcon } from "lucide-react";

type Kind = { icon: LucideIcon; tone: string; label: string };
const kinds: Record<string, Kind> = {
  doc: { icon: FileText, tone: "bg-sky-100 text-sky-700 dark:bg-sky-500/15 dark:text-sky-300", label: "문서" },
  pdf: { icon: FileText, tone: "bg-red-100 text-red-700 dark:bg-red-500/15 dark:text-red-300", label: "PDF" },
  sheet: { icon: FileSpreadsheet, tone: "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300", label: "표" },
  slide: { icon: Presentation, tone: "bg-orange-100 text-orange-700 dark:bg-orange-500/15 dark:text-orange-300", label: "발표" },
  image: { icon: FileImage, tone: "bg-violet-100 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300", label: "이미지" },
  zip: { icon: FileArchive, tone: "bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300", label: "압축" },
  code: { icon: FileCode, tone: "bg-slate-200 text-slate-700 dark:bg-slate-500/20 dark:text-slate-300", label: "코드" },
  other: { icon: File, tone: "bg-muted text-secondary", label: "파일" },
};

const byExt: Record<string, keyof typeof kinds> = {
  pdf: "pdf", doc: "doc", docx: "doc", hwp: "doc", hwpx: "doc", txt: "doc", md: "code",
  xls: "sheet", xlsx: "sheet", csv: "sheet", ppt: "slide", pptx: "slide", key: "slide",
  png: "image", jpg: "image", jpeg: "image", gif: "image", webp: "image", svg: "image",
  zip: "zip", rar: "zip", "7z": "zip", js: "code", ts: "code", py: "code", json: "code", html: "code",
};

export default function FileIcon({ name }: { name: string }) {
  const ext = name.split(".").pop()?.toLowerCase() ?? "";
  const k = kinds[byExt[ext] ?? "other"];
  const Icon = k.icon;
  return (
    <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${k.tone}`} title={k.label}>
      <Icon className="h-5 w-5" aria-hidden />
    </span>
  );
}
