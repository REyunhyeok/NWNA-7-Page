import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MAIN_ACTION } from "@/lib/nav";

/** footer.closing (close-type + footer-dark): 마무리 문구·주 버튼과 사이트 메뉴를 한 화면에. 공통 푸터는 이 화면에서 숨는다 */
export default function Closing() {
  return (
    <section data-closing id="closing" aria-label="가입 안내와 사이트 메뉴" className="closing on-dark screen flex flex-col bg-[#0B1220] text-[#E8ECF3]">
      <div className="wrap container-page flex flex-1 flex-col">
        <div>
          <h2 className="font-serif text-[30px] font-medium tracking-[-0.02em] sm:text-[48px]">7기 동지 가입</h2>
          <p className="mt-3 max-w-[62ch] text-lg text-[#B4BCCB]">인증 코드 하나로 가입하고, 바로 스킬과 자료를 올릴 수 있습니다.</p>
          <Link href="/signup" className="btn btn-xl mt-10 h-20 w-full justify-between rounded-md bg-white px-8 text-xl text-[#1B2A4A] hover:bg-[#DDE5F5] sm:text-2xl">
            {MAIN_ACTION} <ArrowRight className="h-6 w-6" aria-hidden />
          </Link>
        </div>
        <div className="mt-auto grid grid-cols-2 gap-x-3 gap-y-8 pt-16 lg:grid-cols-12 lg:gap-x-6">
          <p className="col-span-2 font-serif text-3xl font-medium leading-tight tracking-[-0.02em] sm:text-5xl lg:col-span-6">새말새몸짓<br />기본학교 7기</p>
          <nav aria-label="사이트 메뉴" className="col-span-2 grid grid-cols-1 sm:grid-cols-2 sm:gap-x-6 lg:col-span-6 lg:grid-cols-6">
            {[
              ["/about", "소개"],
              ["/#spaces", "네 공간"],
              ["/#join", "가입 절차"],
              ["/#faq", "질문"],
              ["/login", "로그인"],
              ["/signup", "가입"],
            ].map(([href, label]) => (
              <Link key={href} href={href} className="u-bare inline-flex min-h-11 w-fit cursor-pointer items-center text-[15px] text-[#B4BCCB] hover:text-white lg:col-span-3">
                {label}
              </Link>
            ))}
          </nav>
          <p className="col-span-2 text-sm text-[#8A94A8] lg:col-span-12">© {new Date().getFullYear()} 새말새몸짓 기본학교 7기</p>
        </div>
      </div>
    </section>
  );
}
