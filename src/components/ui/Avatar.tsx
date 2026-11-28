import { cn } from "@/lib/utils";

const tones = [
  "bg-violet-100 text-violet-700 dark:bg-violet-500/20 dark:text-violet-200",
  "bg-sky-100 text-sky-700 dark:bg-sky-500/20 dark:text-sky-200",
  "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-200",
  "bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-200",
  "bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-200",
  "bg-slate-200 text-slate-700 dark:bg-slate-500/25 dark:text-slate-200",
];

const sizes = { sm: "h-7 w-7 text-xs", md: "h-9 w-9 text-sm", lg: "h-12 w-12 text-base" };

/** 이름 첫 글자 아바타. 같은 이름은 항상 같은 색 */
export default function Avatar({ name, size = "md", className }: { name: string; size?: keyof typeof sizes; className?: string }) {
  const tone = tones[Array.from(name).reduce((a, c) => a + c.charCodeAt(0), 0) % tones.length];
  return (
    <span aria-hidden className={cn("inline-grid shrink-0 place-items-center rounded-full font-semibold", sizes[size], tone, className)}>
      {Array.from(name)[0] ?? "?"}
    </span>
  );
}
