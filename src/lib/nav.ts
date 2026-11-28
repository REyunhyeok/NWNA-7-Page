export type NavItem = { href: string; label: string; auth: boolean; guestOnly?: boolean };

export const NAV_ITEMS: NavItem[] = [
  { href: "/", label: "홈", auth: true },
  { href: "/skills", label: "AI 스킬", auth: true },
  { href: "/sites", label: "홈페이지", auth: true },
  { href: "/drive", label: "드라이브", auth: true },
  { href: "/members", label: "동지들", auth: true },
  { href: "/about", label: "소개", auth: false, guestOnly: true },
  { href: "/#spaces", label: "네 공간", auth: false, guestOnly: true },
  { href: "/#join", label: "가입 절차", auth: false, guestOnly: true },
  { href: "/#faq", label: "질문", auth: false, guestOnly: true },
];

export function navFor(loggedIn: boolean) {
  return NAV_ITEMS.filter((i) => (loggedIn ? i.auth : !i.auth));
}

export const MAIN_ACTION = "인증 코드로 가입하기";

export function isActive(pathname: string, href: string) {
  if (href.includes("#")) return false;
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/");
}
