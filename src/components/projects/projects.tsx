import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

import { Section, SectionHeading } from "@/components/section";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  type FeaturedProject,
  featuredProjects,
  otherProjects,
} from "@/content/projects";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

export function Projects() {
  return (
    <Section id="projects">
      <SectionHeading
        title="Projects"
        action={
          <ExternalButton
            href={`https://github.com/${site.githubUsername}?tab=repositories`}
          >
            All repositories
          </ExternalButton>
        }
      />

      <ul className="grid gap-8 lg:grid-cols-2">
        {featuredProjects.map((project) => (
          <li key={project.name} className="flex min-w-0 scroll-rise">
            <FeaturedCard {...project} />
          </li>
        ))}
      </ul>

      <ul className="mt-12 grid gap-8 lg:grid-cols-2">
        {otherProjects.map((project) => (
          <li
            key={project.name}
            className="flex scroll-rise flex-col items-start border-2 border-border p-6"
          >
            <h3 className="font-heading text-2xl leading-tight tracking-heading uppercase">
              {project.name}
            </h3>
            <p className="mt-2 mb-5 text-white/85">{project.description}</p>
            <Tech items={project.tech} />
            <ProjectLinks {...project} />
          </li>
        ))}
      </ul>
    </Section>
  );
}

function FeaturedCard({
  name,
  description,
  tech,
  code,
  link,
  colour,
  inProgress,
  preview,
}: FeaturedProject) {
  return (
    <Card shadow={colour} className="w-full gap-0 py-0">
      <div
        className={cn(
          "relative aspect-video overflow-hidden border-b-4 border-black bg-[#0c0c0c]",
          // Terminal text wraps onto more lines on phones, so it needs more height.
          "terminal" in preview && "max-sm:aspect-4/3",
        )}
      >
        {"image" in preview ? (
          <Image
            src={preview.image}
            alt={preview.alt}
            fill
            placeholder="blur"
            sizes="(min-width: 1024px) 38rem, 100vw"
            className="object-cover object-top-left"
          />
        ) : (
          <TerminalText lines={preview.terminal} />
        )}
      </div>
      <CardContent className="flex flex-1 flex-col items-start py-6">
        <div className="flex flex-wrap items-center gap-3">
          <h3 className="font-heading text-3xl leading-tight tracking-heading uppercase">
            {name}
          </h3>
          {inProgress ? <Badge>In progress</Badge> : null}
        </div>
        <p className="mt-2 mb-5 text-pretty text-white/85">{description}</p>
        <Tech items={tech} />
        <ProjectLinks name={name} code={code} link={link} />
      </CardContent>
    </Card>
  );
}

const lineStyles = {
  comment: "text-white/60",
  command: "text-white before:text-poster-yellow before:content-['$_']",
  text: "text-poster-blue",
  error: "text-poster-red",
};

function TerminalText({
  lines,
}: {
  lines: Extract<FeaturedProject["preview"], { terminal: unknown }>["terminal"];
}) {
  return (
    <div className="flex h-full flex-col justify-center gap-2 p-4 font-mono text-xs leading-normal sm:gap-4 sm:p-8 sm:text-base">
      {lines.map((line) => (
        <p
          key={line.text}
          className={cn("wrap-anywhere whitespace-pre-wrap", lineStyles[line.type])}
        >
          {line.text}
        </p>
      ))}
    </div>
  );
}

function Tech({ items }: { items: string[] }) {
  return (
    <ul className="mb-6 flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item}>
          <Badge variant="outline">{item}</Badge>
        </li>
      ))}
    </ul>
  );
}

function ProjectLinks({
  name,
  code,
  link,
}: Pick<FeaturedProject, "name" | "code" | "link">) {
  return (
    <div className="mt-auto flex flex-wrap gap-3">
      <ExternalButton href={code} about={name}>
        View code
      </ExternalButton>
      {link ? (
        <ExternalButton href={link.href} about={name}>
          {link.label}
        </ExternalButton>
      ) : null}
    </div>
  );
}

function ExternalButton({
  href,
  about,
  children,
}: {
  href: string;
  /** Tells screen reader users which project a repeated label belongs to. */
  about?: string;
  children: React.ReactNode;
}) {
  return (
    <Button asChild variant="outline">
      <a href={href} target="_blank" rel="noopener noreferrer">
        {children}
        {about ? <span className="sr-only">: {about}</span> : null}
        <ArrowUpRight />
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    </Button>
  );
}
