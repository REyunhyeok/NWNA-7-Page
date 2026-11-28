"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { isActive, navFor } from "@/lib/nav";
import { cn } from "@/lib/utils";

export default function DesktopNav({ loggedIn }: { loggedIn: boolean }) {
  const pathname = usePathname();
  return (
    <nav aria-label="주요 메뉴" className="ml-4 hidden items-center gap-0.5 md:flex">
      {navFor(loggedIn).map(({ href, label, icon: Icon }) => {
        const active = isActive(pathname, href);
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl px-3 text-sm font-medium transition-colors duration-200",
              active ? "bg-muted text-foreground" : "text-secondary hover:bg-muted/60 hover:text-foreground",
            )}
          >
            <Icon className={cn("h-4 w-4", active ? "text-primary" : "")} aria-hidden />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
