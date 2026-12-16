"use client";

import {
  type InputHTMLAttributes,
  type MouseEvent,
  type ReactNode,
  type Ref,
  useId,
  useImperativeHandle,
  useRef,
} from "react";

export type InputVariant = "filled" | "outline";

const variantClassName: Record<InputVariant, string> = {
  filled: "border-transparent bg-surface",
  outline: "border-border bg-bg",
};

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  ref?: Ref<HTMLInputElement>;
  variant?: InputVariant;
  startIcon?: ReactNode;
  /** Trailing content, e.g. a clear button or an icon. */
  endSlot?: ReactNode;
  /** A message marks the input invalid and is announced with it; `true` marks it invalid without one. */
  error?: ReactNode;
  wrapperClassName?: string;
}

export function Input({
  ref,
  variant = "outline",
  startIcon,
  endSlot,
  error,
  wrapperClassName = "",
  className = "",
  disabled,
  "aria-describedby": ariaDescribedBy,
  "aria-invalid": ariaInvalid,
  ...props
}: InputProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  useImperativeHandle(ref, () => inputRef.current as HTMLInputElement);

  const errorId = useId();
  const hasErrorMessage =
    typeof error !== "boolean" && error != null && error !== "";
  const invalid =
    Boolean(error) || ariaInvalid === true || ariaInvalid === "true";
  const describedBy =
    [ariaDescribedBy, hasErrorMessage ? errorId : undefined]
      .filter(Boolean)
      .join(" ") || undefined;

  const focusInput = (event: MouseEvent<HTMLDivElement>) => {
    const input = inputRef.current;
    if (
      !input ||
      disabled ||
      event.target === input ||
      (event.target as Element).closest("button, a, input, select, textarea")
    ) {
      return;
    }
    // Keeps the caret in the input instead of letting the wrapper take and drop focus.
    event.preventDefault();
    if (document.activeElement !== input) {
      input.focus();
    }
  };

  return (
    <div className={`flex flex-col gap-2 ${wrapperClassName}`}>
      {/* biome-ignore lint/a11y/noStaticElementInteractions: mouse-only shortcut; keyboard users reach the input directly */}
      <div
        data-invalid={invalid || undefined}
        data-disabled={disabled || undefined}
        onMouseDown={focusInput}
        className={`flex h-10 w-full cursor-text items-center gap-2 rounded-md border px-3 text-sm transition-colors focus-within:border-text-primary data-disabled:cursor-not-allowed data-disabled:opacity-60 data-invalid:border-danger [&_svg]:size-4 [&_svg]:shrink-0 ${variantClassName[variant]}`}
      >
        {startIcon && (
          <span aria-hidden className="flex text-text-tertiary">
            {startIcon}
          </span>
        )}
        <input
          ref={inputRef}
          disabled={disabled}
          aria-invalid={invalid || undefined}
          aria-describedby={describedBy}
          data-invalid={invalid || undefined}
          className={`h-full min-w-0 flex-1 bg-transparent text-text-primary outline-none placeholder:text-text-tertiary disabled:cursor-not-allowed ${className}`}
          {...props}
        />
        {endSlot}
      </div>
      {hasErrorMessage && (
        <p id={errorId} className="text-danger text-xs">
          {error}
        </p>
      )}
    </div>
  );
}
