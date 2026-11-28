import type { LucideIcon } from "lucide-react";

/** 페이지 제목 영역. icon/eyebrow 는 하위 호환용으로 받기만 하고 표시하지 않는다 (꾸밈 최소화) */
export default function PageHeader({
  title,
  description,
  action,
}: {
  icon?: LucideIcon;
  eyebrow?: string;
  title: string;
  description?: string;
  action?: React.ReactNode;
}) {
  return (
    <header className="flex flex-col gap-5 border-b border-foreground pb-6 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="font-serif text-3xl font-medium tracking-tight sm:text-4xl">{title}</h1>
        {description && <p className="mt-2 text-secondary sm:text-[17px]">{description}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </header>
  );
}
