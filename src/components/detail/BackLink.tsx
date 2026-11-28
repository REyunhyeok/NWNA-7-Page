import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function BackLink({ href, label }: { href: string; label: string }) {
  return (
    <Link href={href} className="-ml-2 inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-lg px-2 text-sm text-secondary transition-colors duration-200 hover:bg-muted hover:text-foreground">
      <ArrowLeft className="h-4 w-4" aria-hidden /> {label}
    </Link>
  );
}
