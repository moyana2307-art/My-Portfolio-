import { cn } from "@/lib/cn";

const heading =
  "text-2xl font-bold leading-tight tracking-tighter sm:text-3xl md:text-4xl lg:leading-[1.1]";

/** Shared heading + tagline used at the top of every section page. */
export default function PageTitle({
  title,
  tagline,
  className,
}: {
  title: string;
  tagline?: string;
  className?: string;
}) {
  return (
    <section className={cn("mb-10", className)}>
      <div className="flex flex-col items-start gap-1 py-0">
        <h1 className={heading}>{title}</h1>
        {tagline ? (
          <h1 className={cn(heading, "mt-2 text-muted-foreground")}>
            {tagline}
          </h1>
        ) : null}
      </div>
    </section>
  );
}
