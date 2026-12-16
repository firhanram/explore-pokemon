import { type TextareaHTMLAttributes, useId } from "react";

export interface TextareaProps
  extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  /** A message marks the textarea invalid and is announced with it. */
  error?: string;
}

export function Textarea({
  error,
  className = "",
  "aria-describedby": ariaDescribedBy,
  ...props
}: TextareaProps) {
  const errorId = useId();
  const describedBy =
    [ariaDescribedBy, error ? errorId : undefined].filter(Boolean).join(" ") ||
    undefined;

  return (
    <div className="flex flex-col gap-2">
      <textarea
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        data-invalid={error ? true : undefined}
        className={`h-24 w-full resize-y rounded-md border border-border bg-bg p-3 text-sm text-text-primary leading-normal outline-none transition-colors placeholder:text-text-tertiary focus:border-text-primary disabled:cursor-not-allowed disabled:opacity-60 data-invalid:border-danger ${className}`}
        {...props}
      />
      {error && (
        <p id={errorId} className="text-danger text-xs">
          {error}
        </p>
      )}
    </div>
  );
}
