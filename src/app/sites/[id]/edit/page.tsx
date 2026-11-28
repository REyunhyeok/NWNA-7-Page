import { notFound, redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";
import PageHeader from "@/components/ui/PageHeader";
import BackLink from "@/components/detail/BackLink";
import { Pencil } from "lucide-react";
import SiteForm from "@/components/sites/SiteForm";
import { updateSite } from "../../actions";

export default async function EditSitePage({ params }: { params: { id: string } }) {
  const user = await requireUser();
  const site = await prisma.site.findUnique({ where: { id: params.id } });
  if (!site) notFound();
  if (site.authorId !== user.id && user.role !== "ADMIN") redirect(`/sites/${site.id}`);

  return (
    <div className="container-page max-w-3xl py-8">
      <BackLink href={`/sites/${site.id}`} label="소개로 돌아가기" />
      <div className="mt-4">
        <PageHeader icon={Pencil} eyebrow="sites / edit" title="홈페이지 소개 수정" />
        <div className="mt-8">
          <SiteForm action={updateSite.bind(null, site.id)} initial={site} submitLabel="수정 완료" />
        </div>
      </div>
    </div>
  );
}
