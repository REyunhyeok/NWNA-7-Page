"use client";

import { useState } from "react";

export default function CopyButton({ text, label = "복사" }: { text: string; label?: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
      }}
      className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-[#3C3C3C] px-3 text-xs font-medium text-[#F2F2EF] transition-colors duration-200 hover:bg-[#1E1E1E]"
    >
      <span aria-live="polite">{copied ? "복사됨" : label}</span>
    </button>
  );
}
