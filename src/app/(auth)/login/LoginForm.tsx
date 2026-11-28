"use client";

import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import { useRef, useState } from "react";
import { CircleCheck, Loader2 } from "lucide-react";
import FieldError from "@/components/ui/FieldError";

export default function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const emailRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    const form = new FormData(e.currentTarget);
    if (!form.get("email") || !form.get("password")) {
      setError("이메일과 비밀번호를 모두 입력하세요.");
      emailRef.current?.focus();
      return;
    }
    setLoading(true);
    const res = await signIn("credentials", {
      email: form.get("email"),
      password: form.get("password"),
      redirect: false,
    });
    setLoading(false);

    if (!res || res.error) {
      setError("이메일 또는 비밀번호가 맞지 않아요. 대소문자와 오타를 확인해 주세요.");
      emailRef.current?.focus();
      return;
    }
    // 미들웨어가 붙여준 callbackUrl은 같은 사이트 경로일 때만 사용
    const cb = params.get("callbackUrl");
    let next = "/";
    if (cb) {
      try {
        const url = new URL(cb, window.location.origin);
        if (url.origin === window.location.origin) next = url.pathname + url.search;
      } catch {}
    }
    router.push(next);
    router.refresh();
  }

  const invalid = error ? { "aria-invalid": true, "aria-describedby": "login-error" } : {};

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate>
      {params.get("joined") && (
        <p role="status" className="flex items-center gap-2 rounded-md border border-border bg-muted px-4 py-3 text-sm font-medium">
          <CircleCheck className="h-4 w-4 shrink-0" aria-hidden /> 가입이 완료되었어요. 로그인해 주세요.
        </p>
      )}
      <div>
        <label htmlFor="email" className="label">이메일</label>
        <input ref={emailRef} id="email" name="email" type="email" required autoComplete="email" className="input" placeholder="you@example.com" {...invalid} />
      </div>
      <div>
        <label htmlFor="password" className="label">비밀번호</label>
        <input id="password" name="password" type="password" required autoComplete="current-password" className="input" {...invalid} />
        <div role="alert">
          <FieldError name="login" error={error ?? undefined} />
        </div>
      </div>
      <button type="submit" disabled={loading} className="btn-primary w-full">
        {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
        {loading ? "로그인 중…" : "로그인"}
      </button>
    </form>
  );
}
