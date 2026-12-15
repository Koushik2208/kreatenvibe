export function StatCard({
  label,
  value,
  note,
}: {
  label: string;
  value: React.ReactNode;
  note?: string;
}) {
  return (
    <div className="rounded-card border border-line bg-white p-5.5">
      <p className="mb-2.5 text-[0.8125rem] text-muted">{label}</p>
      <p className="font-heading text-[1.875rem] font-bold">{value}</p>
      {note && <p className="mt-2 text-xs text-subtle">{note}</p>}
    </div>
  );
}
