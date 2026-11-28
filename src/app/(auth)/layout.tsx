import { FolderOpen, Globe, Sparkles, Users } from "lucide-react";

const perks = [
  { icon: Sparkles, text: "동지들이 검증한 AI 프롬프트·스킬을 바로 복사" },
  { icon: Globe, text: "각자 만든 홈페이지를 소개하고 피드백 받기" },
  { icon: FolderOpen, text: "강의자료·과제·프로젝트 문서 아카이브" },
  { icon: Users, text: "다음 프로젝트를 함께할 동지 찾기" },
];

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="container-page grid min-h-[calc(100vh-10rem)] items-center gap-10 py-10 lg:grid-cols-2 lg:py-16">
      <aside className="relative hidden overflow-hidden rounded-3xl bg-slate-950 p-10 text-white lg:block">
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(139,92,246,0.35),transparent_60%)]" />
        <div className="relative">
          <p className="font-mono text-xs uppercase tracking-widest text-violet-300">cohort 7 · members only</p>
          <h2 className="mt-4 text-3xl font-bold leading-snug tracking-tight">
            7기 동지들의 배움이
            <br />
            한곳에 쌓이는 곳
          </h2>
          <ul className="mt-10 space-y-4">
            {perks.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3 text-slate-300">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white/10 text-violet-200">
                  <Icon className="h-4 w-4" aria-hidden />
                </span>
                {text}
              </li>
            ))}
          </ul>
        </div>
      </aside>
      <div className="mx-auto w-full max-w-sm">{children}</div>
    </div>
  );
}
