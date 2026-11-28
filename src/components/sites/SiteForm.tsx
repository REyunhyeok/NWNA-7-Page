"use client";

import { useRef } from "react";
import { useFormState } from "react-dom";
import FieldError from "@/components/ui/FieldError";
import { errorProps, useFocusFirstError } from "@/lib/useFocusFirstError";
import type { Site } from "@prisma/client";
import SubmitButton from "@/components/SubmitButton";
import type { SiteFormState } from "@/app/sites/actions";

type Props = {
  action: (prev: SiteFormState, fd: FormData) => Promise<SiteFormState>;
  initial?: Partial<Site>;
  submitLabel: string;
};

export default function SiteForm({ action, initial, submitLabel }: Props) {
  const [state, formAction] = useFormState(action, {});
  const e = state.errors ?? {};
  const ref = useRef<HTMLFormElement>(null);
  useFocusFirstError(ref, state);

  return (
    <form ref={ref} action={formAction} noValidate className="card space-y-6 p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="title" className="label">홈페이지 이름</label>
          <input id="title" {...errorProps("title", e.title)} name="title" defaultValue={initial?.title} required className="input" placeholder="예: 길동이의 개발 블로그" />
          <FieldError name="title" error={e.title} />
        </div>
        <div>
          <label htmlFor="url" className="label">주소</label>
          <input id="url" {...errorProps("url", e.url)} name="url" type="url" defaultValue={initial?.url} required className="input tabular-nums" placeholder="https://..." />
          <FieldError name="url" error={e.url} />
        </div>
      </div>

      <div>
        <label htmlFor="summary" className="label">한 줄 소개</label>
        <input id="summary" {...errorProps("summary", e.summary)} name="summary" defaultValue={initial?.summary} required className="input" placeholder="어떤 홈페이지인지 한 문장으로" />
        <FieldError name="summary" error={e.summary} />
      </div>

      <div>
        <label htmlFor="description" className="label">자세한 소개</label>
        <textarea
          id="description" {...errorProps("description", e.description)}
          name="description"
          defaultValue={initial?.description}
          required
          rows={10}
          className="input leading-relaxed"
          placeholder={"만든 이유, 주요 기능, 어려웠던 점, 동지들에게 받고 싶은 피드백 등을 자유롭게 적어주세요."}
        />
        <FieldError name="description" error={e.description} />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="techStack" className="label">사용 기술 <span className="hint">(쉼표로 구분)</span></label>
          <input id="techStack" {...errorProps("techStack", e.techStack)} name="techStack" defaultValue={initial?.techStack} className="input tabular-nums" placeholder="Next.js, Tailwind, Claude Code" />
        </div>
        <div>
          <label htmlFor="repoUrl" className="label">GitHub 저장소 <span className="hint">(선택)</span></label>
          <input id="repoUrl" {...errorProps("repoUrl", e.repoUrl)} name="repoUrl" type="url" defaultValue={initial?.repoUrl ?? ""} className="input tabular-nums" placeholder="https://github.com/..." />
          <FieldError name="repoUrl" error={e.repoUrl} />
        </div>
      </div>

      <div className="flex justify-end">
        <SubmitButton className="btn-primary" pendingText="저장 중…">{submitLabel}</SubmitButton>
      </div>
    </form>
  );
}
