export default function EmptyState({ title, description, action }: { title: string; description?: string; action?: React.ReactNode }) {
  return (
    <div className="flex flex-col items-start rounded-2xl bg-muted px-8 py-14">
      <p className="text-2xl font-bold tracking-tight">{title}</p>
      {description && <p className="mt-2 max-w-md text-secondary">{description}</p>}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
