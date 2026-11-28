const steps = [
  ["가입 신청서", "아이디, 비밀번호, 이름을 적고 기본학교 기수를 고릅니다."],
  ["이메일 인증", "같은 화면에서 6자리 인증번호를 받아 입력합니다."],
  ["운영진 승인", "운영진이 이름과 기수를 확인하면 승인 메일이 갑니다."],
];

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="container-page grid min-h-[calc(100vh-12rem)] items-center gap-12 py-12 lg:grid-cols-2 lg:py-20">
      <aside className="on-dark hidden h-full flex-col justify-between rounded-[28px] bg-[#0A0A0A] p-10 text-white lg:flex">
        <div>
          <p className="text-sm font-semibold text-white/60">새말새몸짓 기본학교 7기</p>
          <h2 className="mt-4 font-display text-5xl">
            기본학교
            <br />
            동지만 들어옵니다
          </h2>
        </div>
        <ol className="mt-12">
          {steps.map(([t, d], i) => (
            <li key={t} className="grid grid-cols-[48px_1fr] gap-3 border-t border-white/15 py-4">
              <span className="font-display text-3xl">{i + 1}</span>
              <div>
                <p className="font-semibold">{t}</p>
                <p className="mt-0.5 text-sm text-white/60">{d}</p>
              </div>
            </li>
          ))}
        </ol>
      </aside>
      <div className="mx-auto w-full max-w-sm">{children}</div>
    </div>
  );
}
