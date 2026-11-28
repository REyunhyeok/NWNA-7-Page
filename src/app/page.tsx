import { getSession } from "@/lib/auth";
import Landing from "@/components/home/Landing";
import MemberHome from "@/components/home/MemberHome";

export const dynamic = "force-dynamic";

// 비회원: 커뮤니티 랜딩 / 회원: 최근 활동 대시보드 (design-system/MASTER.md §7)
export default async function HomePage() {
  const session = await getSession();
  return session ? <MemberHome user={session.user} /> : <Landing />;
}
