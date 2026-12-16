import Link from "next/link";
import type { ReactNode } from "react";

interface FilterChipProps {
  href: string;
  active: boolean;
  children: ReactNode;
}

export function FilterChip({ href, active, children }: FilterChipProps) {
  return (
    <Link
      href={href}
      scroll={false}
      aria-current={active ? "page" : undefined}
      className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-medium text-sm transition-colors ${
        active
          ? "border-text-primary bg-text-primary text-text-inverse"
          : "border-border bg-bg text-text-secondary hover:border-text-tertiary hover:text-text-primary"
      }`}
    >
      {children}
    </Link>
  );
}
