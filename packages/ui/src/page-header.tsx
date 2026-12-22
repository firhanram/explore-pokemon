import type { ReactNode } from "react";

interface PageHeaderProps {
  title: string;
  description?: ReactNode;
  actions?: ReactNode;
}

export function PageHeader({ title, description, actions }: PageHeaderProps) {
  return (
    <header className="flex flex-col gap-6 pt-14 pb-8 sm:flex-row sm:items-end sm:justify-between">
      <div className="flex flex-col gap-2">
        <h1 className="font-semibold text-2xl text-text-primary tracking-[-1px]">
          {title}
        </h1>
        {description}
      </div>
      {actions && (
        <div className="flex flex-wrap items-center gap-3 sm:flex-nowrap">
          {actions}
        </div>
      )}
    </header>
  );
}
