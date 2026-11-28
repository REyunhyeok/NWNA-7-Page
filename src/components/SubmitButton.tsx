"use client";

import { useFormStatus } from "react-dom";

export default function SubmitButton({
  children,
  pendingText = "처리 중…",
  className = "btn-primary",
  ariaLabel,
}: {
  children: React.ReactNode;
  pendingText?: string;
  className?: string;
  ariaLabel?: string;
}) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className={className} aria-label={ariaLabel} aria-busy={pending}>
      {pending ? (
        <> {pendingText}
        </>
      ) : (
        children
      )}
    </button>
  );
}
