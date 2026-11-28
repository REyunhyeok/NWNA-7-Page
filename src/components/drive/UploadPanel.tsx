"use client";

import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { upload as blobUpload } from "@vercel/blob/client";
import { DRIVE_FOLDERS } from "@/lib/validators";
import { FileCheck2, Loader2, UploadCloud } from "lucide-react";
import { cn, formatBytes } from "@/lib/utils";

export default function UploadPanel({
  defaultFolder,
  mode,
}: {
  defaultFolder: string;
  mode: "blob" | "local";
}) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [dragging, setDragging] = useState(false);
  const [progress, setProgress] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  function done(formEl: HTMLFormElement) {
    setProgress(null);
    setFile(null);
    if (inputRef.current) inputRef.current.value = "";
    formEl.reset();
    router.refresh();
  }

  // Vercel 배포: 브라우저 → Vercel Blob 직접 업로드 후, 서버에 메타데이터 등록
  async function uploadToBlob(formEl: HTMLFormElement, file: File, form: FormData) {
    try {
      const blob = await blobUpload(`drive/${file.name}`, file, {
        access: "public",
        handleUploadUrl: "/api/files/upload-token",
        multipart: file.size > 10 * 1024 * 1024,
        onUploadProgress: (p) => setProgress(Math.round(p.percentage)),
      });
      const res = await fetch("/api/files", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          url: blob.url,
          name: file.name,
          folder: form.get("folder"),
          description: form.get("description"),
        }),
      });
      if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error ?? "등록 실패");
      done(formEl);
    } catch (err) {
      setProgress(null);
      setError((err as Error).message || "업로드에 실패했습니다.");
    }
  }

  function upload(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!file) return;
    const formEl = e.currentTarget;
    const form = new FormData(formEl);
    setError(null);
    setProgress(0);

    if (mode === "blob") {
      void uploadToBlob(formEl, file, form);
      return;
    }
    form.set("file", file);

    // fetch는 업로드 진행률을 주지 않으므로 XHR 사용
    const xhr = new XMLHttpRequest();
    xhr.open("POST", "/api/files");
    xhr.upload.onprogress = (ev) => ev.lengthComputable && setProgress(Math.round((ev.loaded / ev.total) * 100));
    xhr.onload = () => {
      setProgress(null);
      if (xhr.status >= 200 && xhr.status < 300) {
        done(formEl);
      } else {
        try {
          setError(JSON.parse(xhr.responseText).error);
        } catch {
          setError("업로드에 실패했습니다.");
        }
      }
    };
    xhr.onerror = () => {
      setProgress(null);
      setError("네트워크 오류로 업로드에 실패했습니다.");
    };
    xhr.send(form);
  }

  return (
    <form onSubmit={upload} className="card space-y-3 p-4" aria-label="파일 업로드">
      <div
        role="button"
        tabIndex={0}
        aria-label="업로드할 파일 선택 (끌어다 놓기 가능)"
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          const f = e.dataTransfer.files?.[0];
          if (f) setFile(f);
        }}
        className={cn(
          "flex cursor-pointer flex-col items-center gap-2 rounded-md border-2 border-dashed px-4 py-7 text-center text-sm transition-colors duration-200",
          dragging ? "border-primary bg-primary-soft" : "border-border hover:border-foreground hover:bg-muted/50",
        )}
      >
        <input ref={inputRef} type="file" className="hidden" onChange={(e) => setFile(e.target.files?.[0] ?? null)} />
        <span className={cn("grid h-10 w-10 place-items-center rounded-md", file ? "bg-success-soft text-success" : "bg-muted text-secondary")}>
          {file ? <FileCheck2 className="h-5 w-5" aria-hidden /> : <UploadCloud className="h-5 w-5" aria-hidden />}
        </span>
        {file ? (
          <p className="max-w-full truncate">
            <b>{file.name}</b> <span className="tabular-nums text-xs text-tertiary">({formatBytes(file.size)})</span>
          </p>
        ) : (
          <p className="text-secondary">
            파일을 끌어다 놓거나 <span className="font-medium text-primary">클릭해서 선택</span>하세요
          </p>
        )}
      </div>

      <div className="flex flex-col gap-2 sm:flex-row">
        <label htmlFor="upload-folder" className="sr-only">폴더</label>
        <select id="upload-folder" name="folder" defaultValue={defaultFolder} className="input cursor-pointer sm:w-36">
          {DRIVE_FOLDERS.map((f) => <option key={f}>{f}</option>)}
        </select>
        <label htmlFor="upload-desc" className="sr-only">설명</label>
        <input id="upload-desc" name="description" maxLength={200} className="input" placeholder="간단한 설명 (선택)" />
        <button type="submit" disabled={!file || progress !== null} className="btn-primary shrink-0">
          {progress !== null ? (
            <><Loader2 className="h-4 w-4 animate-spin" aria-hidden /> {progress}%</>
          ) : (
            <><UploadCloud className="h-4 w-4" aria-hidden /> 업로드</>
          )}
        </button>
      </div>

      {progress !== null && (
        <div role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100} className="h-1.5 overflow-hidden rounded-full bg-muted">
          <div className="h-full bg-primary transition-all duration-200" style={{ width: `${progress}%` }} />
        </div>
      )}
      {error && <p role="alert" className="field-error">{error}</p>}
    </form>
  );
}
