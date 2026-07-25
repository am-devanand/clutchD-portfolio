"use client";

interface ErrorCardProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
}

export function ErrorCard({
  title = "Something went wrong",
  message = "An unexpected error occurred. Please try again.",
  onRetry,
}: ErrorCardProps) {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center rounded-card border border-border-subtle bg-surface p-8 text-center">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
        <span className="text-xl font-bold">!</span>
      </div>
      <h3 className="font-display text-xl text-text-primary">{title}</h3>
      <p className="mt-2 text-sm text-text-secondary">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="mt-6 rounded-button bg-primary px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-primary-dark"
        >
          Try Again
        </button>
      )}
    </div>
  );
}
