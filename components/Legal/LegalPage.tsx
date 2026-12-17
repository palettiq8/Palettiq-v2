import type { ReactNode } from "react";
import Link from "next/link";

import { cn } from "cn";
import { SITE_URL } from "@/lib/seo";

const SITE_HOST = new URL(SITE_URL).host;

const LEGAL_LINKS = [
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Cookie Policy", href: "/cookie-policy" },
] as const;

const EFFECTIVE_DATE = "December 17, 2026";

interface LegalPageProps {
  title: string;
  description: string;
  current: string;
  children: ReactNode;
}

export function LegalPage({
  title,
  description,
  current,
  children,
}: LegalPageProps) {
  return (
    <div className="mx-auto w-full max-w-2xl space-y-8 px-4 py-8 sm:px-6 sm:py-10">
      <header className="space-y-3">
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          {title}
        </h1>

        <p className="text-sm leading-relaxed text-muted-foreground">
          {description}
        </p>

        <p className="text-xs text-muted-foreground">
          Last updated: {EFFECTIVE_DATE}
        </p>
      </header>

      <nav aria-label="Legal policies" className="flex flex-wrap gap-2">
        {LEGAL_LINKS.map((link) => {
          const isActive = link.href === current;

          return (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "rounded-full border px-3 py-1 text-xs font-medium transition-colors",
                isActive
                  ? "border-border bg-muted text-foreground"
                  : "border-border text-muted-foreground hover:border-transparent hover:bg-muted hover:text-foreground",
              )}
            >
              {link.label}
            </Link>
          );
        })}
      </nav>

      <div className="space-y-8">{children}</div>

      <section className="space-y-3 rounded-xl border bg-card p-5 sm:p-6">
        <h2 className="text-base font-semibold tracking-tight">Contact us</h2>

        <p className="text-sm leading-relaxed text-muted-foreground">
          If you have questions about this policy or any legal matter related to
          Palettiq, contact us at:
        </p>

        <ul className="space-y-1 text-sm">
          <li>
            <span className="text-muted-foreground">Email: </span>
            <a
              href="mailto:hello@palettiq.net"
              className="font-medium text-foreground underline underline-offset-4 hover:text-primary"
            >
              hello@palettiq.net
            </a>
          </li>
          <li>
            <span className="text-muted-foreground">Website: </span>
            <a
              href={SITE_URL}
              className="font-medium text-foreground underline underline-offset-4 hover:text-primary"
            >
              {SITE_HOST}
            </a>
          </li>
        </ul>
      </section>
    </div>
  );
}

interface LegalSectionProps {
  title: string;
  children: ReactNode;
}

export function LegalSection({ title, children }: LegalSectionProps) {
  return (
    <section className="space-y-3">
      <h2 className="text-base font-semibold tracking-tight">{title}</h2>

      <div className="space-y-3 text-sm leading-7 text-muted-foreground">
        {children}
      </div>
    </section>
  );
}

export function LegalList({ children }: { children: ReactNode }) {
  return (
    <ul className="list-disc space-y-1.5 pl-5 text-sm leading-7 text-muted-foreground">
      {children}
    </ul>
  );
}
