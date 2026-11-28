import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "가입 신청 완료" };

export default function SignupDonePage() {
  return (
    <>
      <h1 className="font-display text-5xl">신청을 받았어요</h1>
      <p className="mt-4 leading-relaxed text-secondary">
        운영진이 기본학교 동지인지 확인한 뒤 승인합니다. 승인되면 가입한 이메일로 알려 드리고, 그때부터 로그인할 수 있습니다.
      </p>
      <div className="mt-8 flex gap-3">
        <Link href="/" className="btn-primary">첫 화면으로</Link>
        <Link href="/login" className="btn-ghost">로그인 화면</Link>
      </div>
    </>
  );
}
