"use client";

import Link from "next/link";
import { useEffect } from "react";

// 서버 액션에서 던진 오류(권한 없음 등)나 예기치 못한 오류를 기본 화면 대신 안내한다
export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="container-page max-w-xl py-24">
      <p className="text-sm font-semibold text-danger">문제가 생겼어요</p>
      <h1 className="mt-3 font-serif text-3xl font-medium tracking-tight">요청을 처리하지 못했습니다</h1>
      <p className="mt-4 leading-relaxed text-secondary">
        권한이 없는 작업이었거나 잠시 연결이 불안정했을 수 있어요. 다시 시도해도 같은 문제가 생기면 운영진에게 알려 주세요.
      </p>
      {error.digest && <p className="mt-3 text-xs text-tertiary">오류 코드: {error.digest}</p>}
      <div className="mt-8 flex gap-2">
        <button type="button" onClick={reset} className="btn-primary">
          다시 시도
        </button>
        <Link href="/" className="btn-ghost">
          홈으로
        </Link>
      </div>
    </div>
  );
}
