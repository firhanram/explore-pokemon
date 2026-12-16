import type { ReactNode } from "react";

interface FormSectionProps {
  title: string;
  description: string;
  children: ReactNode;
}

export function FormSection({
  title,
  description,
  children,
}: FormSectionProps) {
  return (
    <section className="flex flex-col gap-6 border-border border-t py-8 md:flex-row md:gap-12">
      <div className="flex flex-col gap-1.5 md:w-60 md:shrink-0">
        <h2 className="font-semibold text-base text-text-primary">{title}</h2>
        <p className="text-sm text-text-secondary leading-normal">
          {description}
        </p>
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-5">{children}</div>
    </section>
  );
}
