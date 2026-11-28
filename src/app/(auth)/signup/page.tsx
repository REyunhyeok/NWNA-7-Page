import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import SignupForm from "./SignupForm";

export const metadata: Metadata = {
  title: "가입 신청",
  description: "이메일 인증 후 가입을 신청하면 운영진이 확인하고 승인합니다.",
};

export default async function SignupPage() {
  if (await getSession()) redirect("/");

  return (
    <>
      <h1 className="font-display text-5xl">가입 신청</h1>
      <p className="mt-3 text-secondary">이메일 인증 후 신청서를 보내면, 운영진이 기본학교 동지인지 확인하고 승인합니다.</p>
      <div className="mt-8">
        <SignupForm />
      </div>
      <p className="mt-8 text-sm text-secondary">
        이미 승인받았나요?{" "}
        <Link href="/login" className="link">로그인</Link>
      </p>
    </>
  );
}
