import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4">
      <span className="font-display text-8xl italic text-primary">404</span>
      <h1 className="mt-4 text-2xl font-semibold text-text-primary">
        Page not found
      </h1>
      <p className="mt-2 max-w-sm text-center text-text-secondary">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-button bg-primary px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-primary-dark"
      >
        Go Home
      </Link>
    </div>
  );
}
