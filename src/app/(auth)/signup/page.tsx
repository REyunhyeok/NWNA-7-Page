import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import SignupForm from "./SignupForm";

export const metadata: Metadata = {
  title: "가입하기",
  description: "운영진에게 받은 7기 인증 코드로 기본학교 7기 커뮤니티에 합류하세요.",
};

export default async function SignupPage() {
  if (await getSession()) redirect("/");

  return (
    <>
      <h1 className="font-serif text-3xl font-medium tracking-tight">회원가입</h1>
      <p className="mt-2 text-secondary">운영진에게 받은 7기 인증 코드가 필요해요.</p>
      <div className="mt-8">
        <SignupForm />
      </div>
      <p className="mt-8 text-sm text-secondary">
        이미 계정이 있나요?{" "}
        <Link href="/login" className="link">로그인</Link>
      </p>
    </>
  );
}
