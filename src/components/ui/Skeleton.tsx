interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className = "" }: SkeletonProps) {
  return (
    <div
      className={`animate-pulse rounded-md bg-border-subtle ${className}`}
    />
  );
}

export function CardSkeleton() {
  return (
    <div className="rounded-card border border-border-subtle bg-surface p-6">
      <Skeleton className="mb-4 h-40 w-full" />
      <Skeleton className="mb-2 h-4 w-3/4" />
      <Skeleton className="mb-2 h-3 w-1/2" />
      <Skeleton className="h-3 w-2/3" />
    </div>
  );
}

export function SectionSkeleton() {
  return (
    <div className="space-y-6 p-8">
      <Skeleton className="mx-auto h-8 w-1/3" />
      <Skeleton className="mx-auto h-4 w-2/3" />
      <div className="mt-8 grid grid-cols-3 gap-6">
        <CardSkeleton />
        <CardSkeleton />
        <CardSkeleton />
      </div>
    </div>
  );
}
