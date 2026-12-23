import { Section, SectionHeading } from "@/components/section";
import { awards, education, type Role, roles } from "@/content/experience";
import { formatMonth } from "@/lib/format-date";

export function Experience() {
  return (
    <Section id="experience">
      <SectionHeading title="Experience" />

      <ol className="border-l-4 border-border">
        {roles.map((role) => (
          <RoleItem key={role.company} {...role} />
        ))}
      </ol>

      <div className="mt-16 grid gap-12 md:grid-cols-2">
        <Facts title="Hackathons" items={awards} />
        <Facts title="Education" items={education} />
      </div>
    </Section>
  );
}

function RoleItem({ company, title, start, end, note, points }: Role) {
  return (
    <li className="relative grid gap-4 pb-12 pl-6 last:pb-0 sm:pl-10 lg:grid-cols-2 lg:gap-14">
      <span
        aria-hidden
        className="absolute top-1.5 -left-3 size-5 border-4 border-black bg-poster-orange"
      />
      <div>
        <h3 className="font-heading text-3xl leading-none tracking-heading uppercase sm:text-4xl">
          {company}
        </h3>
        <p className="mt-3 text-lg font-bold">{title}</p>
        <p className="mt-1 font-mono text-sm text-poster-yellow">
          <time dateTime={start}>{formatMonth(start)}</time> to{" "}
          {end ? <time dateTime={end}>{formatMonth(end)}</time> : "Present"}
          {note ? <span className="text-muted-foreground"> ({note})</span> : null}
        </p>
      </div>
      <ul className="list-[square] space-y-2 pl-5 leading-relaxed text-pretty text-white/85 marker:text-poster-orange">
        {points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
    </li>
  );
}

function Facts({
  title,
  items,
}: {
  title: string;
  items: { title: string; detail: string }[];
}) {
  return (
    <div>
      <h3 className="mb-4 font-heading text-2xl leading-none tracking-heading uppercase sm:text-3xl">
        {title}
      </h3>
      <ul className="border-t-2 border-border">
        {items.map((item) => (
          <li key={item.title} className="border-b-2 border-border py-4">
            <p className="font-bold">{item.title}</p>
            <p className="mt-1 text-muted-foreground">{item.detail}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
