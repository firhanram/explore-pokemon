interface StatRowProps {
  label: string;
  value: number;
  /** The value that fills the whole bar; larger values are clamped. */
  max: number;
}

/** Render inside a `<dl>`. */
export function StatRow({ label, value, max }: StatRowProps) {
  const percent = Math.min(100, Math.max(0, (value / max) * 100));

  return (
    <div className="flex items-center gap-4 text-sm">
      <dt className="w-18 shrink-0 text-text-secondary">{label}</dt>
      <dd
        className={`w-8 shrink-0 text-right font-medium font-mono ${value === 0 ? "text-text-tertiary" : "text-text-primary"}`}
      >
        {value}
      </dd>
      <dd
        aria-hidden
        className="h-1.5 flex-1 overflow-hidden rounded-full bg-surface-strong"
      >
        <div
          className="h-full rounded-full bg-text-primary"
          style={{ width: `${percent}%` }}
        />
      </dd>
    </div>
  );
}

export function StatRowSkeleton() {
  return (
    <div aria-hidden className="flex items-center gap-4">
      <div className="h-2.5 w-14 rounded-sm bg-skeleton" />
      <div className="h-2.5 w-6 rounded-sm bg-skeleton" />
      <div className="h-1.5 flex-1 rounded-full bg-skeleton" />
    </div>
  );
}
