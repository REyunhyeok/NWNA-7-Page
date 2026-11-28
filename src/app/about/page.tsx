import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpenCheck, Bot, Hammer, Share2, type LucideIcon } from "lucide-react";

export const metadata: Metadata = {
  title: "소개",
  description: "기본학교 7기의 취지와 비전, 그리고 7기가 함께 걸어갈 여정을 소개합니다.",
};

// 내용은 7기 상황에 맞게 자유롭게 수정하세요.
const values: { icon: LucideIcon; title: string; desc: string }[] = [
  { icon: BookOpenCheck, title: "기본에 충실하게", desc: "화려한 기술보다 단단한 기본기. 원리를 이해하고 스스로 설명할 수 있을 때까지 파고듭니다." },
  { icon: Share2, title: "나누면 커진다", desc: "배운 것은 기록하고 공유합니다. 한 사람의 시행착오가 모두의 지름길이 됩니다." },
  { icon: Hammer, title: "함께 만든다", desc: "혼자 하기 어려운 프로젝트도 동지와 함께라면 가능합니다. 서로의 강점을 연결합니다." },
  { icon: Bot, title: "AI와 협업한다", desc: "AI를 두려워하지 않고 도구로 다룹니다. 좋은 프롬프트와 스킬을 함께 다듬어 갑니다." },
];

const timeline = [
  { phase: "Phase 1", title: "합류 & 온보딩", desc: "7기 인증, 프로필 작성, 서로 알아가기" },
  { phase: "Phase 2", title: "학습 & 아카이빙", desc: "강의자료·노트를 드라이브에 쌓고 AI 스킬을 공유" },
  { phase: "Phase 3", title: "팀 프로젝트", desc: "동지들과 팀을 꾸려 실제 결과물을 만들기" },
  { phase: "Phase 4", title: "회고 & 다음 기수로", desc: "경험을 정리해 다음 기수에게 남기기" },
];

export default function AboutPage() {
  return (
    <div className="container-page py-14 sm:py-20">
      <section className="max-w-3xl">
        <p className="eyebrow">about / cohort 7</p>
        <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
          우리는 <span className="text-primary">기본학교 7기</span>입니다
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-secondary">
          기본학교 7기는 서로를 &lsquo;동지&rsquo;라 부르며 함께 성장하는 학습 공동체입니다. 이 홈페이지는 7기 동지들의 결속을 다지고,
          학습 자료와 AI 스킬을 공유하며, 프로젝트 협업을 시작하는 허브로 만들어졌습니다.
        </p>
      </section>

      <section className="mt-20" aria-labelledby="vision">
        <h2 id="vision" className="text-2xl font-bold tracking-tight">우리의 비전</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {values.map(({ icon: Icon, title, desc }, i) => (
            <div key={title} className="card p-6">
              <div className="flex items-center justify-between">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary-soft text-primary">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <span className="font-mono text-sm text-tertiary">0{i + 1}</span>
              </div>
              <h3 className="mt-5 text-lg font-bold">{title}</h3>
              <p className="mt-2 leading-relaxed text-secondary">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-20" aria-labelledby="journey">
        <h2 id="journey" className="text-2xl font-bold tracking-tight">7기의 여정</h2>
        <ol className="mt-8 grid gap-4 md:grid-cols-4">
          {timeline.map((t, i) => (
            <li key={t.phase} className="relative rounded-2xl border border-border bg-surface p-5">
              <div className="flex items-center gap-2">
                <span className="grid h-7 w-7 place-items-center rounded-full bg-foreground font-mono text-xs font-semibold text-background">{i + 1}</span>
                <span className="font-mono text-xs text-tertiary">{t.phase}</span>
              </div>
              <h3 className="mt-4 font-bold">{t.title}</h3>
              <p className="mt-1 text-sm text-secondary">{t.desc}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-20 flex flex-col items-start gap-5 rounded-3xl border border-border bg-surface p-8 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-bold">7기 동지라면 지금 합류하세요</h2>
          <p className="mt-1 text-secondary">운영진에게 받은 인증 코드로 바로 가입할 수 있어요.</p>
        </div>
        <Link href="/signup" className="btn-primary">
          가입하기 <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </section>
    </div>
  );
}
