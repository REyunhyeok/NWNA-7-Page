import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-page flex flex-col items-center py-28 text-center">
      <p className="mt-6 text-sm font-semibold text-tertiary">404</p>
      <h1 className="mt-2 font-display text-3xl">페이지를 찾을 수 없어요</h1>
      <p className="mt-2 text-secondary">주소가 바뀌었거나 삭제된 페이지일 수 있어요.</p>
      <Link href="/" className="btn-ghost mt-8">  홈으로
      </Link>
    </div>
  );
}
