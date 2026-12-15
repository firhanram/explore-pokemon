import { CloudOff, RotateCw } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "./button";

interface ErrorStateProps {
  title: string;
  description?: string;
  /** Defaults to a cloud-off icon. */
  icon?: ReactNode;
  /** Renders a "Try again" button. Ignored when `action` is set. */
  onRetry?: () => void;
  retryLabel?: string;
  /** Replaces the retry button, e.g. a link back to the list. */
  action?: ReactNode;
  className?: string;
}

export function ErrorState({
  title,
  description,
  icon = <CloudOff />,
  onRetry,
  retryLabel = "Try again",
  action,
  className = "",
}: ErrorStateProps) {
  return (
    <div
      role="alert"
      className={`flex flex-col items-center gap-5 px-6 py-16 text-center ${className}`}
    >
      <div
        aria-hidden
        className="flex size-12 items-center justify-center rounded-full bg-surface text-text-secondary [&>svg]:size-[22px]"
      >
        {icon}
      </div>
      <div className="flex max-w-90 flex-col items-center gap-1.5">
        <h2 className="font-semibold text-lg text-text-primary">{title}</h2>
        {description && (
          <p className="text-sm text-text-secondary leading-normal">
            {description}
          </p>
        )}
      </div>
      {action ??
        (onRetry && (
          <Button
            variant="secondary"
            icon={<RotateCw aria-hidden />}
            onClick={onRetry}
          >
            {retryLabel}
          </Button>
        ))}
    </div>
  );
}
