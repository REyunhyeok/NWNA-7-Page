"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Loader2, Trash2 } from "lucide-react";

export default function DeleteFileButton({ id, name }: { id: string; name: string }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  return (
    <button
      type="button"
      disabled={busy}
      aria-label={`${name} 삭제`}
      className="btn-icon hover:bg-danger-soft hover:text-danger disabled:opacity-50"
      onClick={async () => {
        if (!confirm(`'${name}' 파일을 삭제할까요? 되돌릴 수 없습니다.`)) return;
        setBusy(true);
        const res = await fetch(`/api/files/${id}`, { method: "DELETE" });
        setBusy(false);
        if (!res.ok) alert((await res.json().catch(() => ({}))).error ?? "삭제 실패");
        router.refresh();
      }}
    >
      {busy ? <Loader2 className="h-5 w-5 animate-spin" aria-hidden /> : <Trash2 className="h-5 w-5" aria-hidden />}
    </button>
  );
}
