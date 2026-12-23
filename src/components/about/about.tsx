import { OpenSource } from "@/components/about/open-source";
import { Section, SectionHeading } from "@/components/section";
import { Card, CardContent } from "@/components/ui/card";
import { about, skillGroups } from "@/content/about";
import { cn } from "@/lib/utils";

const blockColours = {
  yellow: "bg-poster-yellow",
  orange: "bg-poster-orange",
  blue: "bg-poster-blue",
  red: "bg-poster-red",
};

export function About() {
  return (
    <Section id="about">
      <SectionHeading title="About" />

      <Card className="sm:[--card-spacing:--spacing(10)]">
        <CardContent className="grid gap-8 lg:grid-cols-2 lg:gap-14">
          <p className="font-heading text-3xl leading-tight tracking-heading text-balance uppercase sm:text-5xl">
            {about.statement}
          </p>
          <ul className="space-y-6">
            {about.strengths.map((strength) => (
              <li key={strength.title}>
                <h3 className="text-lg font-bold">{strength.title}</h3>
                <p className="mt-1 leading-relaxed text-pretty text-white/80">
                  {strength.text}
                </p>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      <SubHeading>Skills</SubHeading>
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {skillGroups.map((group) => (
          <div
            key={group.name}
            className={cn("p-4 text-black sm:p-6", blockColours[group.colour])}
          >
            <h4 className="font-mono text-xs font-bold tracking-wider uppercase">
              {group.name}
            </h4>
            <ul className="mt-4 font-heading text-xl leading-tight tracking-heading uppercase min-[360px]:text-2xl sm:text-3xl">
              {group.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <SubHeading>Open source</SubHeading>
      <p className="-mt-2 mb-6 text-muted-foreground">
        Pull requests I&apos;ve sent to other people&apos;s projects.
      </p>
      <OpenSource />
    </Section>
  );
}

function SubHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="mt-16 mb-6 font-heading text-2xl leading-none tracking-heading uppercase sm:text-3xl">
      {children}
    </h3>
  );
}
