"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { LogIn, Menu, X } from "lucide-react";
import { isActive, navFor } from "@/lib/nav";
import { cn } from "@/lib/utils";

export default function MobileNav({ loggedIn }: { loggedIn: boolean }) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();

  useEffect(() => setMounted(true), []);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="md:hidden">
      <button type="button" className="btn-icon" aria-label="메뉴 열기" aria-expanded={open} onClick={() => setOpen(true)}>
        <Menu className="h-5 w-5" aria-hidden />
      </button>

      {/* 상단바의 backdrop-blur 가 fixed 기준을 바꾸므로 body 로 포털 */}
      {open && mounted && createPortal(
        <>
          <div className="fixed inset-0 z-overlay bg-slate-950/40 backdrop-blur-sm" onClick={() => setOpen(false)} aria-hidden />
          <div role="dialog" aria-modal="true" aria-label="메뉴" className="fixed inset-x-3 top-3 z-sheet animate-fade-up rounded-2xl border border-border bg-surface p-3 shadow-2xl">
            <div className="flex items-center justify-between pb-2 pl-2">
              <span className="font-mono text-xs uppercase tracking-widest text-tertiary">menu</span>
              <button type="button" className="btn-icon" aria-label="메뉴 닫기" onClick={() => setOpen(false)}>
                <X className="h-5 w-5" aria-hidden />
              </button>
            </div>
            <nav aria-label="모바일 메뉴" className="grid gap-1">
              {navFor(loggedIn).map(({ href, label, icon: Icon }) => {
                const active = isActive(pathname, href);
                return (
                  <Link
                    key={href}
                    href={href}
                    onClick={() => setOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex h-12 cursor-pointer items-center gap-3 rounded-xl px-3 text-base font-medium transition-colors duration-200",
                      active ? "bg-primary-soft text-primary-soft-fg" : "text-foreground hover:bg-muted",
                    )}
                  >
                    <Icon className="h-5 w-5" aria-hidden />
                    {label}
                  </Link>
                );
              })}
              {!loggedIn && (
                <Link href="/login" onClick={() => setOpen(false)} className="flex h-12 cursor-pointer items-center gap-3 rounded-xl px-3 text-base font-medium hover:bg-muted">
                  <LogIn className="h-5 w-5" aria-hidden />
                  로그인
                </Link>
              )}
            </nav>
          </div>
        </>,
        document.body,
      )}
    </div>
  );
}
