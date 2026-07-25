"use client";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html>
      <body className="flex min-h-screen items-center justify-center bg-background p-8">
        <div className="mx-auto flex max-w-md flex-col items-center rounded-card border border-border-subtle bg-surface p-8 text-center">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
            <span className="text-xl font-bold">!</span>
          </div>
          <h1 className="font-display text-2xl text-text-primary">
            Critical Error
          </h1>
          <p className="mt-2 text-sm text-text-secondary">
            A critical error occurred. Please reload the page.
          </p>
          <button
            onClick={reset}
            className="mt-6 rounded-button bg-primary px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-primary-dark"
          >
            Reload
          </button>
        </div>
      </body>
    </html>
  );
}
