"use client";

import { useRef } from "react";
import { useFormState } from "react-dom";
import SubmitButton from "@/components/SubmitButton";
import FieldError from "@/components/ui/FieldError";
import { errorProps, useFocusFirstError } from "@/lib/useFocusFirstError";
import { signupAction, type SignupState } from "./actions";

const fields = [
  { name: "name", label: "이름", type: "text", autoComplete: "name", placeholder: "홍길동", hint: "" },
  { name: "email", label: "이메일", type: "email", autoComplete: "email", placeholder: "you@example.com", hint: "" },
  { name: "password", label: "비밀번호", type: "password", autoComplete: "new-password", placeholder: "", hint: "영문과 숫자를 섞어 8자 이상" },
  { name: "passwordConfirm", label: "비밀번호 확인", type: "password", autoComplete: "new-password", placeholder: "", hint: "" },
] as const;

export default function SignupForm() {
  const ref = useRef<HTMLFormElement>(null);
  const [state, action] = useFormState<SignupState, FormData>(signupAction, {});
  const e = state.errors ?? {};
  useFocusFirstError(ref, state);
  const count = Object.keys(e).length;

  return (
    <form ref={ref} action={action} className="space-y-5" noValidate>
      {count > 1 && (
        <p role="alert" className="rounded-md border border-danger/40 bg-danger-soft px-4 py-3 text-sm font-medium text-danger">
          입력 내용 {count}곳을 확인해 주세요.
        </p>
      )}
      <div>
        <label htmlFor="inviteCode" className="label">7기 인증 코드</label>
        <input id="inviteCode" name="inviteCode" required autoComplete="off" className="input uppercase tracking-wide" placeholder="운영진에게 받은 코드" {...errorProps("inviteCode", e.inviteCode)} />
        <FieldError name="inviteCode" error={e.inviteCode} />
      </div>
      {fields.map((f) => (
        <div key={f.name}>
          <label htmlFor={f.name} className="label">
            {f.label} {f.hint && <span className="hint">· {f.hint}</span>}
          </label>
          <input
            id={f.name}
            name={f.name}
            type={f.type}
            autoComplete={f.autoComplete}
            placeholder={f.placeholder}
            required
            className="input"
            {...errorProps(f.name, e[f.name])}
          />
          <FieldError name={f.name} error={e[f.name]} />
        </div>
      ))}
      {e.form && <p role="alert" className="field-error">{e.form}</p>}
      {count === 1 && <p role="alert" className="sr-only">{Object.values(e)[0]}</p>}
      <SubmitButton className="btn-primary w-full" pendingText="가입 처리 중…">
        가입하기
      </SubmitButton>
    </form>
  );
}
