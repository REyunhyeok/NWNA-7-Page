/*
  taste-skill 계획 (design-system/pages/landing.md 에 같은 내용)
  1 kind: software (7기 동지만 쓰는 회원제 웹 앱)
  2 deal: hero centred · nav nav-centre (nav-mega 는 사진 카드가 없어 다시 배정) · footer footer-dark · close close-type
          · rhythm surface-pairs · buttons solid · mark: 클라이언트 엠블럼 · moment marquee-row
          · 색은 사용자 지시(네이비·흰색·검은색)로 brand 처리, 셰이더/배경 효과 없음
  hero      1 screen  사이트가 무엇인지 + 실제 AI 스킬 화면(app window)
  spaces    1 screen  네 공간, 각 카드에 실제 화면 조각
  join      1 screen  가입 절차(surface band) + 가입 화면 조각 + marquee-row(공유되는 자료 종류)
  faq       1 screen  가입과 이용 질문 (펼친 상태)
  closing   1 screen  close-type + footer-dark
*/
import Link from "next/link";
import { ArrowRight, Folder, KeyRound, Search, UploadCloud } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { DRIVE_FOLDERS, SKILL_CATEGORIES } from "@/lib/validators";
import { MAX_UPLOAD_BYTES } from "@/lib/storage";
import Moments from "@/components/Moments";
import HeroWindow from "./HeroWindow";
import Closing from "./Closing";

import { MAIN_ACTION } from "@/lib/nav";

export default async function Landing() {
  const [members, skills, sites, files, byCategory, byFolder] = await Promise.all([
    prisma.user.count(),
    prisma.skill.count(),
    prisma.site.count(),
    prisma.fileItem.count(),
    prisma.skill.groupBy({ by: ["category"], _count: true }),
    prisma.fileItem.groupBy({ by: ["folder"], _count: true }),
  ]);
  const catCounts = Object.fromEntries(byCategory.map((c) => [c.category, c._count]));
  const folderCount = (f: string) => byFolder.find((x) => x.folder === f)?._count ?? 0;
  const maxMb = Math.round(MAX_UPLOAD_BYTES / 1024 / 1024);

  const spaces = [
    {
      href: "/skills",
      link: "AI 스킬 보기",
      alt: "AI 스킬 카드: 프롬프트 제목과 프롬프트 복사 버튼",
      title: "프롬프트를 카드로 올리고 복사합니다",
      body: `프롬프트, Claude 스킬, 에이전트 등 ${skills}개가 올라와 있습니다.`,
      ui: (
        <div className="flex items-center justify-between gap-3 rounded-md border border-border bg-surface px-4 py-3">
          <div className="min-w-0">
            <span className="badge-primary">프롬프트</span>
            <p className="mt-1.5 truncate text-sm font-semibold">코드 리뷰 요청 프롬프트</p>
          </div>
          <span className="shrink-0 rounded-md border border-border-strong px-3 py-1.5 text-xs font-medium">프롬프트 복사</span>
        </div>
      ),
    },
    {
      href: "/sites",
      link: "동지 홈페이지 보기",
      alt: "동지 홈페이지 카드: 사이트 이름과 사용 기술",
      title: "직접 만든 홈페이지를 소개합니다",
      body: `주소와 사용 기술을 올리면 동지들이 들러 피드백을 남깁니다.`,
      ui: (
        <div className="flex items-center gap-3 rounded-md border border-border bg-surface p-3">
          <span className="grid h-12 w-16 shrink-0 place-items-center rounded bg-primary font-serif text-lg text-primary-fg" aria-hidden>
            7
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">새말새몸짓 기본학교 7기</p>
            <p className="mt-0.5 flex flex-wrap gap-1">
              <span className="badge">Next.js</span>
              <span className="badge">Tailwind</span>
            </p>
          </div>
        </div>
      ),
    },
    {
      href: "/drive",
      link: "자료실 열기",
      alt: "자료실 폴더 목록과 파일 수",
      title: "강의자료를 폴더별로 내려받습니다",
      body: `다섯 폴더에 나눠 두고, 한 파일에 ${maxMb}MB까지 올립니다.`,
      ui: (
        <ul className="divide-y divide-border rounded-md border border-border bg-surface text-sm">
          {DRIVE_FOLDERS.slice(1, 3).map((f) => (
            <li key={f} className="flex items-center justify-between px-4 py-2.5">
              <span className="flex items-center gap-2">
                <Folder className="h-4 w-4 text-primary" aria-hidden /> {f}
              </span>
              <span className="tabular-nums text-xs text-tertiary">{folderCount(f)}개</span>
            </li>
          ))}
        </ul>
      ),
    },
    {
      href: "/members",
      link: "동지 목록 보기",
      alt: "동지 찾기 검색칸",
      title: "함께 공부할 동지를 찾습니다",
      body: `이름, 소개, GitHub 아이디로 동지 ${members}명 중에서 찾습니다.`,
      ui: (
        <div className="flex h-11 items-center gap-2 rounded-md border border-border-strong bg-surface px-3.5 text-sm text-tertiary">
          <Search className="h-4 w-4" aria-hidden /> 이름, 소개, GitHub 아이디로 찾기
        </div>
      ),
    },
  ];

  // 첫 화면의 한 가지 사실: 숫자는 문장 안에 (0인 항목은 뺀다)
  const shared = [skills && `AI 스킬 ${skills}개`, files && `자료 ${files}개`].filter(Boolean).join("와 ");
  const notice = shared ? `지금 동지 ${members}명이 ${shared}를 나누고 있습니다` : `지금 동지 ${members}명이 가입해 있습니다`;

  const kinds = [...Object.values(SKILL_CATEGORIES), ...DRIVE_FOLDERS.filter((f) => f !== "일반"), "개인 홈페이지", "포트폴리오"];

  return (
    <>
      {/* ── hero (centred) ── */}
      <section data-enter aria-labelledby="hero-h" className="hero screen-hero relative flex flex-col overflow-hidden">
        <div className="wrap container-page flex h-full flex-col">
          <div className="hero-text flex h-full flex-col items-center text-center">
          <p data-enter-up className="text-sm text-secondary" style={{ ["--i" as string]: 0 }}>
            {notice}
          </p>
          <h1 id="hero-h" className="mt-4 font-serif text-[40px] font-medium leading-[1.08] tracking-[-0.025em] sm:text-[60px] lg:text-[72px]">
            <span className="enter-line">
              <span>기본학교 7기 동지들의</span>
            </span>
            <span className="enter-line">
              <span>AI 스킬과 자료실</span>
            </span>
          </h1>
          <p data-enter-up className="hero__lead mt-4 max-w-[52ch] text-lg leading-relaxed text-secondary sm:text-xl" style={{ ["--i" as string]: 1 }}>
            쓸 만한 프롬프트와 Claude 스킬은 카드로 올려 버튼 하나로 복사하고, 강의자료와 과제는 폴더별로 모읍니다. 7기 인증 코드로 가입한 동지만 봅니다.
          </p>
          <div data-enter-up className="mt-7 flex w-full gap-3 sm:w-auto" style={{ ["--i" as string]: 2 }}>
            <Link href="/signup" className="btn-primary flex-1 sm:flex-none">
              {MAIN_ACTION}
            </Link>
            <Link href="/about" className="btn-ghost flex-1 sm:flex-none">
              소개 읽기
            </Link>
          </div>
            {/* 앱 창이 바닥까지 이어지고 마지막 18%가 바탕으로 사라짐 */}
            <div data-enter-media className="hero__window mt-8 min-h-0 w-full flex-1 overflow-hidden rounded-t-lg border border-b-0 border-border bg-muted px-4 pt-6 [mask-image:linear-gradient(to_bottom,#000_82%,transparent)] sm:px-8 sm:pt-8">
              <HeroWindow counts={catCounts} />
            </div>
          </div>
        </div>
      </section>

      {/* ── spaces (features-2x2) ── */}
      <section id="spaces" aria-labelledby="spaces-h" className="screen hm2">
        <div className="wrap container-page">
          <h2 id="spaces-h" className="font-serif text-[30px] font-medium tracking-[-0.02em] sm:text-[48px]">
            가입하면 쓰는 네 공간
          </h2>
          <p className="mt-3 max-w-[62ch] text-lg text-secondary">모든 공간은 로그인한 7기 동지에게만 열립니다.</p>
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:mt-6">
            {spaces.map((s) => (
              <Link key={s.href} href={s.href} className="card card-interactive group grid min-w-0 gap-4 p-5 sm:gap-5 sm:p-6 lg:gap-4 lg:p-5 lg:grid-cols-2 lg:items-stretch">
                <div data-visual data-ui role="img" aria-label={s.alt} className="flex min-h-[120px] min-w-0 items-center rounded-md bg-muted p-4 sm:min-h-[148px] sm:p-5 lg:h-full">
                  <div className="w-full min-w-0">{s.ui}</div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold">{s.title}</h3>
                  <p className="mt-2 leading-relaxed text-secondary">{s.body}</p>
                  <span className="u-bare mt-4 inline-flex items-center gap-1 text-[15px] font-semibold text-primary">
                    {s.link} <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-[3px]" aria-hidden />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── join (surface band, split + marquee-row) ── */}
      <section id="join" aria-labelledby="join-h" className="screen hm2 bg-muted">
        <div className="wrap container-page">
          <h2 id="join-h" className="font-serif text-[30px] font-medium tracking-[-0.02em] sm:text-[48px]">
            가입 절차 세 단계
          </h2>
          <p className="mt-3 max-w-[62ch] text-lg text-secondary">가입에는 운영진이 7기 단톡방에서 알려 주는 인증 코드가 필요합니다.</p>
          <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-6">
            <ol className="divide-y divide-border-strong border-y border-border-strong">
              {[
                ["인증 코드 받기", "7기 단톡방이나 운영진에게 가입용 인증 코드를 받습니다."],
                ["가입 화면에 입력하기", "인증 코드, 이름, 이메일, 비밀번호를 한 화면에 적습니다."],
                ["첫 글 올리기", "프로필을 채우고 자주 쓰는 프롬프트나 강의 노트를 올립니다."],
              ].map(([t, d], i) => (
                <li key={t} className="flex gap-5 py-5">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-primary text-sm font-semibold text-primary-fg">{i + 1}</span>
                  <div>
                    <h3 className="text-lg font-semibold">{t}</h3>
                    <p className="mt-1 leading-relaxed text-secondary">{d}</p>
                  </div>
                </li>
              ))}
            </ol>
            {/* 실제 가입 화면 조각 */}
            <div data-visual data-ui role="img" aria-label="가입 화면: 7기 인증 코드 입력칸과 가입하기 버튼" className="rounded-lg border border-border bg-surface p-6 sm:p-8">
              <p className="font-serif text-2xl font-medium">회원가입</p>
              <p className="mt-1 text-sm text-secondary">운영진에게 받은 7기 인증 코드가 필요해요.</p>
              <p className="mt-6 flex items-center gap-2 text-sm font-medium">
                <KeyRound className="h-4 w-4 text-primary" aria-hidden /> 7기 인증 코드
              </p>
              <div className="mt-1.5 flex h-11 items-center rounded-md border border-foreground px-3.5 text-sm tracking-wide">GIBON-7</div>
              <p className="mt-4 text-sm font-medium">이름</p>
              <div className="mt-1.5 h-11 rounded-md border border-border-strong" />
              <div className="mt-6 flex h-11 items-center justify-center rounded-md bg-primary text-sm font-semibold text-primary-fg">가입하기</div>
            </div>
          </div>
          {/* moment: marquee-row (공유되는 자료의 종류) */}
          <div data-moment="marquee-row" data-moment-opts='{"speed": 32}' className="relative mt-10" aria-label="올라오는 자료 종류">
            <ul className="mo-mq__track">
              {kinds.map((k) => (
                <li key={k}>{k}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── faq ── */}
      <section id="faq" aria-labelledby="faq-h" className="screen">
        <div className="wrap container-page grid gap-10 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-5">
            <h2 id="faq-h" className="font-serif text-[30px] font-medium tracking-[-0.02em] sm:text-[48px]">
              가입과 이용 질문
            </h2>
            <p className="mt-3 text-lg text-secondary">다른 궁금한 점은 7기 단톡방에서 운영진에게 물어보세요.</p>
            {/* 자료실 업로드 화면 조각 */}
            <div data-visual data-ui role="img" aria-label={`자료실 업로드 화면: 파일을 끌어다 놓는 칸, 한 파일 ${maxMb}MB까지`} className="mt-8 hidden rounded-lg border border-border bg-muted p-5 lg:block">
              <div className="flex flex-col items-center gap-2 rounded-md border-2 border-dashed border-border-strong bg-surface px-4 py-6 text-center text-sm">
                <UploadCloud className="h-6 w-6 text-primary" aria-hidden />
                <span className="text-secondary">파일을 끌어다 놓거나 클릭해서 선택하세요</span>
                <span className="text-tertiary">한 파일 {maxMb}MB까지</span>
              </div>
            </div>
          </div>
          <dl className="divide-y divide-border border-y border-border lg:col-span-6 lg:col-start-7">
            {[
              ["누가 가입할 수 있나요?", "새말새몸짓 기본학교 7기 동지만 가입할 수 있습니다. 가입할 때 운영진이 알려 준 인증 코드를 입력합니다."],
              ["올린 글은 누가 보나요?", "로그인한 7기 동지만 봅니다. 가입하지 않은 사람에게는 이 첫 화면과 소개 페이지만 보입니다."],
              ["파일은 얼마나 큰 것까지 올릴 수 있나요?", `한 파일에 ${maxMb}MB까지 올릴 수 있고, 내려받을 때는 원래 파일 이름 그대로 받습니다.`],
              ["내가 올린 글은 지울 수 있나요?", "글, 댓글, 파일은 올린 본인과 운영진이 고치거나 지울 수 있습니다."],
              ["인증 코드를 잊어버렸어요.", "7기 단톡방이나 운영진에게 다시 받으세요. 코드는 이 사이트에 적어 두지 않습니다."],
            ].map(([q, a]) => (
              <div key={q} className="py-5">
                <dt className="text-lg font-semibold">{q}</dt>
                <dd className="mt-1.5 leading-relaxed text-secondary">{a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <Closing />
      <Moments />
    </>
  );
}
