import { File, FileArchive, FileCode, FileImage, FileSpreadsheet, FileText, Presentation, type LucideIcon } from "lucide-react";

type Kind = { icon: LucideIcon; tone: string; label: string };
const kinds: Record<string, Kind> = {
  doc: { icon: FileText, tone: "bg-muted text-primary border border-border", label: "문서" },
  pdf: { icon: FileText, tone: "bg-muted text-primary border border-border", label: "PDF" },
  sheet: { icon: FileSpreadsheet, tone: "bg-muted text-primary border border-border", label: "표" },
  slide: { icon: Presentation, tone: "bg-muted text-primary border border-border", label: "발표" },
  image: { icon: FileImage, tone: "bg-muted text-primary border border-border", label: "이미지" },
  zip: { icon: FileArchive, tone: "bg-muted text-primary border border-border", label: "압축" },
  code: { icon: FileCode, tone: "bg-muted text-primary border border-border", label: "코드" },
  other: { icon: File, tone: "bg-muted text-primary border border-border", label: "파일" },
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
    <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-md ${k.tone}`} title={k.label}>
      <Icon className="h-5 w-5" aria-hidden />
    </span>
  );
}
