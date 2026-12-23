import { cn } from "@/lib/utils";

/** A full-width page section with a consistent gutter and maximum width. */
export function Section({
  className,
  children,
  ...props
}: React.ComponentProps<"section">) {
  return (
    <section
      className={cn(
        "scroll-mt-20 border-b-4 border-border px-4 py-16 last:border-b-0 sm:px-6 sm:py-24 lg:px-8",
        className,
      )}
      {...props}
    >
      <div className="mx-auto max-w-7xl">{children}</div>
    </section>
  );
}

export function SectionHeading({
  title,
  description,
  action,
  className,
}: {
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "scroll-rise mb-10 flex flex-col justify-between gap-6 sm:mb-12 sm:flex-row sm:items-end",
        className,
      )}
    >
      <div>
        <h2 className="font-heading text-4xl leading-none tracking-heading text-balance uppercase sm:text-6xl">
          {title}
        </h2>
        {description ? (
          <p className="mt-4 max-w-2xl text-muted-foreground sm:text-lg">
            {description}
          </p>
        ) : null}
      </div>
      {action}
    </div>
  );
}
