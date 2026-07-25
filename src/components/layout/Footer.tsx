import Link from "next/link";
import { site } from "@/data/site";

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <h4 className="mb-3 text-xs font-semibold uppercase tracking-widest text-text-muted">
        {title}
      </h4>
      <ul className="space-y-2">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="text-sm text-text-secondary transition-colors hover:text-primary"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="relative border-t border-border-subtle bg-background pb-8 pt-16">
      {/* Schematic ghost */}
      <div className="pointer-events-none absolute bottom-0 right-0 h-32 w-32 opacity-[0.08]">
        <svg viewBox="0 0 200 200" fill="none" className="h-full w-full">
          <path
            d="M20 100 L100 20 L180 100 L100 180 Z"
            stroke="currentColor"
            strokeWidth={1}
          />
          <circle cx={100} cy={100} r={30} stroke="currentColor" strokeWidth={1} />
          <line x1={100} y1={70} x2={100} y2={130} stroke="currentColor" strokeWidth={0.5} />
          <line x1={70} y1={100} x2={130} y2={100} stroke="currentColor" strokeWidth={0.5} />
        </svg>
      </div>

      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          <FooterColumn title="Product" links={site.footer.product} />
          <FooterColumn title="Solutions" links={site.footer.solutions} />
          <FooterColumn title="Company" links={site.footer.company} />
          <FooterColumn title="Legal" links={site.footer.legal} />
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-border-subtle pt-8 md:flex-row">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="font-display text-lg italic text-primary"
            >
              ClutchD
            </Link>
            <span className="text-xs text-text-muted">
              {site.tagline}
            </span>
          </div>

          <div className="flex items-center gap-4">
            {Object.entries(site.social).map(([name, url]) => (
              <a
                key={name}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-muted transition-colors hover:text-primary"
                aria-label={name}
              >
                <svg width={16} height={16} viewBox="0 0 16 16" fill="none">
                  <circle cx={8} cy={8} r={7} stroke="currentColor" strokeWidth={1} />
                  <text x={8} y={11} textAnchor="middle" fontSize={8} fill="currentColor">
                    {name.charAt(0).toUpperCase()}
                  </text>
                </svg>
              </a>
            ))}
            <span className="text-xs text-text-muted">
              &copy; {new Date().getFullYear()} ClutchD
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
