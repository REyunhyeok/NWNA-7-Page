/*
  첫 화면 (비회원). 큰 디스플레이 타이포 · 흰/검 · 알약 버튼 · 큰 둥근 회색 카드 · 장식 아이콘 없음.
  hero     1 screen  거대한 제목 + 설명/버튼 + 실제 AI 스킬 화면
  spaces   1 screen  네 공간 (큰 번호, 실제 화면 조각)
  join     1 screen  가입 절차 + 가입 화면 조각 + 흐르는 줄(marquee-row)
  faq      1 screen  질문
  closing  1 screen  검은 바탕 마무리 + 메뉴
*/
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { DRIVE_FOLDERS, SKILL_CATEGORIES } from "@/lib/validators";
import { MAX_UPLOAD_BYTES } from "@/lib/storage";
import { MAIN_ACTION } from "@/lib/nav";
import Moments from "@/components/Moments";
import HeroWindow from "./HeroWindow";
import Closing from "./Closing";

const H2 = "font-display text-[44px] sm:text-[64px] lg:text-[80px]";

export default async function Landing() {
  const [members, skills, sites, files, byCategory, byFolder] = await Promise.all([
    prisma.user.count({ where: { status: "ACTIVE" } }),
    prisma.skill.count(),
    prisma.site.count(),
    prisma.fileItem.count(),
    prisma.skill.groupBy({ by: ["category"], _count: true }),
    prisma.fileItem.groupBy({ by: ["folder"], _count: true }),
  ]);
  const catCounts = Object.fromEntries(byCategory.map((c) => [c.category, c._count]));
  const folderCount = (f: string) => byFolder.find((x) => x.folder === f)?._count ?? 0;
  const maxMb = Math.round(MAX_UPLOAD_BYTES / 1024 / 1024);

  const shared = [skills && `AI 스킬 ${skills}개`, files && `자료 ${files}개`].filter(Boolean).join("와 ");
  const notice = shared ? `지금 동지 ${members}명이 ${shared}를 나누고 있습니다` : `지금 동지 ${members}명이 가입해 있습니다`;

  const spaces = [
    {
      href: "/skills",
      link: "AI 스킬 보기",
      alt: "AI 스킬 카드: 프롬프트 제목과 프롬프트 복사 버튼",
      title: "프롬프트를 올리고 복사합니다",
      body: `프롬프트, Claude 스킬, 에이전트 등 ${skills}개가 올라와 있습니다.`,
      ui: (
        <div className="flex items-center justify-between gap-3 rounded-2xl bg-surface px-5 py-4">
          <div className="min-w-0">
            <span className="badge">프롬프트</span>
            <p className="mt-2 truncate font-semibold">코드 리뷰 요청 프롬프트</p>
          </div>
          <span className="shrink-0 rounded-full border border-border-strong px-4 py-2 text-sm font-semibold">복사</span>
        </div>
      ),
    },
    {
      href: "/sites",
      link: "동지 홈페이지 보기",
      alt: "동지 홈페이지 카드: 사이트 이름과 사용 기술",
      title: "직접 만든 홈페이지를 소개합니다",
      body: "주소와 사용 기술을 올리면 동지들이 들러 피드백을 남깁니다.",
      ui: (
        <div className="flex items-center gap-4 rounded-2xl bg-surface p-4">
          <span className="grid h-14 w-20 shrink-0 place-items-center rounded-xl bg-foreground font-display text-2xl text-background" aria-hidden>
            7
          </span>
          <div className="min-w-0">
            <p className="truncate font-semibold">새말새몸짓 기본학교 7기</p>
            <p className="mt-1 flex flex-wrap gap-1">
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
      title: "강의자료를 폴더별로 받습니다",
      body: `다섯 폴더에 나눠 두고, 한 파일에 ${maxMb}MB까지 올립니다.`,
      ui: (
        <ul className="divide-y divide-border rounded-2xl bg-surface px-5">
          {DRIVE_FOLDERS.slice(1, 3).map((f) => (
            <li key={f} className="flex items-center justify-between py-3 font-semibold">
              {f}
              <span className="tabular-nums text-sm font-medium text-tertiary">{folderCount(f)}개</span>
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
      ui: <div className="flex h-12 items-center rounded-full bg-surface px-5 text-sm text-tertiary">이름, 소개, GitHub 아이디로 찾기</div>,
    },
  ];

  const kinds = [...Object.values(SKILL_CATEGORIES), ...DRIVE_FOLDERS.filter((f) => f !== "일반"), "개인 홈페이지", "포트폴리오"];

  return (
    <>
      {/* ── hero ── */}
      <section data-enter aria-labelledby="hero-h" className="hero screen-hero relative flex flex-col overflow-hidden">
        <div className="wrap container-page flex h-full flex-col">
          <div className="hero-text flex h-full flex-col">
            <p data-enter-up className="text-[15px] font-medium text-secondary" style={{ ["--i" as string]: 0 }}>
              {notice}
            </p>
            <h1 id="hero-h" className="mt-3 font-display text-[52px] leading-[0.98] sm:text-[88px] lg:text-[120px]">
              <span className="enter-line">
                <span>기본학교 7기</span>
              </span>
              <span className="enter-line">
                <span>AI 스킬과 자료실</span>
              </span>
            </h1>
            <div className="mt-6 flex flex-col gap-6 lg:mt-8 lg:flex-row lg:items-end lg:justify-between">
              <p data-enter-up className="hero__lead max-w-[46ch] text-lg leading-relaxed text-secondary" style={{ ["--i" as string]: 1 }}>
                쓸 만한 프롬프트와 Claude 스킬은 카드로 올려 바로 복사하고, 강의자료와 과제는 폴더별로 모읍니다. 운영진이 승인한 기본학교 동지만 봅니다.
              </p>
              <div data-enter-up className="flex shrink-0 gap-3" style={{ ["--i" as string]: 2 }}>
                <Link href="/signup" className="btn-primary h-12 flex-1 px-7 sm:flex-none">
                  {MAIN_ACTION}
                </Link>
                <Link href="/about" className="btn-ghost h-12 flex-1 px-7 sm:flex-none">
                  소개 읽기
                </Link>
              </div>
            </div>
            {/* 실제 앱 화면이 큰 둥근 카드 안에서 바닥까지 이어지고 아래가 바탕으로 사라짐 */}
            <div
              data-enter-media
              className="hero__window mt-8 min-h-0 w-full flex-1 overflow-hidden rounded-t-[28px] bg-muted px-4 pt-6 [mask-image:linear-gradient(to_bottom,#000_80%,transparent)] sm:px-10 sm:pt-10"
            >
              <HeroWindow counts={catCounts} />
            </div>
          </div>
        </div>
      </section>

      {/* ── spaces ── */}
      <section id="spaces" aria-labelledby="spaces-h" className="screen hm2">
        <div className="wrap container-page">
          <div className="grid gap-3 lg:grid-cols-12 lg:items-end lg:gap-6">
            <h2 id="spaces-h" className={`${H2} lg:col-span-6`}>
              네 공간
            </h2>
            <p className="max-w-[40ch] text-lg text-secondary lg:col-span-5 lg:col-start-7">가입이 승인되면 모두 열립니다. 로그인한 동지에게만 보입니다.</p>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {spaces.map((s, i) => (
              <Link key={s.href} href={s.href} className="lift group grid min-w-0 gap-5 rounded-[24px] bg-muted p-6 lg:grid-cols-2 lg:items-center lg:p-7">
                <div className="min-w-0">
                  <span className="tabular-nums text-sm font-bold text-accent">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-2 text-[22px] font-bold leading-snug tracking-[-0.02em]">{s.title}</h3>
                  <p className="mt-2 leading-relaxed text-secondary">{s.body}</p>
                  <span className="u-bare mt-4 inline-block text-[15px] font-semibold">{s.link}</span>
                </div>
                <div data-visual data-ui role="img" aria-label={s.alt} className="min-w-0">
                  {s.ui}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── join ── */}
      <section id="join" aria-labelledby="join-h" className="screen hm2 bg-muted">
        <div className="wrap container-page">
          <div className="grid gap-3 lg:grid-cols-12 lg:items-end lg:gap-6">
            <h2 id="join-h" className={`${H2} lg:col-span-6`}>
              가입 절차
            </h2>
            <p className="max-w-[40ch] text-lg text-secondary lg:col-span-5 lg:col-start-7">신청서를 보내면 운영진이 이름과 기수를 직접 확인하고 승인합니다.</p>
          </div>
          <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-6">
            <ol>
              {[
                ["가입 신청서 쓰기", "아이디, 비밀번호, 이름을 적고 기본학교 기수를 고릅니다."],
                ["이메일 인증", "이메일로 받은 6자리 인증번호를 같은 화면에서 입력합니다."],
                ["운영진 승인", "운영진이 이름과 기수를 확인하고 승인하면 이메일로 알려 드립니다."],
              ].map(([t, d], i) => (
                <li key={t} className="grid grid-cols-[64px_1fr] gap-4 border-t border-border-strong py-5 last:border-b">
                  <span className="font-display text-[40px] leading-none text-foreground">{i + 1}</span>
                  <div>
                    <h3 className="text-xl font-bold tracking-[-0.02em]">{t}</h3>
                    <p className="mt-1 leading-relaxed text-secondary">{d}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div data-visual data-ui role="img" aria-label="가입 신청 화면: 이메일 인증과 기수 선택" className="rounded-[24px] bg-surface p-7 sm:p-9">
              <p className="font-display text-3xl">가입 신청</p>
              <p className="mt-6 text-sm font-semibold">이메일</p>
              <div className="mt-2 flex gap-2">
                <div className="flex h-12 flex-1 items-center rounded-xl border border-border-strong px-4 text-tertiary">you@example.com</div>
                <div className="flex h-12 items-center rounded-full border border-border-strong px-4 text-sm font-semibold">인증번호 받기</div>
              </div>
              <p className="mt-4 text-sm font-semibold">기본학교 기수</p>
              <div className="mt-2 flex h-12 items-center rounded-xl border-2 border-foreground px-4 font-semibold">7기</div>
              <div className="mt-6 flex h-12 items-center justify-center rounded-full bg-foreground font-semibold text-background">가입 신청하기</div>
            </div>
          </div>
          {/* moment: marquee-row (올라오는 자료의 종류) */}
          <div data-moment="marquee-row" data-moment-opts='{"speed": 40, "gap": 56}' className="marquee-big relative mt-10" aria-label="올라오는 자료 종류">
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
            <h2 id="faq-h" className={`${H2} lg:col-span-6`}>
              질문
            </h2>
            <p className="mt-4 text-lg text-secondary">다른 궁금한 점은 7기 단톡방에서 운영진에게 물어보세요.</p>
            <div data-visual data-ui role="img" aria-label={`자료실 업로드 화면: 한 파일 ${maxMb}MB까지`} className="mt-8 hidden rounded-[24px] bg-muted p-6 lg:block">
              <div className="rounded-2xl border-2 border-dashed border-border-strong bg-surface px-5 py-8 text-center">
                <p className="font-semibold">파일을 끌어다 놓거나 클릭해서 선택하세요</p>
                <p className="mt-1 text-sm text-tertiary">한 파일 {maxMb}MB까지</p>
              </div>
            </div>
          </div>
          <dl className="lg:col-span-6 lg:col-start-7">
            {[
              ["누가 가입할 수 있나요?", "새말새몸짓 기본학교 동지만 가입할 수 있습니다. 신청서를 보내면 운영진이 이름과 기수를 확인하고 승인합니다."],
              ["올린 글은 누가 보나요?", "승인받고 로그인한 동지만 봅니다. 가입하지 않은 사람에게는 이 첫 화면과 소개 페이지만 보입니다."],
              ["파일은 얼마나 큰 것까지 올릴 수 있나요?", `한 파일에 ${maxMb}MB까지 올릴 수 있고, 내려받을 때는 원래 파일 이름 그대로 받습니다.`],
              ["내가 올린 글은 지울 수 있나요?", "글, 댓글, 파일은 올린 본인과 운영진이 고치거나 지울 수 있습니다."],
              ["승인됐는지 어떻게 알 수 있나요?", "가입할 때 적은 이메일로 승인 메일이 갑니다. 그때부터 아이디로 로그인할 수 있습니다."],
            ].map(([q, a]) => (
              <div key={q} className="border-t border-border-strong py-5 last:border-b">
                <dt className="text-xl font-bold tracking-[-0.02em]">{q}</dt>
                <dd className="mt-2 leading-relaxed text-secondary">{a}</dd>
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
