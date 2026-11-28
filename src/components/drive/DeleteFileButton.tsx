"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function DeleteFileButton({ id, name }: { id: string; name: string }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  return (
    <button
      type="button"
      disabled={busy}
      aria-label={`${name} 삭제`}
      className="btn-danger btn-sm"
      onClick={async () => {
        if (!confirm(`'${name}' 파일을 삭제할까요? 되돌릴 수 없습니다.`)) return;
        setBusy(true);
        const res = await fetch(`/api/files/${id}`, { method: "DELETE" });
        setBusy(false);
        if (!res.ok) alert((await res.json().catch(() => ({}))).error ?? "삭제 실패");
        router.refresh();
      }}
    >
      {busy ? "삭제 중…" : "삭제"}
    </button>
  );
}
