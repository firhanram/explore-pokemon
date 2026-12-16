import type { ReactNode } from "react";

interface FormFieldProps {
  /** The control's id; a hint gets `${id}-hint`, for the control's `aria-describedby`. */
  id: string;
  label: string;
  hint?: string;
  children: ReactNode;
  className?: string;
}

export const getHintId = (id: string) => `${id}-hint`;

export function FormField({
  id,
  label,
  hint,
  children,
  className = "",
}: FormFieldProps) {
  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <label htmlFor={id} className="font-medium text-sm text-text-primary">
        {label}
      </label>
      {children}
      {hint && (
        <p id={getHintId(id)} className="text-text-tertiary text-xs">
          {hint}
        </p>
      )}
    </div>
  );
}
