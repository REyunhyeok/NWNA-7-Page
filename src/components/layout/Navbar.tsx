import Link from "next/link";
import { getSession } from "@/lib/auth";
import Logo from "./Logo";
import DesktopNav from "./DesktopNav";
import MobileNav from "./MobileNav";
import UserMenu from "./UserMenu";
import ThemeToggle from "./ThemeToggle";
import { MAIN_ACTION } from "@/lib/nav";

export default async function Navbar() {
  const session = await getSession();
  const loggedIn = !!session;

  return (
    <header className="nav fixed inset-x-0 top-0 z-nav border-b border-border bg-background">
      <div className="wrap container-page relative flex h-16 items-center gap-2">
        <a href="#main" className="skip-link sr-only focus:not-sr-only focus:absolute focus:left-0 focus:top-3 focus:z-sheet focus:rounded-md focus:bg-surface focus:px-4 focus:py-2.5 focus:font-semibold">
          본문으로 건너뛰기
        </a>
        <Logo />
        <DesktopNav loggedIn={loggedIn} />
        <div className="nav__actions ml-auto flex items-center gap-1">
          <ThemeToggle />
          {session ? (
            <UserMenu name={session.user.name} role={session.user.role} />
          ) : (
            <>
              <Link href="/login" className="btn hidden h-10 px-3 text-secondary hover:text-foreground sm:inline-flex">
                로그인
              </Link>
              <Link href="/signup" className="btn-primary hidden h-11 px-5 sm:inline-flex">
                {MAIN_ACTION}
              </Link>
            </>
          )}
          <MobileNav loggedIn={loggedIn} />
        </div>
      </div>
    </header>
  );
}
