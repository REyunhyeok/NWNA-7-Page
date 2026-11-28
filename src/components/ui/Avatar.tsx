import { cn } from "@/lib/utils";

// 네이비·회색 계열만 사용
const tones = [
  "bg-primary text-primary-fg",
  "bg-muted text-foreground border border-border",
  "bg-foreground text-background",
];
const sizes = { sm: "h-7 w-7 text-xs", md: "h-9 w-9 text-sm", lg: "h-12 w-12 text-base" };

export default function Avatar({ name, size = "md", className }: { name: string; size?: keyof typeof sizes; className?: string }) {
  const tone = tones[Array.from(name).reduce((a, c) => a + c.charCodeAt(0), 0) % tones.length];
  return (
    <span aria-hidden className={cn("inline-grid shrink-0 place-items-center rounded-full font-semibold", sizes[size], tone, className)}>
      {Array.from(name)[0] ?? "?"}
    </span>
  );
}
