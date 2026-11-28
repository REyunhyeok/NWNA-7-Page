import Link from "next/link";
import Logo from "./Logo";

const links = [
  ["/about", "소개"],
  ["/skills", "AI 스킬"],
  ["/sites", "동지 홈페이지"],
  ["/drive", "자료실"],
  ["/members", "동지들"],
  ["/signup", "가입하기"],
];

export default function Footer() {
  return (
    <footer className="site-footer border-t border-border bg-muted">
      <div className="container-page flex flex-col gap-8 py-12 sm:flex-row sm:justify-between">
        <div className="max-w-xs">
          <Logo />
          <p className="mt-4 text-sm leading-relaxed text-secondary">새말새몸짓 기본학교 7기 동지들의 커뮤니티와 아카이브</p>
        </div>
        <nav aria-label="사이트 메뉴" className="grid grid-cols-2 gap-x-12 gap-y-1 text-sm sm:grid-cols-3">
          {links.map(([href, label]) => (
            <Link key={href} href={href} className="cursor-pointer py-1.5 text-secondary transition-colors duration-200 hover:text-foreground">
              {label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="border-t border-border">
        <p className="container-page py-5 text-xs text-tertiary">© {new Date().getFullYear()} 새말새몸짓 기본학교 7기</p>
      </div>
    </footer>
  );
}
