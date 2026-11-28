import type { Metadata } from "next";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import Link from "next/link";
import { getSession } from "@/lib/auth";
import LoginForm from "./LoginForm";

export const metadata: Metadata = { title: "로그인" };

export default async function LoginPage() {
  if (await getSession()) redirect("/");

  return (
    <>
      <h1 className="font-serif text-3xl font-medium tracking-tight">로그인</h1>
      <p className="mt-2 text-secondary">가입한 이메일과 비밀번호로 로그인하세요.</p>
      <div className="mt-8">
        <Suspense>
          <LoginForm />
        </Suspense>
      </div>
      <p className="mt-8 text-sm text-secondary">
        아직 계정이 없나요?{" "}
        <Link href="/signup" className="link">
          7기 인증 후 가입하기
        </Link>
      </p>
    </>
  );
}
