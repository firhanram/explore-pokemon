import { useId } from "react";

type StatFieldProps = {
  id: string;
  name: string;
  label: string;
  value: number | null;
  max: number;
  percent: number;
  onChange: (value: number | null) => void;
  onBlur: () => void;
  error?: string;
};

export function StatField({
  id,
  name,
  label,
  value,
  max,
  percent,
  onChange,
  onBlur,
  error,
}: StatFieldProps) {
  const errorId = useId();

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
          min={1}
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
          className="h-9 w-16 shrink-0 appearance-none rounded-sm border border-border bg-bg px-2.5 text-right font-medium font-mono text-text-primary outline-none transition-colors [-moz-appearance:textfield] focus:border-text-primary data-invalid:border-danger [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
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
