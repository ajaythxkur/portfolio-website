import { ArrowDown, ArrowUpRight } from "lucide-react";

import { Marquee } from "@/components/hero/marquee";
import { Portrait } from "@/components/hero/portrait";
import { SectionLink } from "@/components/section-link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { hero } from "@/content/hero";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

const tagPositions = [
  "-top-5 right-[calc(100%-2.5rem)]",
  "-top-5 left-[calc(100%-2.5rem)]",
  "-bottom-5 right-[calc(100%-2.5rem)]",
  "-bottom-5 left-[calc(100%-2.5rem)]",
];

export function Hero() {
  // The name splits in two so the portrait can stand in the middle of it.
  const middle = Math.ceil(site.name.length / 2);
  const github = site.socials.find((social) => social.label === "GitHub");

  return (
    // The larger scroll margin makes "Home" reach the very top of the page.
    <section id="home" className="scroll-mt-40">
      <div className="mx-auto flex max-w-7xl flex-col items-center px-4 pt-10 pb-14 text-center sm:px-6 md:pt-14 md:[--name-size:min(26vw,48svh,26rem)] lg:px-8">
        {/* Phones show only the portrait: the header right above has the name. */}
        <div className="flex items-center justify-center">
          <h1 className="contents font-heading md:text-(length:--name-size) leading-[0.92] font-bold tracking-heading uppercase">
            <span className="sr-only">{site.name}</span>
            <span aria-hidden className="hidden animate-from-left md:order-1 md:block">
              {site.name.slice(0, middle)}
            </span>
            <span aria-hidden className="hidden animate-from-right md:order-3 md:block">
              {site.name.slice(middle)}
            </span>
          </h1>

          <div className="relative z-10 size-[min(72vw,20rem)] md:order-2 md:mx-1 md:size-[calc(var(--name-size)*0.9)]">
            <Portrait />
            {hero.tags.map((tag, index) => (
              <Badge
                key={tag}
                variant="outline"
                className={cn(
                  "absolute hidden md:inline-flex",
                  tagPositions[index],
                )}
              >
                {tag}
              </Badge>
            ))}
          </div>
        </div>

        <ul className="mt-10 flex flex-wrap justify-center gap-2 md:hidden">
          {hero.tags.map((tag) => (
            <li key={tag}>
              <Badge variant="outline">{tag}</Badge>
            </li>
          ))}
        </ul>

        <p className="mt-8 text-lg leading-snug font-bold text-balance uppercase sm:text-xl md:mt-12">
          {hero.role}
        </p>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-pretty text-muted-foreground sm:text-base">
          {hero.intro}
        </p>

        <div className="mt-8 flex w-full max-w-sm flex-col justify-center gap-4 sm:w-auto sm:max-w-none sm:flex-row">
          <Button asChild variant="accent">
            <SectionLink sectionId="projects">
              See projects <ArrowDown />
            </SectionLink>
          </Button>
          {github ? (
            <Button asChild variant="outline">
              <a href={github.href} target="_blank" rel="noopener noreferrer">
                View GitHub <ArrowUpRight />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </Button>
          ) : null}
        </div>
      </div>
      <Marquee items={hero.marquee} />
    </section>
  );
}
