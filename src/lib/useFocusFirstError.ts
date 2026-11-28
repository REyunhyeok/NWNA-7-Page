"use client";

import { useEffect, type RefObject } from "react";

/** 서버 검증 결과가 바뀌면 폼 안의 첫 번째 오류 입력칸으로 포커스를 옮긴다 */
export function useFocusFirstError(formRef: RefObject<HTMLFormElement>, state: unknown) {
  useEffect(() => {
    const el = formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]');
    if (el) {
      el.focus();
      el.scrollIntoView({ block: "center", behavior: "smooth" });
    }
  }, [formRef, state]);
}

/** 입력칸에 붙일 오류 연결 속성 */
export function errorProps(name: string, error?: string) {
  return error ? { "aria-invalid": true, "aria-describedby": `${name}-error` } : { "aria-invalid": false };
}
