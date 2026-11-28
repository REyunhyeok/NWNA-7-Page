"use client";

export default function ThemeToggle() {
  function toggle() {
    const dark = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", dark);
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {}
  }
  return (
    <button type="button" onClick={toggle} className="u-bare inline-flex h-11 shrink-0 cursor-pointer items-center whitespace-nowrap px-2 text-sm font-medium text-secondary hover:text-foreground">
      <span className="dark:hidden">다크 모드</span>
      <span className="hidden dark:inline">라이트 모드</span>
    </button>
  );
}
