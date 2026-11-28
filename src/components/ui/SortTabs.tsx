import Link from "next/link";
import { cn } from "@/lib/utils";

export default function SortTabs({ items, current }: { items: { key: string; label: string; href: string }[]; current: string }) {
  return (
    <div role="tablist" aria-label="정렬" className="inline-flex rounded-md border border-border bg-surface p-1">
      {items.map((i) => (
        <Link
          key={i.key}
          href={i.href}
          role="tab"
          aria-selected={current === i.key}
          className={cn(
            "inline-flex h-8 cursor-pointer items-center rounded-lg px-3 text-sm font-medium transition-colors duration-200",
            current === i.key ? "bg-muted text-foreground" : "text-tertiary hover:text-foreground",
          )}
        >
          {i.label}
        </Link>
      ))}
    </div>
  );
}
