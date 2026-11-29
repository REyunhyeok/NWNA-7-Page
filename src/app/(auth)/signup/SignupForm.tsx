"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { useFormState } from "react-dom";
import SubmitButton from "@/components/SubmitButton";
import FieldError from "@/components/ui/FieldError";
import { errorProps, useFocusFirstError } from "@/lib/useFocusFirstError";
import { COHORTS } from "@/lib/validators";

const CODE_TTL_SEC = 180; // src/lib/verification.ts 와 같은 값
import { applySignup, checkUsername, sendSignupCode, verifySignupCode, type CodeResult, type SignupState } from "./actions";

function Note({ id, r }: { id: string; r: CodeResult | null }) {
  if (!r) return null;
  return (
    <p id={id} role={r.ok ? "status" : "alert"} className={`mt-1.5 text-sm font-medium ${r.ok ? "text-accent" : "text-danger"}`}>
      {r.message}
    </p>
  );
}

export default function SignupForm() {
  const ref = useRef<HTMLFormElement>(null);
  const [state, action] = useFormState<SignupState, FormData>(applySignup, {});
  useFocusFirstError(ref, state);

  // 제출 뒤 고치기 시작한 칸은 예전 오류를 숨긴다. 기록은 제출 결과(state)마다 따로 두어, 새 결과가 오면 즉시 비어 있다
  const [editLog, setEditLog] = useState<{ for: SignupState; keys: Record<string, boolean> }>({ for: state, keys: {} });
  const edited = editLog.for === state ? editLog.keys : {};
  const markEdited = (n: string) =>
    setEditLog((prev) => {
      const keys = prev.for === state ? prev.keys : {};
      return keys[n] ? prev : { for: state, keys: { ...keys, [n]: true } };
    });
  const e = Object.fromEntries(Object.entries(state.errors ?? {}).filter(([k]) => !(edited[k] || (k === "emailToken" && edited.email)))) as NonNullable<SignupState["errors"]>;

  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [token, setToken] = useState("");
  const [sent, setSent] = useState<CodeResult | null>(null);
  const [verified, setVerified] = useState<CodeResult | null>(null);
  const [idCheck, setIdCheck] = useState<CodeResult | null>(null);
  const [sending, startSend] = useTransition();
  // 인증번호 남은 시간 (서버도 3분이 지나면 거절한다. 화면 표시는 안내용)
  const [expiresAt, setExpiresAt] = useState<number | null>(null);
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (!expiresAt) return;
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [expiresAt]);
  const left = expiresAt ? Math.max(0, Math.ceil((expiresAt - now) / 1000)) : 0;
  const leftText = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}`;
  const [verifying, startVerify] = useTransition();

  const count = Object.keys(e).filter((k) => k !== "form").length;
  const emailError = e.email ?? e.emailToken;

  return (
    <form
      ref={ref}
      action={action}
      className="space-y-5"
      noValidate
      onInput={(ev) => {
        const n = (ev.target as HTMLInputElement).name;
        if (n) markEdited(n);
      }}
      onChange={(ev) => {
        const n = (ev.target as HTMLSelectElement).name;
        if (n) markEdited(n);
      }}
    >
      {count > 1 && (
        <p role="alert" className="rounded-2xl border border-danger/40 bg-danger-soft px-4 py-3 text-sm font-medium text-danger">
          입력 내용 {count}곳을 확인해 주세요.
        </p>
      )}

      {/* 아이디 */}
      <div>
        <label htmlFor="username" className="label">
          아이디 <span className="hint">· 영문 소문자로 시작, 4~20자</span>
        </label>
        <input
          id="username"
          name="username"
          autoComplete="username"
          autoCapitalize="none"
          spellCheck={false}
          required
          className="input"
          onBlur={async (ev) => setIdCheck(ev.target.value ? await checkUsername(ev.target.value) : null)}
          onChange={() => setIdCheck(null)}
          {...errorProps("username", e.username)}
        />
        {e.username ? <FieldError name="username" error={e.username} /> : <Note id="username-check" r={idCheck} />}
      </div>

      {/* 비밀번호 */}
      <div>
        <label htmlFor="password" className="label">
          비밀번호 <span className="hint">· 영문과 숫자를 섞어 8자 이상</span>
        </label>
        <input id="password" name="password" type="password" autoComplete="new-password" required className="input" {...errorProps("password", e.password)} />
        <FieldError name="password" error={e.password} />
      </div>
      <div>
        <label htmlFor="passwordConfirm" className="label">비밀번호 확인</label>
        <input id="passwordConfirm" name="passwordConfirm" type="password" autoComplete="new-password" required className="input" {...errorProps("passwordConfirm", e.passwordConfirm)} />
        <FieldError name="passwordConfirm" error={e.passwordConfirm} />
      </div>

      {/* 이름 */}
      <div>
        <label htmlFor="name" className="label">이름</label>
        <input id="name" name="name" autoComplete="name" required placeholder="홍길동" className="input" {...errorProps("name", e.name)} />
        <FieldError name="name" error={e.name} />
      </div>

      {/* 이메일 + 인증 */}
      <div>
        <label htmlFor="email" className="label">이메일</label>
        <div className="flex gap-2">
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            readOnly={!!token}
            onChange={(ev) => {
              setEmail(ev.target.value);
              setSent(null);
              setExpiresAt(null);
              setVerified(null);
              setToken("");
            }}
            placeholder="you@example.com"
            className="input read-only:bg-muted"
            {...errorProps("email", emailError)}
          />
          {token ? (
            <button
              type="button"
              className="btn-ghost h-12 shrink-0 px-5"
              onClick={() => {
                setToken("");
                setVerified(null);
                setSent(null);
                setCode("");
              }}
            >
              변경
            </button>
          ) : (
            <button
              type="button"
              disabled={sending || !email}
              className="btn-ghost h-12 shrink-0 px-5"
              onClick={() =>
                startSend(async () => {
                  const r = await sendSignupCode(email);
                  setSent(r);
                  if (r.ok) {
                    setExpiresAt(Date.now() + CODE_TTL_SEC * 1000);
                    setNow(Date.now());
                    setVerified(null);
                    setCode("");
                  }
                })
              }
            >
              {sending ? "보내는 중…" : sent?.ok ? "다시 받기" : "인증번호 받기"}
            </button>
          )}
        </div>
        {emailError ? <FieldError name="email" error={emailError} /> : !token && <Note id="email-sent" r={sent} />}
        <input type="hidden" name="emailToken" value={token} />

        {sent?.ok && !token && (
          <div className="mt-3">
            <div className="flex items-baseline justify-between">
              <label htmlFor="code" className="label">인증번호 6자리</label>
              <span className={`tabular-nums text-sm font-semibold ${left > 0 ? "text-accent" : "text-danger"}`} aria-live="off">
                {left > 0 ? `남은 시간 ${leftText}` : "시간이 지났어요 · 다시 받아 주세요"}
              </span>
            </div>
            <div className="flex gap-2">
              <input
                id="code"
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={6}
                value={code}
                onChange={(ev) => setCode(ev.target.value.replace(/\D/g, ""))}
                placeholder="000000"
                className="input tracking-[0.3em]"
                aria-invalid={verified ? !verified.ok : false}
                aria-describedby={verified ? "code-check" : undefined}
              />
              <button
                type="button"
                disabled={verifying || code.length !== 6 || left === 0}
                className="btn-primary h-12 shrink-0 px-6"
                onClick={() =>
                  startVerify(async () => {
                    const r = await verifySignupCode(email, code);
                    setVerified(r);
                    if (r.ok && r.token) setToken(r.token);
                  })
                }
              >
                {verifying ? "확인 중…" : "확인"}
              </button>
            </div>
            <Note id="code-check" r={verified} />
          </div>
        )}
        {token && <Note id="email-verified" r={verified} />}
      </div>

      {/* 기수 */}
      <div>
        <label htmlFor="cohort" className="label">기본학교 기수</label>
        <select id="cohort" name="cohort" required defaultValue="" className="input cursor-pointer" {...errorProps("cohort", e.cohort)}>
          <option value="" disabled>
            몇 기인지 선택하세요
          </option>
          {COHORTS.map((n) => (
            <option key={n} value={n}>
              {n}기
            </option>
          ))}
        </select>
        <FieldError name="cohort" error={e.cohort} />
      </div>

      {e.form && <p role="alert" className="field-error">{e.form}</p>}
      <SubmitButton className="btn-primary h-12 w-full" pendingText="신청하는 중…">
        가입 신청하기
      </SubmitButton>
      <p className="text-sm text-secondary">운영진이 이름과 기수를 확인한 뒤 승인하면, 이메일로 알려 드리고 로그인할 수 있습니다.</p>
    </form>
  );
}
