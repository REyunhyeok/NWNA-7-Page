"use client";

import { useEffect } from "react";

/**
 * taste-skill 의 moment 로더(public/assets/moments, MIT)를 Next.js 페이지에 연결한다.
 * 키트 파일은 수정하지 않고, 이 페이지 main 안의 [data-moment] 요소만 mount / unmount 한다.
 * (섹션이 main 의 직계 자식이어야 레이아웃 검사기가 읽으므로 감싸는 요소 없이 렌더한다)
 */
type Loader = { mount: (el: Element) => Promise<unknown>; unmountAll: (root: Element | Document) => void };

export default function Moments() {
  useEffect(() => {
    let loader: Loader | null = null;
    let cancelled = false;
    (window as unknown as { __momentsManual?: boolean }).__momentsManual = true;
    document.documentElement.classList.add("mo-js");
    const safe = setTimeout(() => document.documentElement.classList.add("mo-safe"), 2500);
    const src = "/assets/moments/moments.js";
    import(/* webpackIgnore: true */ src).then((m: Loader) => {
      if (cancelled) return;
      loader = m;
      document.querySelectorAll("main [data-moment]").forEach((el) => m.mount(el));
    });
    return () => {
      cancelled = true;
      clearTimeout(safe);
      const main = document.querySelector("main");
      if (main) loader?.unmountAll(main);
    };
  }, []);

  return null;
}
