"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Menu, X } from "lucide-react";
import { MAIN_ACTION, isActive, navFor } from "@/lib/nav";
import { cn } from "@/lib/utils";

/** 1023px 이하: 메뉴 버튼이 전체 화면 시트를 연다 (56px 행, 아무 곳이나 누르면 닫힘) */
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
    <div className="lg:hidden">
      <button
        type="button"
        className="nav__toggle inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-md border border-border-strong text-foreground"
        aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <Menu className="h-5 w-5" aria-hidden />
      </button>

      {/* 상단바 기준이 아닌 화면 전체를 덮도록 body 로 포털 */}
      {open &&
        mounted &&
        createPortal(
          <div role="dialog" aria-modal="true" aria-label="메뉴" className="fixed inset-0 z-sheet flex flex-col bg-background" onClick={() => setOpen(false)}>
            <div className="container-page flex h-16 shrink-0 items-center justify-between border-b border-border">
              <span className="text-sm font-semibold text-tertiary">메뉴</span>
              <button type="button" className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-md border border-border-strong" aria-label="메뉴 닫기" onClick={() => setOpen(false)}>
                <X className="h-5 w-5" aria-hidden />
              </button>
            </div>
            <nav aria-label="모바일 메뉴" className="container-page flex-1 overflow-y-auto">
              {navFor(loggedIn).map(({ href, label }) => {
                const active = isActive(pathname, href);
                return (
                  <Link
                    key={href}
                    href={href}
                    onClick={() => setOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex h-14 cursor-pointer items-center border-b border-border text-lg font-medium",
                      active ? "text-foreground" : "text-secondary",
                    )}
                  >
                    {label}
                    {active && <span className="ml-3 h-0.5 w-6 bg-primary" aria-hidden />}
                  </Link>
                );
              })}
              {!loggedIn && (
                <Link href="/login" onClick={() => setOpen(false)} className="flex h-14 cursor-pointer items-center border-b border-border text-lg font-medium text-secondary">
                  로그인
                </Link>
              )}
            </nav>
            {!loggedIn && (
              <div className="container-page shrink-0 border-t border-border py-4">
                <Link href="/signup" onClick={() => setOpen(false)} className="btn-primary h-12 w-full text-base">
                  {MAIN_ACTION}
                </Link>
              </div>
            )}
          </div>,
          document.body,
        )}
    </div>
  );
}
