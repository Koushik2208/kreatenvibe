import Link from "next/link";

export function AdminPageHeader({
  title,
  back,
  actions,
}: {
  title: string;
  back?: { href: string; label?: string };
  actions?: React.ReactNode;
}) {
  return (
    <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
      <div className="flex items-center gap-3.5">
        {back && (
          <Link href={back.href} className="text-sm font-medium text-subtle hover:text-ink">
            {back.label ?? "Back"}
          </Link>
        )}
        <h1 className="font-heading text-[1.75rem] font-bold tracking-[-0.02em]">{title}</h1>
      </div>
      {actions && <div className="flex items-center gap-3">{actions}</div>}
    </div>
  );
}
