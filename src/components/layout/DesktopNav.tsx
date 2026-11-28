"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { isActive, navFor } from "@/lib/nav";
import { cn } from "@/lib/utils";

export default function DesktopNav({ loggedIn }: { loggedIn: boolean }) {
  const pathname = usePathname();
  return (
    <nav aria-label="주요 메뉴" className={cn("hidden h-16 items-stretch gap-1 lg:flex", loggedIn ? "ml-8" : "absolute left-1/2 -translate-x-1/2")}>
      {navFor(loggedIn).map(({ href, label }) => {
        const active = isActive(pathname, href);
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "relative inline-flex cursor-pointer items-center whitespace-nowrap px-3 text-[15px] font-medium transition-colors duration-200",
              active
                ? "text-foreground after:absolute after:inset-x-3 after:bottom-0 after:h-0.5 after:bg-primary"
                : "text-secondary after:absolute after:inset-x-3 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-foreground after:transition-transform after:duration-200 hover:text-foreground hover:after:scale-x-100",
            )}
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
