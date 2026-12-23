import { ArrowUpRight } from "lucide-react";

import { CopyEmail } from "@/components/contact/copy-email";
import { Section } from "@/components/section";
import { Button } from "@/components/ui/button";
import { contact } from "@/content/contact";
import { site } from "@/content/site";

export function Contact() {
  return (
    // Black focus outlines and text selection: the defaults are lost on orange.
    <Section
      id="contact"
      className="bg-poster-orange text-black [--ring:#000000] selection:bg-black selection:text-white **:selection:bg-black **:selection:text-white"
    >
      <h2 className="scroll-rise font-heading text-[15vw] leading-[0.95] tracking-heading text-balance uppercase sm:text-8xl lg:text-9xl">
        {contact.heading}
      </h2>
      <p className="mt-6 max-w-2xl text-lg font-medium sm:text-xl">
        {contact.text}
      </p>

      {/* Sized to its container, so the address always fits on one line. */}
      <div className="@container mt-10 sm:mt-14">
        <a
          href={`mailto:${site.email}`}
          className="inline-block font-heading text-[min(7.8cqw,4.5rem)] leading-tight tracking-heading whitespace-nowrap underline decoration-[0.06em] underline-offset-[0.14em] transition-colors hover:text-white"
        >
          {site.email}
        </a>
      </div>

      <div className="mt-8 flex flex-wrap gap-4">
        <CopyEmail email={site.email} />
        {site.socials.map((social) => (
          <Button key={social.label} asChild variant="outline">
            <a href={social.href} target="_blank" rel="noopener noreferrer">
              {social.label} <ArrowUpRight />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </Button>
        ))}
      </div>
    </Section>
  );
}
