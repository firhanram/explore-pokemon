import { ChevronDown } from "lucide-react";
import { type SelectHTMLAttributes, useId } from "react";

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  options: { value: string; label: string }[];
  /** Shown while nothing is picked; it can't be picked back. */
  placeholder?: string;
  /** A message marks the select invalid and is announced with it. */
  error?: string;
}

/** A native select, so it posts and works without JavaScript. */
export function Select({
  options,
  placeholder,
  error,
  className = "",
  "aria-describedby": ariaDescribedBy,
  ...props
}: SelectProps) {
  const errorId = useId();
  const describedBy =
    [ariaDescribedBy, error ? errorId : undefined].filter(Boolean).join(" ") ||
    undefined;

  return (
    <div className="flex flex-col gap-2">
      <div className="relative flex">
        <select
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          data-invalid={error ? true : undefined}
          className={`h-10 w-full cursor-pointer appearance-none rounded-md border border-border bg-bg pr-9 pl-3 text-sm text-text-primary outline-none transition-colors focus:border-text-primary disabled:cursor-not-allowed disabled:opacity-60 data-invalid:border-danger has-[option[value='']:checked]:text-text-tertiary ${className}`}
          {...props}
        >
          {placeholder !== undefined && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown
          aria-hidden
          className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-text-tertiary"
        />
      </div>
      {error && (
        <p id={errorId} className="text-danger text-xs">
          {error}
        </p>
      )}
    </div>
  );
}
