import Link from "next/link";
import {
  ArrowRight,
  Check,
  Copy,
  FolderOpen,
  Globe,
  Heart,
  MessageCircle,
  KeyRound,
  Share2,
  Sparkles,
  UserPlus,
  Users,
} from "lucide-react";
import { prisma } from "@/lib/prisma";
import { SKILL_CATEGORIES, type SkillCategory } from "@/lib/validators";

export default async function Landing() {
  const [members, skills, sites, files, byCategory] = await Promise.all([
    prisma.user.count(),
    prisma.skill.count(),
    prisma.site.count(),
    prisma.fileItem.count(),
    prisma.skill.groupBy({ by: ["category"], _count: true }),
  ]);
  const categoryCount = (k: string) => byCategory.find((c) => c.category === k)?._count ?? 0;

  return (
    <>
      {/* ── Hero ── */}
      <section className="container-page grid items-center gap-12 pb-16 pt-14 sm:pt-20 lg:grid-cols-[1.1fr_1fr] lg:pb-24">
        <div className="animate-fade-up">
          <p className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-medium text-secondary">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
            </span>
            동지 <b className="font-mono text-foreground">{members}</b>명이 함께하는 중
          </p>
          <h1 className="mt-6 text-4xl font-bold leading-[1.15] tracking-tight sm:text-5xl lg:text-6xl">
            함께 배우고,
            <br />
            <span className="text-primary">함께 만드는</span>
            <br />
            기본학교 7기
          </h1>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-secondary sm:text-lg">
            잘 먹히는 프롬프트, 직접 만든 홈페이지, 강의 자료까지. 7기 동지들의 배움이 흩어지지 않고 한곳에 쌓이는 곳입니다.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/signup" className="btn-primary h-12 px-6 text-base">
              7기 인증하고 시작하기 <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <Link href="/about" className="btn-ghost h-12 px-6 text-base">
              7기 소개 보기
            </Link>
          </div>
        </div>

        {/* 제품 미리보기: 스킬 카드 */}
        <div aria-hidden className="relative animate-fade-up [animation-delay:120ms]">
          <div className="absolute -inset-y-6 inset-x-0 -z-10 sm:-inset-6 rounded-[2rem] bg-gradient-to-br from-primary/15 via-transparent to-success/10 blur-2xl" />
          <div className="rounded-2xl border border-border bg-surface p-4 shadow-xl shadow-primary/5">
            <div className="flex items-center justify-between px-1">
              <span className="badge-primary">
                <Sparkles className="h-3 w-3" /> 프롬프트
              </span>
              <span className="flex items-center gap-3 font-mono text-xs text-tertiary">
                <span className="flex items-center gap-1"><Heart className="h-3.5 w-3.5" /> 24</span>
                <span className="flex items-center gap-1"><MessageCircle className="h-3.5 w-3.5" /> 7</span>
              </span>
            </div>
            <p className="mt-3 px-1 font-semibold">코드 리뷰 요청 프롬프트</p>
            <p className="mt-1 px-1 text-sm text-secondary">변경된 코드를 시니어 개발자 관점에서 리뷰받기</p>
            <div className="mt-4 overflow-hidden rounded-xl border border-slate-800 bg-slate-950">
              <div className="flex items-center justify-between border-b border-slate-800 px-3 py-2">
                <span className="font-mono text-xs text-slate-400">prompt.md</span>
                <span className="inline-flex items-center gap-1 rounded-md border border-slate-700 px-2 py-0.5 font-mono text-xs text-slate-300">
                  <Copy className="h-3 w-3" /> 복사
                </span>
              </div>
              <pre className="whitespace-pre-wrap p-3 font-mono text-[12.5px] leading-relaxed text-slate-200">
{`당신은 10년차 시니어 개발자입니다.
아래 diff를 리뷰하고 다음 순서로 답하세요.
1. 버그 가능성 (재현 시나리오 포함)
2. 보안 이슈
3. 구조 개선 제안`}
              </pre>
            </div>
          </div>
          <div className="absolute -bottom-5 -left-3 hidden items-center gap-2 rounded-xl border border-border bg-surface px-3 py-2 text-sm shadow-lg sm:flex">
            <span className="grid h-7 w-7 place-items-center rounded-lg bg-success-soft text-success">
              <Check className="h-4 w-4" />
            </span>
            <span className="text-secondary">
              버튼 하나로 <b className="text-foreground">바로 복사</b>
            </span>
          </div>
        </div>
      </section>

      {/* ── Stats ── */}
      <section aria-label="커뮤니티 활동" className="border-y border-border bg-surface">
        <dl className="container-page grid grid-cols-2 divide-border sm:grid-cols-4 sm:divide-x">
          {[
            { k: "함께하는 동지", v: members, icon: Users },
            { k: "공유된 AI 스킬", v: skills, icon: Sparkles },
            { k: "소개된 홈페이지", v: sites, icon: Globe },
            { k: "쌓인 자료", v: files, icon: FolderOpen },
          ].map(({ k, v, icon: Icon }) => (
            <div key={k} className="flex items-center gap-3 px-2 py-6 sm:justify-center">
              <Icon className="h-5 w-5 text-tertiary" aria-hidden />
              <div>
                <dd className="font-mono text-2xl font-semibold">{v}</dd>
                <dt className="text-xs text-secondary">{k}</dt>
              </div>
            </div>
          ))}
        </dl>
      </section>

      {/* ── Bento: 4 hubs ── */}
      <section className="container-page py-20">
        <p className="eyebrow">what&apos;s inside</p>
        <h2 className="mt-2 text-3xl font-bold tracking-tight">7기를 위한 네 가지 공간</h2>
        <p className="mt-2 text-secondary">가입하면 모든 공간을 바로 이용할 수 있어요.</p>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          <div className="card flex flex-col p-6 md:col-span-2 md:row-span-2">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary-soft text-primary">
              <Sparkles className="h-5 w-5" aria-hidden />
            </span>
            <h3 className="mt-5 text-xl font-bold">AI 스킬 공유</h3>
            <p className="mt-2 max-w-md text-secondary">
              동지들이 직접 써보고 검증한 프롬프트·Claude 스킬·에이전트 워크플로우. 카드 한 장에서 복사 버튼 하나로 바로 가져가세요.
            </p>
            <ul className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-3">
              {Object.entries(SKILL_CATEGORIES).map(([key, label]) => (
                <li key={key} className="flex items-center justify-between rounded-xl border border-border bg-background px-3 py-2.5 text-sm">
                  <span>{label}</span>
                  <span className="font-mono text-xs text-tertiary">{categoryCount(key as SkillCategory)}</span>
                </li>
              ))}
            </ul>
          </div>
          {[
            { icon: Globe, title: "동지 홈페이지", desc: "각자 만든 홈페이지를 소개하고 방문하고, 응원과 피드백을 주고받아요." },
            { icon: FolderOpen, title: "자료 드라이브", desc: "강의자료·과제·프로젝트 문서를 폴더별로 올리고 내려받는 7기 전용 아카이브." },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="card p-6">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-muted text-foreground">
                <Icon className="h-5 w-5" aria-hidden />
              </span>
              <h3 className="mt-5 font-bold">{title}</h3>
              <p className="mt-2 text-sm text-secondary">{desc}</p>
            </div>
          ))}
          <div className="card flex flex-col gap-4 p-6 md:col-span-3 md:flex-row md:items-center">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-success-soft text-success">
              <Users className="h-5 w-5" aria-hidden />
            </span>
            <div>
              <h3 className="font-bold">동지 네트워크</h3>
              <p className="mt-1 text-sm text-secondary">누가 무엇을 잘하는지 프로필로 확인하고, 다음 프로젝트를 함께할 동지를 찾아보세요.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── How to join ── */}
      <section className="border-y border-border bg-surface py-20">
        <div className="container-page">
          <p className="eyebrow">how to join</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight">3단계면 합류 완료</h2>
          <ol className="mt-10 grid gap-4 md:grid-cols-3">
            {[
              { icon: KeyRound, title: "인증 코드 받기", desc: "7기 단톡방이나 운영진에게 가입용 인증 코드를 받아요." },
              { icon: UserPlus, title: "가입하기", desc: "이름·이메일·비밀번호와 인증 코드를 입력하면 끝." },
              { icon: Share2, title: "공유 시작", desc: "프로필을 채우고, 첫 스킬이나 내 홈페이지를 소개해 보세요." },
            ].map(({ icon: Icon, title, desc }, i) => (
              <li key={title} className="relative rounded-2xl border border-border bg-background p-6">
                <span className="font-mono text-sm text-tertiary">0{i + 1}</span>
                <Icon className="mt-4 h-6 w-6 text-primary" aria-hidden />
                <h3 className="mt-3 font-bold">{title}</h3>
                <p className="mt-1.5 text-sm text-secondary">{desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section className="container-page pt-20">
        <div className="relative overflow-hidden rounded-3xl bg-slate-950 px-6 py-14 text-center text-white sm:px-12">
          <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(139,92,246,0.35),transparent_60%)]" />
          <div className="relative">
            <p className="font-mono text-xs text-slate-400">$ git commit -m &quot;오늘 배운 것을 나눈다&quot;</p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">혼자 알기 아까운 것, 여기 남겨주세요</h2>
            <p className="mx-auto mt-3 max-w-md text-slate-300">작은 프롬프트 하나, 정리 노트 한 장이 동지의 하루를 바꿉니다.</p>
            <Link href="/signup" className="btn mt-8 h-12 bg-white px-6 text-base text-slate-950 hover:bg-slate-200">
              지금 합류하기 <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
