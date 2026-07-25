"use client";

import { ErrorCard } from "@/components/ui/ErrorCard";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-[60vh] items-center justify-center p-8">
      <ErrorCard
        title="Something went wrong"
        message={error.message ?? "An unexpected error occurred."}
        onRetry={reset}
      />
    </div>
  );
}
