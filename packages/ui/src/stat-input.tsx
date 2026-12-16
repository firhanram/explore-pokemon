import { useId } from "react";

interface StatInputProps {
  id: string;
  name: string;
  label: string;
  value: number | null;
  min: number;
  /** The value that fills the whole bar; larger values are clamped. */
  max: number;
  onChange: (value: number | null) => void;
  onBlur: () => void;
  error?: string;
}

/** A number input with a bar that follows it. A cleared input is `null`. */
export function StatInput({
  id,
  name,
  label,
  value,
  min,
  max,
  onChange,
  onBlur,
  error,
}: StatInputProps) {
  const errorId = useId();
  const percent =
    value === null || Number.isNaN(value)
      ? 0
      : Math.min(100, Math.max(0, (value / max) * 100));

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center gap-4 text-sm">
        <label htmlFor={id} className="w-18 shrink-0 text-text-secondary">
          {label}
        </label>
        <input
          id={id}
          name={name}
          type="number"
          inputMode="numeric"
          min={min}
          max={max}
          step={1}
          value={value ?? ""}
          onChange={(event) => {
            const next = event.target.valueAsNumber;
            onChange(Number.isNaN(next) ? null : next);
          }}
          onBlur={onBlur}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          data-invalid={error ? true : undefined}
          className={`h-9 w-16 shrink-0 appearance-none rounded-sm border border-border bg-bg px-2.5 text-right font-medium font-mono outline-none transition-colors [-moz-appearance:textfield] focus:border-text-primary data-invalid:border-danger [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none ${value === 0 ? "text-text-tertiary" : "text-text-primary"}`}
        />
        <div
          aria-hidden
          className="h-1.5 flex-1 overflow-hidden rounded-full bg-surface-strong"
        >
          <div
            className="h-full rounded-full bg-text-primary transition-[width]"
            style={{ width: `${percent}%` }}
          />
        </div>
      </div>
      {error && (
        <p id={errorId} className="pl-22 text-danger text-xs">
          {error}
        </p>
      )}
    </div>
  );
}
