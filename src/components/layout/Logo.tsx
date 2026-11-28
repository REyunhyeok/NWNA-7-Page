import Image from "next/image";
import Link from "next/link";

// 로고는 작게: 엠블럼 + 이름. (붓글씨 로고 파일을 받으면 이 컴포넌트만 교체)
export default function Logo() {
  return (
    <Link href="/" className="nav__logo flex shrink-0 cursor-pointer items-center gap-2.5" aria-label="새말새몸짓 기본학교 7기 홈">
      <Image src="/emblem.png" alt="" width={24} height={23} className="h-6 w-auto dark:invert" priority />
      <span className="whitespace-nowrap">
        <span className="text-sm font-medium text-tertiary">새말새몸짓 </span>
        <span className="font-serif text-[17px] font-medium tracking-tight">기본학교 7기</span>
      </span>
    </Link>
  );
}
