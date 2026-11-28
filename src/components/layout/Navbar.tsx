import Link from "next/link";
import { getSession } from "@/lib/auth";
import Logo from "./Logo";
import DesktopNav from "./DesktopNav";
import MobileNav from "./MobileNav";
import UserMenu from "./UserMenu";
import ThemeToggle from "./ThemeToggle";

export default async function Navbar() {
  const session = await getSession();
  const loggedIn = !!session;

  return (
    <div className="sticky top-0 z-nav px-3 pt-3 sm:px-4">
      <header className="mx-auto flex h-14 max-w-6xl items-center gap-2 rounded-2xl border border-border bg-surface/85 pl-4 pr-2 shadow-sm backdrop-blur-md">
        <Logo />
        <DesktopNav loggedIn={loggedIn} />
        <div className="ml-auto flex items-center gap-1">
          <ThemeToggle />
          {session ? (
            <UserMenu name={session.user.name} role={session.user.role} />
          ) : (
            <>
              <Link href="/login" className="btn hidden h-10 text-secondary hover:text-foreground sm:inline-flex">
                로그인
              </Link>
              <Link href="/signup" className="btn-primary h-10">
                가입하기
              </Link>
            </>
          )}
          <MobileNav loggedIn={loggedIn} />
        </div>
      </header>
    </div>
  );
}
