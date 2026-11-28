import Link from "next/link";
import { MAIN_ACTION } from "@/lib/nav";

const links = [
  ["/about", "소개"],
  ["/#spaces", "네 공간"],
  ["/#join", "가입 절차"],
  ["/#faq", "질문"],
  ["/login", "로그인"],
  ["/signup", "가입"],
];

/** 마무리 + 사이트 메뉴를 한 화면에 (검은 바탕). 이 화면이 있는 페이지에서는 공통 푸터가 숨는다 */
export default function Closing() {
  return (
    <section data-closing id="closing" aria-label="가입 안내와 사이트 메뉴" className="closing on-dark screen flex flex-col bg-[#0A0A0A] text-white">
      <div className="wrap container-page flex flex-1 flex-col">
        <h2 className="font-display text-[56px] sm:text-[96px] lg:text-[136px]">
          기본학교 동지라면,
          <br />
          지금 가입
        </h2>
        <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-[44ch] text-lg text-white/70">가입을 신청하면 운영진이 확인하고 승인합니다. 승인되면 바로 스킬과 자료를 올릴 수 있습니다.</p>
          <Link href="/signup" className="btn btn-xl h-16 shrink-0 bg-white px-10 text-lg text-[#111] hover:bg-white/85">
            {MAIN_ACTION}
          </Link>
        </div>
        <div className="mt-auto grid grid-cols-2 gap-x-3 gap-y-6 pt-16 lg:grid-cols-12 lg:gap-x-6">
          <p className="col-span-2 font-display text-2xl lg:col-span-6">새말새몸짓 기본학교 7기</p>
          <nav aria-label="사이트 메뉴" className="col-span-2 grid grid-cols-1 sm:grid-cols-2 sm:gap-x-6 lg:col-span-6 lg:grid-cols-6">
            {links.map(([href, label]) => (
              <Link key={href} href={href} className="u-bare inline-flex min-h-11 w-fit cursor-pointer items-center text-[15px] font-medium text-white/70 hover:text-white lg:col-span-2">
                {label}
              </Link>
            ))}
          </nav>
          <p className="col-span-2 text-sm text-white/50 lg:col-span-12">© {new Date().getFullYear()} 새말새몸짓 기본학교 7기</p>
        </div>
      </div>
    </section>
  );
}
