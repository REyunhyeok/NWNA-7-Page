"use client";

import { useEffect, useState } from "react";
import { Check, Copy, Heart } from "lucide-react";
import { SKILL_CATEGORIES } from "@/lib/validators";

const PROMPT = [
  "당신은 10년차 시니어 풀스택 개발자입니다.",
  "아래 diff를 리뷰하고 다음 순서로 답해주세요.",
  "1. 버그 가능성 (재현 시나리오 포함)",
  "2. 보안 이슈  3. 구조 개선 제안",
].join("\n");

/**
 * 첫 화면의 앱 창: 실제 AI 스킬 화면(카테고리 목록 + 열린 스킬)을 그대로 그린 HTML.
 * 창 안의 움직임은 하나: '프롬프트 복사'가 눌리고 '복사됨'이 되었다 돌아오기를 두 번 하고 멈춘다.
 */
export default function HeroWindow({ counts }: { counts: Record<string, number> }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timers: number[] = [];
    for (let round = 0; round < 2; round++) {
      const t0 = 1600 + round * 3400;
      timers.push(window.setTimeout(() => setCopied(true), t0));
      timers.push(window.setTimeout(() => setCopied(false), t0 + 2000));
    }
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <div
      data-visual
      data-ui
      role="img"
      aria-label="AI 스킬 화면: 왼쪽에 카테고리 목록, 오른쪽에 열린 '코드 리뷰 요청 프롬프트'와 프롬프트 복사 버튼"
      className="mx-auto w-full max-w-[880px] overflow-hidden rounded-lg border border-border-strong bg-surface text-left shadow-sm"
    >
      <div className="flex h-10 items-center justify-between border-b border-border px-4 text-[13px] text-tertiary">
        <span className="font-medium text-foreground">AI 스킬</span>
        <span>새말새몸짓 기본학교 7기</span>
      </div>
      <div className="grid md:grid-cols-[220px_1fr]">
        <ul className="hidden border-r border-border p-3 md:block">
          {Object.entries(SKILL_CATEGORIES).map(([key, label], i) => (
            <li key={key} className={`flex h-9 items-center justify-between rounded px-3 text-sm ${i === 0 ? "bg-muted font-medium text-foreground" : "text-secondary"}`}>
              {label}
              <span className="tabular-nums text-xs text-tertiary">{counts[key] ?? 0}</span>
            </li>
          ))}
        </ul>
        <div className="p-5">
          <span className="badge-primary">프롬프트</span>
          <p className="mt-3 text-lg font-semibold">코드 리뷰 요청 프롬프트</p>
          <p className="mt-1 text-sm text-secondary">변경된 코드를 시니어 개발자 관점에서 리뷰받는 프롬프트</p>
          <pre className="mt-4 whitespace-pre-wrap rounded-md border border-[#22304D] bg-[#0B1220] p-4 font-sans text-[14px] leading-relaxed text-[#E8ECF3]">{PROMPT}</pre>
          <div className="mt-4 flex items-center gap-4 text-sm text-secondary">
            <span
              className={`inline-flex h-9 items-center gap-1.5 rounded-md border border-border-strong px-3 font-medium text-foreground transition-transform duration-150 ${copied ? "translate-y-px scale-[0.985]" : ""}`}
            >
              {copied ? <Check className="h-4 w-4" aria-hidden /> : <Copy className="h-4 w-4" aria-hidden />}
              {copied ? "복사됨" : "프롬프트 복사"}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Heart className="h-4 w-4" aria-hidden /> 좋아요
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
