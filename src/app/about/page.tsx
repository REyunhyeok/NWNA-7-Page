/*
  소개 페이지. 큰 디스플레이 타이포 · 흰/검 · 장식 아이콘 없음.
  hero       1 screen  이 사이트가 무엇인지 + 로그인하면 보이는 메뉴(실제 수치)
  statement  1 screen  만든 이유 한 문장 (moment: word-highlight)
  rules      1 screen  실제로 적용되는 이용 규칙 + 글 화면 조각
  closing    1 screen  검은 바탕 마무리
*/
import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { MAIN_ACTION } from "@/lib/nav";
import Moments from "@/components/Moments";
import Closing from "@/components/home/Closing";

export const metadata: Metadata = {
  title: "소개",
  description: "운영진 승인을 받은 새말새몸짓 기본학교 동지만 쓰는 사이트의 구성과 이용 규칙을 소개합니다.",
};
export const dynamic = "force-dynamic";

const H2 = "font-display text-[44px] sm:text-[64px] lg:text-[80px]";

const rules = [
  ["가입은 운영진 승인으로", "이메일 인증 후 가입을 신청하면, 운영진이 이름과 기수를 확인하고 승인합니다."],
  ["글과 파일은 동지에게만", "AI 스킬, 홈페이지 소개, 자료실 파일은 로그인한 동지에게만 보입니다."],
  ["고치고 지우는 사람", "글, 댓글, 파일은 올린 본인과 운영진만 고치거나 지울 수 있습니다."],
  ["링크는 http 주소만", "홈페이지와 참고 링크는 http:// 또는 https://로 시작하는 주소만 올라갑니다."],
];

export default async function AboutPage() {
  const [members, skills, sites, files] = await Promise.all([prisma.user.count({ where: { status: "ACTIVE" } }), prisma.skill.count(), prisma.site.count(), prisma.fileItem.count()]);
  const menu = [
    ["AI 스킬", `${skills}개`],
    ["홈페이지", `${sites}곳`],
    ["드라이브", `${files}개`],
    ["동지들", `${members}명`],
  ];

  return (
    <>
      {/* ── hero ── */}
      <section data-enter aria-labelledby="about-h" className="hero screen-hero flex overflow-hidden">
        <div className="wrap container-page flex h-full flex-col">
          <div className="hero-text flex h-full flex-col">
            <p data-enter-up className="text-[15px] font-medium text-secondary">
              새말새몸짓 기본학교 7기 소개
            </p>
            <h1 id="about-h" className="mt-3 font-display text-[52px] leading-[0.98] sm:text-[88px] lg:text-[120px]">
              <span className="enter-line">
                <span>기본학교 동지만</span>
              </span>
              <span className="enter-line">
                <span>쓰는 사이트</span>
              </span>
            </h1>
            <div className="mt-6 flex flex-col gap-6 lg:mt-8 lg:flex-row lg:items-end lg:justify-between">
              <p data-enter-up className="hero__lead max-w-[46ch] text-lg leading-relaxed text-secondary" style={{ ["--i" as string]: 1 }}>
                AI 스킬, 동지 홈페이지, 자료실, 동지 목록 네 공간으로 나뉩니다. 모든 글은 운영진이 승인한 기본학교 동지에게만 보입니다.
              </p>
              <div data-enter-up className="flex shrink-0 gap-3" style={{ ["--i" as string]: 2 }}>
                <Link href="/signup" className="btn-primary h-12 flex-1 px-7 sm:flex-none">
                  {MAIN_ACTION}
                </Link>
                <Link href="/#spaces" className="btn-ghost h-12 flex-1 px-7 sm:flex-none">
                  네 공간 보기
                </Link>
              </div>
            </div>
            {/* 로그인하면 보이는 메뉴 (실제 수치) */}
            <div data-enter-media className="hero__window mt-8 min-h-0 w-full flex-1 overflow-hidden rounded-[28px] bg-muted p-4 sm:p-8">
              <ul data-visual data-ui role="img" aria-label="로그인하면 보이는 메뉴와 지금 올라와 있는 수" className="grid h-full grid-cols-2 gap-3 lg:grid-cols-4">
                {menu.map(([label, note]) => (
                  <li key={label} className="flex flex-col justify-between rounded-[20px] bg-surface p-5">
                    <span className="text-[15px] font-semibold">{label}</span>
                    <span className="font-display text-[40px] sm:text-[56px]">{note}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── statement (moment: word-highlight) ── */}
      <section data-moment="word-highlight" aria-labelledby="why-h" className="screen bg-muted">
        <div className="wrap container-page">
          <h2 id="why-h" className={`${H2} lg:col-span-6`}>
            만든 이유
          </h2>
          <p className="mo-wh__text mt-10 max-w-[1040px] font-display text-[34px] leading-[1.18] sm:text-[48px] lg:text-[60px]">
            7기 동지들이 쓰는 프롬프트와 스킬, 강의자료, 직접 만든 홈페이지가 단톡방에 흘러가 사라지지 않도록 한곳에 모아 두고 <strong>서로 찾아 쓰려고</strong>{" "}
            만들었습니다.
          </p>
        </div>
      </section>

      {/* ── rules ── */}
      <section aria-labelledby="rules-h" className="screen hm2">
        <div className="wrap container-page">
          <div className="grid gap-3 lg:grid-cols-12 lg:items-end lg:gap-6">
            <h2 id="rules-h" className={`${H2} lg:col-span-6`}>
              이용 규칙
            </h2>
            <p className="max-w-[40ch] text-lg text-secondary lg:col-span-5 lg:col-start-7">사이트에 실제로 적용되어 있는 규칙입니다.</p>
          </div>
          <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-6">
            <ol className="lg:col-span-6">
              {rules.map(([t, d], i) => (
                <li key={t} className="grid grid-cols-[56px_1fr] gap-4 border-t border-border-strong py-4 last:border-b">
                  <span className="font-display text-[32px] leading-none">{i + 1}</span>
                  <div>
                    <h3 className="text-xl font-bold tracking-[-0.02em]">{t}</h3>
                    <p className="mt-1 leading-relaxed text-secondary">{d}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div data-visual data-ui role="img" aria-label="글 화면: 작성자에게만 보이는 수정·삭제 버튼과 댓글 입력칸" className="rounded-[24px] bg-muted p-5 sm:p-7 lg:col-span-6">
              <div className="rounded-[20px] bg-surface p-6">
                <span className="badge">프롬프트</span>
                <p className="mt-3 font-display text-3xl">코드 리뷰 요청 프롬프트</p>
                <div className="mt-5 flex flex-wrap gap-2 text-sm font-semibold">
                  <span className="inline-flex h-10 items-center rounded-full border border-border-strong px-5">수정</span>
                  <span className="inline-flex h-10 items-center rounded-full border border-danger/40 px-5 text-danger">삭제</span>
                </div>
                <div className="mt-6 flex gap-2 border-t border-border pt-5">
                  <span className="flex h-11 flex-1 items-center rounded-full border border-border-strong px-4 text-sm text-tertiary">사용 후기나 개선 아이디어를 남겨주세요</span>
                  <span className="inline-flex h-11 items-center rounded-full bg-foreground px-5 text-sm font-semibold text-background">등록</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Closing />
      <Moments />
    </>
  );
}
