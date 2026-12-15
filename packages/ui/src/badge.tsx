import type { ReactNode } from "react";

export type BadgeSize = "sm" | "md";

const sizeClassName: Record<BadgeSize, string> = {
  sm: "px-2 py-0.5",
  md: "px-2.5 py-1",
};

interface BadgeProps {
  children: ReactNode;
  /** `md` for types and flavors, `sm` for inline tags such as "Hidden". */
  size?: BadgeSize;
}

export function Badge({ children, size = "md" }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full bg-surface font-medium text-text-secondary text-xs ${sizeClassName[size]}`}
    >
      {children}
    </span>
  );
}
