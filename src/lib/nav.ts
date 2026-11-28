import { FolderOpen, Globe, Info, LayoutDashboard, Sparkles, Users, type LucideIcon } from "lucide-react";

export type NavItem = { href: string; label: string; icon: LucideIcon; auth: boolean; guestOnly?: boolean };

export const NAV_ITEMS: NavItem[] = [
  { href: "/", label: "홈", icon: LayoutDashboard, auth: true },
  { href: "/skills", label: "AI 스킬", icon: Sparkles, auth: true },
  { href: "/sites", label: "홈페이지", icon: Globe, auth: true },
  { href: "/drive", label: "드라이브", icon: FolderOpen, auth: true },
  { href: "/members", label: "동지들", icon: Users, auth: true },
  { href: "/about", label: "7기 소개", icon: Info, auth: false, guestOnly: true },
];

export function navFor(loggedIn: boolean) {
  return NAV_ITEMS.filter((i) => (loggedIn ? i.auth : !i.auth));
}

export function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/");
}
