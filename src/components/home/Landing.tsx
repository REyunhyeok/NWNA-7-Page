import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { prisma } from "@/lib/prisma";

const spaces = [
  { href: "/skills", title: "AI 스킬", desc: "동지들이 직접 써보고 다듬은 프롬프트와 Claude 스킬을 모아 둡니다. 복사 버튼 하나로 바로 가져다 씁니다." },
  { href: "/sites", title: "동지 홈페이지", desc: "각자 만든 홈페이지를 소개하고, 서로 방문해 응원과 피드백을 나눕니다." },
  { href: "/drive", title: "자료실", desc: "강의자료, 과제, 프로젝트 문서를 폴더별로 올리고 내려받습니다." },
  { href: "/members", title: "동지들", desc: "누가 무엇을 공부하고 잘하는지 살피고, 함께할 동지를 찾습니다." },
];

const steps = [
  { title: "인증 코드 받기", desc: "7기 단톡방이나 운영진에게 가입용 인증 코드를 받습니다." },
  { title: "회원가입", desc: "이름, 이메일, 비밀번호와 인증 코드를 입력합니다." },
  { title: "첫 기록 남기기", desc: "프로필을 채우고 첫 스킬이나 자료를 올려 봅니다." },
];

export default async function Landing() {
  const [members, skills, sites, files] = await Promise.all([
    prisma.user.count(),
    prisma.skill.count(),
    prisma.site.count(),
    prisma.fileItem.count(),
  ]);

  return (
    <>
      {/* 첫 화면: 큰 제목 중심 */}
      <section className="border-b border-border">
        <div className="container-page grid gap-12 py-16 sm:py-24 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <div>
            <p className="text-sm font-semibold text-accent">새말새몸짓 기본학교 7기</p>
            <h1 className="mt-5 font-serif text-[2.5rem] font-bold leading-[1.2] tracking-tight sm:text-6xl">
              <span className="whitespace-nowrap">함께 배우고,</span>
              <br />
              <span className="whitespace-nowrap">함께 만드는</span> <span className="whitespace-nowrap">사람들</span>
            </h1>
            <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-secondary">
              써 보니 좋았던 프롬프트, 공부하며 정리한 자료, 직접 만든 홈페이지까지. 7기 동지들이 배운 것을 한곳에 모으고 나눕니다.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/signup" className="btn-primary h-12 px-7 text-base">
                7기 회원가입
              </Link>
              <Link href="/about" className="btn-ghost h-12 px-7 text-base">
                기본학교 7기 소개
              </Link>
            </div>
          </div>

          {/* 지금 7기는 */}
          <aside aria-labelledby="now" className="border-t-2 border-foreground pt-5">
            <h2 id="now" className="text-sm font-semibold">지금 7기는</h2>
            <dl className="mt-3 divide-y divide-border">
              {[
                ["함께하는 동지", members, "명"],
                ["공유된 AI 스킬", skills, "개"],
                ["소개된 홈페이지", sites, "곳"],
                ["자료실 파일", files, "개"],
              ].map(([k, v, unit]) => (
                <div key={k as string} className="flex items-baseline justify-between py-3.5">
                  <dt className="text-secondary">{k}</dt>
                  <dd className="tabular-nums">
                    <span className="font-serif text-2xl font-bold text-primary">{v}</span>
                    <span className="ml-1 text-sm text-tertiary">{unit}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </section>

      {/* 네 공간 */}
      <section className="container-page py-20" aria-labelledby="spaces">
        <h2 id="spaces" className="font-serif text-3xl font-bold tracking-tight">이곳에서 할 수 있는 일</h2>
        <p className="mt-2 text-secondary">가입하면 네 공간을 모두 이용할 수 있습니다.</p>
        <ol className="mt-10 grid border-t border-foreground sm:grid-cols-2 lg:grid-cols-4">
          {spaces.map((s, i) => (
            <li key={s.href} className="border-b border-border sm:odd:border-r sm:odd:pr-6 sm:even:pl-6 lg:border-b-0 lg:border-r lg:px-6 lg:first:pl-0 lg:last:border-r-0 lg:last:pr-0">
              <Link href={s.href} className="group flex h-full cursor-pointer flex-col py-7">
                <span className="tabular-nums text-sm font-semibold text-accent">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 text-xl font-bold">{s.title}</h3>
                <p className="mt-2 flex-1 leading-relaxed text-secondary">{s.desc}</p>
                <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-primary underline-offset-4 group-hover:underline">
                  바로가기 <ArrowRight className="h-4 w-4" aria-hidden />
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      {/* 가입 방법 */}
      <section className="border-y border-border bg-muted py-20" aria-labelledby="join">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_2fr]">
          <div>
            <h2 id="join" className="font-serif text-3xl font-bold tracking-tight">가입 방법</h2>
            <p className="mt-2 text-secondary">7기 동지라면 세 단계로 합류할 수 있습니다.</p>
          </div>
          <ol className="grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.title} className="bg-surface p-6">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-primary text-sm font-bold text-primary-fg">{i + 1}</span>
                <h3 className="mt-4 font-bold">{s.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-secondary">{s.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 마무리 */}
      <section className="bg-primary text-primary-fg">
        <div className="container-page flex flex-col gap-6 py-16 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-serif text-3xl font-bold tracking-tight">7기 동지라면, 지금 함께하세요</h2>
            <p className="mt-2 opacity-80">혼자 알기 아까운 것을 남겨 두면, 누군가의 하루가 조금 쉬워집니다.</p>
          </div>
          <Link href="/signup" className="btn h-12 shrink-0 bg-primary-fg px-7 text-base text-primary hover:opacity-90">
            회원가입 <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </section>
    </>
  );
}
