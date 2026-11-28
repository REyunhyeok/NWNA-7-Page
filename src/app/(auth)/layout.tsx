const perks = [
  "동지들이 직접 써 본 AI 프롬프트와 스킬",
  "각자 만든 홈페이지 소개와 피드백",
  "강의자료·과제·프로젝트 문서 자료실",
  "함께 공부하고 만들 동지 찾기",
];

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="container-page grid min-h-[calc(100vh-12rem)] items-center gap-12 py-12 lg:grid-cols-2 lg:py-20">
      <aside className="hidden h-full flex-col justify-between rounded-lg bg-primary p-10 text-primary-fg lg:flex">
        <div>
          <p className="text-sm font-semibold opacity-80">새말새몸짓 기본학교 7기</p>
          <h2 className="mt-4 font-serif text-3xl font-medium leading-snug">
            동지들의 배움이
            <br />
            쌓이는 곳
          </h2>
        </div>
        <ul className="mt-12 divide-y divide-white/15 border-y border-white/15">
          {perks.map((t) => (
            <li key={t} className="py-3.5 opacity-90">{t}</li>
          ))}
        </ul>
      </aside>
      <div className="mx-auto w-full max-w-sm">{children}</div>
    </div>
  );
}
