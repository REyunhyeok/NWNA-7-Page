/*
  taste-skill 계획 (소개 페이지)
  1 kind: software · moment: word-highlight (moments.mjs pick 으로 배정)
  hero       1 screen  이 사이트가 무엇인지 + 로그인하면 보이는 메뉴 화면
  statement  1 screen  만든 이유 한 문장 (word-highlight)
  rules      1 screen  실제로 적용되는 이용 규칙 + 글 화면의 수정·삭제 조각
  closing    1 screen  close-type + footer-dark
*/
import type { Metadata } from "next";
import Link from "next/link";
import { FolderOpen, Globe, LayoutDashboard, MessageCircle, Pencil, Sparkles, Trash2, Users } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { MAIN_ACTION } from "@/lib/nav";
import Moments from "@/components/Moments";
import Closing from "@/components/home/Closing";

export const metadata: Metadata = {
  title: "소개",
  description: "새말새몸짓 기본학교 7기 동지만 가입하는 회원제 사이트의 구성과 이용 규칙을 소개합니다.",
};
export const dynamic = "force-dynamic";

const rules = [
  ["가입은 7기 인증 코드로만", "운영진이 7기 단톡방에서 알려 주는 인증 코드가 있어야 회원가입이 됩니다."],
  ["글과 파일은 동지에게만", "AI 스킬, 홈페이지 소개, 자료실 파일은 로그인한 동지에게만 보입니다."],
  ["고치고 지우는 사람", "글, 댓글, 파일은 올린 본인과 운영진만 고치거나 지울 수 있습니다."],
  ["링크는 http 주소만", "홈페이지와 참고 링크는 http:// 또는 https://로 시작하는 주소만 올라갑니다."],
];

export default async function AboutPage() {
  const [members, skills, sites, files] = await Promise.all([
    prisma.user.count(),
    prisma.skill.count(),
    prisma.site.count(),
    prisma.fileItem.count(),
  ]);
  const menu = [
    { icon: LayoutDashboard, label: "홈", note: "최근 올라온 글" },
    { icon: Sparkles, label: "AI 스킬", note: `${skills}개` },
    { icon: Globe, label: "홈페이지", note: `${sites}곳` },
    { icon: FolderOpen, label: "드라이브", note: `${files}개` },
    { icon: Users, label: "동지들", note: `${members}명` },
  ];

  return (
    <>
      {/* ── hero (split: 글 왼쪽, 화면 오른쪽) ── */}
      <section data-enter aria-labelledby="about-h" className="hero screen-hero flex overflow-hidden">
        <div className="wrap container-page grid content-start gap-10 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-6">
            <p data-enter-up className="text-sm text-secondary">새말새몸짓 기본학교 7기</p>
            <h1 id="about-h" className="mt-4 font-serif text-[40px] font-medium leading-[1.08] tracking-[-0.025em] sm:text-[56px] lg:text-[64px]">
              <span className="enter-line">
                <span>7기 동지만 쓰는</span>
              </span>
              <span className="enter-line">
                <span>회원제 사이트</span>
              </span>
            </h1>
            <p data-enter-up className="hero__lead mt-5 max-w-[52ch] text-lg leading-relaxed text-secondary sm:text-xl" style={{ ["--i" as string]: 1 }}>
              AI 스킬, 동지 홈페이지, 자료실, 동지 목록 네 공간으로 나뉩니다. 모든 글은 7기 인증 코드로 가입해 로그인한 동지에게만 보입니다.
            </p>
            <div data-enter-up className="mt-7 flex gap-3" style={{ ["--i" as string]: 2 }}>
              <Link href="/signup" className="btn-primary flex-1 sm:flex-none">
                {MAIN_ACTION}
              </Link>
              <Link href="/#spaces" className="btn-ghost flex-1 sm:flex-none">
                네 공간 보기
              </Link>
            </div>
          </div>
          {/* 로그인하면 보이는 메뉴 (실제 화면, 숫자는 DB 값) */}
          <div data-enter-media className="hero__window lg:col-span-6">
            <div data-visual data-ui role="img" aria-label="로그인하면 보이는 메뉴: 홈, AI 스킬, 홈페이지, 드라이브, 동지들" className="rounded-lg border border-border bg-muted p-4 sm:p-6">
              <ul className="divide-y divide-border overflow-hidden rounded-md border border-border-strong bg-surface">
                {menu.map(({ icon: Icon, label, note }, i) => (
                  <li key={label} className={`flex h-14 items-center justify-between px-4 ${i === 1 ? "bg-muted" : ""}`}>
                    <span className="flex items-center gap-3 font-medium">
                      <Icon className="h-5 w-5 text-primary" aria-hidden /> {label}
                    </span>
                    <span className="tabular-nums text-sm text-tertiary">{note}</span>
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
          <h2 id="why-h" className="font-serif text-[30px] font-medium tracking-[-0.02em] sm:text-[48px]">
            이 사이트를 만든 이유
          </h2>
          <p className="mo-wh__text mt-10 max-w-[960px] font-serif text-[30px] font-medium leading-[1.3] tracking-[-0.02em] sm:text-[44px]">
            7기 동지들이 쓰는 프롬프트와 스킬, 강의자료, 직접 만든 홈페이지가 단톡방에 흘러가 사라지지 않도록 한곳에 모아 두고 <strong>서로 찾아 쓰려고</strong>{" "}
            만들었습니다.
          </p>
        </div>
      </section>

      {/* ── rules (split + 글 화면 조각) ── */}
      <section aria-labelledby="rules-h" className="screen hm2">
        <div className="wrap container-page">
          <h2 id="rules-h" className="font-serif text-[30px] font-medium tracking-[-0.02em] sm:text-[48px]">
            이용 규칙
          </h2>
          <p className="mt-3 max-w-[62ch] text-lg text-secondary">사이트에 실제로 적용되어 있는 규칙입니다.</p>
          <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-6">
            <ol className="divide-y divide-border border-y border-border lg:col-span-6">
              {rules.map(([t, d]) => (
                <li key={t} className="py-4">
                  <h3 className="text-lg font-semibold">{t}</h3>
                  <p className="mt-1 leading-relaxed text-secondary">{d}</p>
                </li>
              ))}
            </ol>
            <div data-visual data-ui role="img" aria-label="글 화면: 작성자에게만 보이는 수정·삭제 버튼과 댓글 입력칸" className="rounded-lg border border-border bg-muted p-4 sm:p-6 lg:col-span-6">
              <div className="rounded-md border border-border-strong bg-surface p-5">
                <span className="badge-primary">프롬프트</span>
                <p className="mt-3 font-serif text-2xl font-medium">코드 리뷰 요청 프롬프트</p>
                <div className="mt-5 flex flex-wrap gap-2 text-sm">
                  <span className="inline-flex h-10 items-center gap-1.5 rounded-md border border-border-strong px-4 font-medium">
                    <Pencil className="h-4 w-4" aria-hidden /> 수정
                  </span>
                  <span className="inline-flex h-10 items-center gap-1.5 rounded-md border border-danger/30 px-4 font-medium text-danger">
                    <Trash2 className="h-4 w-4" aria-hidden /> 삭제
                  </span>
                </div>
                <div className="mt-5 flex gap-2 border-t border-border pt-4">
                  <span className="flex h-10 flex-1 items-center gap-2 rounded-md border border-border-strong px-3 text-sm text-tertiary">
                    <MessageCircle className="h-4 w-4" aria-hidden /> 사용 후기나 개선 아이디어를 남겨주세요
                  </span>
                  <span className="inline-flex h-10 items-center rounded-md bg-primary px-4 text-sm font-semibold text-primary-fg">등록</span>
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
