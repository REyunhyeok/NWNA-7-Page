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
    <header className="sticky top-0 z-nav border-b border-border bg-background/95 backdrop-blur">
      <div className="container-page flex h-16 items-center gap-2">
        <Logo />
        <DesktopNav loggedIn={loggedIn} />
        <div className="ml-auto flex items-center gap-1">
          <ThemeToggle />
          {session ? (
            <UserMenu name={session.user.name} role={session.user.role} />
          ) : (
            <>
              <Link href="/login" className="btn hidden h-10 px-3 text-secondary hover:text-foreground sm:inline-flex">
                로그인
              </Link>
              <Link href="/signup" className="btn-primary h-10 px-4">
                가입하기
              </Link>
            </>
          )}
          <MobileNav loggedIn={loggedIn} />
        </div>
      </div>
    </header>
  );
}
