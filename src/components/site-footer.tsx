import { ArrowUp } from "lucide-react";
import { cacheLife } from "next/cache";

import { SectionLink } from "@/components/section-link";
import { site } from "@/content/site";

const linkClass =
  "inline-flex items-center gap-1.5 py-2 font-mono text-xs font-bold uppercase underline-offset-4 transition-colors hover:text-primary hover:underline";

export async function SiteFooter() {
  // Cached so the page stays static while the year still updates by itself.
  "use cache";
  cacheLife("days");
  const year = new Date().getFullYear();

  return (
    <footer className="border-t-4 border-border px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-mono text-xs text-muted-foreground">
          © {year} {site.name}
        </p>
        <ul className="flex flex-wrap gap-x-6">
          {site.socials.map((social) => (
            <li key={social.label}>
              <a
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                {social.label}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
          <li>
            <a href={`mailto:${site.email}`} className={linkClass}>
              Email
            </a>
          </li>
        </ul>
        <SectionLink sectionId="home" className={linkClass}>
          Back to top <ArrowUp className="size-4" aria-hidden />
        </SectionLink>
      </div>
    </footer>
  );
}
