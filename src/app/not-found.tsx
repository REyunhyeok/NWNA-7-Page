import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="container-page flex flex-col items-center py-28 text-center">
      <span className="grid h-14 w-14 place-items-center rounded-lg bg-muted text-secondary">
        <Compass className="h-7 w-7" aria-hidden />
      </span>
      <p className="mt-6 text-sm font-semibold text-tertiary">404</p>
      <h1 className="mt-2 font-serif text-3xl font-medium tracking-tight">페이지를 찾을 수 없어요</h1>
      <p className="mt-2 text-secondary">주소가 바뀌었거나 삭제된 페이지일 수 있어요.</p>
      <Link href="/" className="btn-ghost mt-8">
        <ArrowLeft className="h-4 w-4" aria-hidden /> 홈으로
      </Link>
    </div>
  );
}
