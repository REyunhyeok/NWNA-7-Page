import Link from "next/link";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-border">
      <div className="container-page flex flex-col gap-6 py-10 sm:flex-row sm:items-start sm:justify-between">
        <div className="max-w-xs">
          <Logo />
          <p className="mt-3 text-sm text-secondary">함께 배우고 함께 만드는 기본학교 7기 동지들의 커뮤니티 &amp; 아카이브</p>
        </div>
        <nav aria-label="푸터 메뉴" className="grid grid-cols-2 gap-x-10 gap-y-2 text-sm sm:grid-cols-3">
          {[
            ["/about", "7기 소개"],
            ["/skills", "AI 스킬"],
            ["/sites", "동지 홈페이지"],
            ["/drive", "자료 드라이브"],
            ["/members", "동지들"],
            ["/signup", "가입하기"],
          ].map(([href, label]) => (
            <Link key={href} href={href} className="cursor-pointer py-1 text-secondary transition-colors duration-200 hover:text-foreground">
              {label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="border-t border-border">
        <div className="container-page flex flex-col gap-1 py-5 text-xs text-tertiary sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} 기본학교 7기</p>
          <p className="font-mono">built with Next.js · Claude Code</p>
        </div>
      </div>
    </footer>
  );
}
