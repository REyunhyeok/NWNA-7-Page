"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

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
      className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-[#33466B] px-3 text-xs font-medium text-[#E8ECF3] transition-colors duration-200 hover:bg-[#18223A]"
    >
      {copied ? <Check className="h-3.5 w-3.5 text-white" aria-hidden /> : <Copy className="h-3.5 w-3.5" aria-hidden />}
      <span aria-live="polite">{copied ? "복사됨" : label}</span>
    </button>
  );
}
