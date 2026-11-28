"use client";

import Link from "next/link";
import { signOut } from "next-auth/react";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, LogOut, ShieldCheck, UserRound } from "lucide-react";
import Avatar from "@/components/ui/Avatar";

export default function UserMenu({ name, role }: { name: string; role: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDown = (e: MouseEvent) => ref.current && !ref.current.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`${name} 계정 메뉴`}
        className="flex h-11 cursor-pointer items-center gap-2 rounded-xl px-1.5 transition-colors duration-200 hover:bg-muted sm:pr-2.5"
      >
        <Avatar name={name} size="sm" />
        <span className="hidden max-w-[7rem] truncate text-sm font-medium sm:inline">{name}</span>
        <ChevronDown className="hidden h-4 w-4 text-tertiary sm:block" aria-hidden />
      </button>
      {open && (
        <div role="menu" className="absolute right-0 z-dropdown mt-2 w-56 overflow-hidden rounded-2xl border border-border bg-surface p-1.5 shadow-xl">
          <div className="px-3 py-2.5">
            <p className="truncate text-sm font-semibold">{name}</p>
            <p className="mt-0.5 flex items-center gap-1 text-xs text-tertiary">
              {role === "ADMIN" && <ShieldCheck className="h-3.5 w-3.5 text-primary" aria-hidden />}
              {role === "ADMIN" ? "운영진" : "7기 동지"}
            </p>
          </div>
          <div className="my-1 h-px bg-border" />
          <Link href="/profile" role="menuitem" onClick={() => setOpen(false)} className="flex h-10 cursor-pointer items-center gap-2.5 rounded-lg px-3 text-sm hover:bg-muted">
            <UserRound className="h-4 w-4 text-secondary" aria-hidden /> 내 프로필
          </Link>
          <button
            type="button"
            role="menuitem"
            onClick={() => signOut({ callbackUrl: "/" })}
            className="flex h-10 w-full cursor-pointer items-center gap-2.5 rounded-lg px-3 text-left text-sm text-danger hover:bg-danger-soft"
          >
            <LogOut className="h-4 w-4" aria-hidden /> 로그아웃
          </button>
        </div>
      )}
    </div>
  );
}
