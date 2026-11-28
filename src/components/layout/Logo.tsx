import Link from "next/link";

export default function Logo() {
  return (
    <Link href="/" className="flex shrink-0 cursor-pointer items-center gap-2.5 rounded-lg font-bold tracking-tight" aria-label="기본학교 7기 홈">
      <span className="grid h-8 w-8 place-items-center rounded-lg bg-foreground font-mono text-sm text-background">7</span>
      <span className="hidden sm:inline">기본학교 7기</span>
    </Link>
  );
}
