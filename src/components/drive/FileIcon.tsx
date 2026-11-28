/** 파일 종류를 아이콘 대신 확장자 글자로 표시 (PDF, HWP …) */
export default function FileIcon({ name }: { name: string }) {
  const ext = (name.split(".").pop() ?? "").slice(0, 4).toUpperCase() || "FILE";
  return (
    <span className="grid h-10 w-12 shrink-0 place-items-center rounded-lg bg-muted text-[11px] font-bold tracking-wide text-foreground" title={`${ext} 파일`}>
      {ext}
    </span>
  );
}
