import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "소개",
  description: "새말새몸짓 기본학교 7기 커뮤니티의 취지와 함께 걸어갈 여정을 소개합니다.",
};

// 내용은 7기 상황에 맞게 자유롭게 수정하세요.
const values = [
  { title: "기본에 충실하게", desc: "화려한 기술보다 단단한 기본기. 원리를 이해하고 스스로 설명할 수 있을 때까지 파고듭니다." },
  { title: "나누면 커진다", desc: "배운 것은 기록하고 공유합니다. 한 사람의 시행착오가 모두의 지름길이 됩니다." },
  { title: "함께 만든다", desc: "혼자 하기 어려운 일도 동지와 함께라면 가능합니다. 서로의 강점을 연결합니다." },
  { title: "AI를 도구로 다룬다", desc: "AI를 두려워하지 않고 도구로 씁니다. 좋은 프롬프트와 스킬을 함께 다듬어 갑니다." },
];

const timeline = [
  { title: "합류와 인사", desc: "7기 인증, 프로필 작성, 서로 알아가기" },
  { title: "배움과 기록", desc: "강의자료와 노트를 자료실에 쌓고 AI 스킬을 공유" },
  { title: "함께 만들기", desc: "동지들과 팀을 꾸려 실제 결과물을 만들기" },
  { title: "돌아보기", desc: "경험을 정리해 다음 기수에게 남기기" },
];

export default function AboutPage() {
  return (
    <div className="container-page py-16 sm:py-24">
      <section className="max-w-3xl">
        <p className="text-sm font-semibold text-accent">소개</p>
        <h1 className="mt-4 font-serif text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
          <span className="whitespace-nowrap">새말새몸짓</span> <span className="whitespace-nowrap">기본학교 7기</span>
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-secondary">
          기본학교 7기는 서로를 &lsquo;동지&rsquo;라 부르며 함께 성장하는 학습 공동체입니다. 이 홈페이지는 7기 동지들의 결속을 다지고, 학습 자료와
          AI 스킬을 나누며, 함께 만드는 일을 시작하는 곳입니다.
        </p>
      </section>

      <section className="mt-20" aria-labelledby="values">
        <h2 id="values" className="border-b border-foreground pb-3 font-serif text-2xl font-bold">우리가 지키는 것</h2>
        <ol className="divide-y divide-border">
          {values.map((v, i) => (
            <li key={v.title} className="grid gap-2 py-7 sm:grid-cols-[4rem_14rem_1fr] sm:gap-6">
              <span className="tabular-nums text-sm font-semibold text-accent">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="text-lg font-bold">{v.title}</h3>
              <p className="leading-relaxed text-secondary">{v.desc}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-16" aria-labelledby="journey">
        <h2 id="journey" className="border-b border-foreground pb-3 font-serif text-2xl font-bold">7기의 여정</h2>
        <ol className="grid sm:grid-cols-2 lg:grid-cols-4">
          {timeline.map((t, i) => (
            <li key={t.title} className="border-b border-border py-7 lg:border-b-0 lg:border-r lg:px-6 lg:first:pl-0 lg:last:border-r-0">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-primary text-sm font-bold text-primary-fg">{i + 1}</span>
              <h3 className="mt-4 font-bold">{t.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-secondary">{t.desc}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-16 flex flex-col items-start gap-5 rounded-lg bg-muted p-8 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-serif text-xl font-bold">7기 동지라면 지금 함께하세요</h2>
          <p className="mt-1 text-secondary">운영진에게 받은 인증 코드로 바로 가입할 수 있습니다.</p>
        </div>
        <Link href="/signup" className="btn-primary">
          회원가입 <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </section>
    </div>
  );
}
