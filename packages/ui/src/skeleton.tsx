interface SkeletonProps {
  className?: string;
  /** The design keeps the shimmer sweep for image placeholders only. */
  shimmer?: boolean;
}

export function Skeleton({ className = "", shimmer = false }: SkeletonProps) {
  return (
    <div
      aria-hidden
      className={`${
        shimmer
          ? "animate-shimmer bg-[length:200%_100%] bg-linear-to-r from-skeleton via-skeleton-highlight to-skeleton motion-reduce:animate-none"
          : "rounded-sm bg-skeleton"
      } ${className}`}
    />
  );
}
