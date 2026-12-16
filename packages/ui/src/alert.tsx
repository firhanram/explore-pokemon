import type { ReactNode } from "react";

interface AlertProps {
  /** Color it with a text class, e.g. `text-danger`. */
  icon: ReactNode;
  title: string;
  children?: ReactNode;
  role?: "alert" | "status";
  className?: string;
}

export function Alert({
  icon,
  title,
  children,
  role,
  className = "",
}: AlertProps) {
  return (
    <div
      role={role}
      className={`flex gap-3 rounded-md border border-border bg-surface px-4 py-3 text-sm [&_svg]:mt-0.5 [&_svg]:size-4 [&_svg]:shrink-0 ${className}`}
    >
      {icon}
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <p className="font-semibold text-text-primary">{title}</p>
        {children && <div className="text-text-secondary">{children}</div>}
      </div>
    </div>
  );
}
