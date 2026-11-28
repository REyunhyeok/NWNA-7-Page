"use client";

import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import { useRef, useState } from "react";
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
    if (!form.get("login") || !form.get("password")) {
      setError("아이디(또는 이메일)와 비밀번호를 모두 입력하세요.");
      emailRef.current?.focus();
      return;
    }
    setLoading(true);
    const res = await signIn("credentials", {
      login: form.get("login"),
      password: form.get("password"),
      redirect: false,
    });
    setLoading(false);

    if (!res || res.error) {
      const messages: Record<string, string> = {
        PENDING: "가입 신청을 운영진이 확인하고 있어요. 승인되면 이메일로 알려 드릴게요.",
        REJECTED: "가입 신청이 승인되지 않았어요. 기본학교 동지라면 운영진에게 연락해 주세요.",
        SERVER: "지금 서버에 연결하지 못했어요. 잠시 뒤 다시 시도해 주세요.",
      };
      setError(messages[res?.error ?? ""] ?? "아이디(이메일) 또는 비밀번호가 맞지 않아요. 오타를 확인해 주세요.");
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
        <p role="status" className="flex items-center gap-2 rounded-md border border-border bg-muted px-4 py-3 text-sm font-medium">  가입 신청을 받았어요. 운영진 승인 후 로그인할 수 있어요.
        </p>
      )}
      <div>
        <label htmlFor="login" className="label">아이디 또는 이메일</label>
        <input ref={emailRef} id="login" name="login" required autoComplete="username" autoCapitalize="none" spellCheck={false} className="input" {...invalid} />
      </div>
      <div>
        <label htmlFor="password" className="label">비밀번호</label>
        <input id="password" name="password" type="password" required autoComplete="current-password" className="input" {...invalid} />
        <div role="alert">
          <FieldError name="login" error={error ?? undefined} />
        </div>
      </div>
      <button type="submit" disabled={loading} className="btn-primary w-full"> 
        {loading ? "로그인 중…" : "로그인"}
      </button>
    </form>
  );
}
