import type { Metadata } from "next";
import PageTitle from "@/components/PageTitle";
import PageNav from "@/components/PageNav";
import { experience, type ExperienceKind } from "@/data/experience";
import { cn } from "@/lib/cn";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Pride Panashe Moyana's experience in product design, software development, teaching and operations.",
};

const kindLabel: Record<ExperienceKind, string> = {
  work: "Work",
  training: "Training",
  teaching: "Teaching",
};

const kindStyle: Record<ExperienceKind, string> = {
  work: "border-border bg-muted text-muted-foreground",
  training: "border-blue-500/30 bg-blue-500/10 text-blue-600 dark:text-blue-400",
  teaching:
    "border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
};

export default function ExperiencePage() {
  return (
    <>
      <PageTitle
        title="Experience"
        tagline="You need it to get the job, but the job's what gives it!"
      />

      <p className="mb-8 leading-relaxed text-muted-foreground">
        My experience so far has been a mix of structured training, teaching, and
        hands-on work. Each role has sharpened how I design, build, and explain
        software, and taught me to care about the details that make something
        actually work for people.
      </p>

      <ol className="space-y-6">
        {experience.map((item, index) => (
          <li
            key={`${item.role}-${item.org}`}
            className="relative pl-9">
            <span
              className="absolute left-0 top-0.5 grid h-6 w-6 place-items-center rounded-full border text-xs font-medium text-muted-foreground"
              aria-hidden
            >
              {index + 1}
            </span>

            <div className="flex flex-wrap items-start justify-between gap-2">
              <h3 className="font-semibold leading-6 tracking-tight">
                {item.role}{" "}
                <span className="font-normal text-muted-foreground">
                  · {item.org}
                </span>
              </h3>
              <span
                className={cn(
                  "rounded-full border px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider",
                  kindStyle[item.kind],
                )}
              >
                {kindLabel[item.kind]}
              </span>
            </div>

            <p className="mt-1 text-sm text-muted-foreground">
              {item.period ?? "Dates to be confirmed"}
            </p>

            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {item.summary}
            </p>

            <div className="mt-3 flex flex-wrap gap-1.5">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border bg-muted px-2 py-0.5 text-[11px] text-muted-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>
          </li>
        ))}
      </ol>

      <p className="mt-6 text-xs text-muted-foreground">
        Dates are shown only where they are known, and nothing here is padded with
        guesswork.
      </p>

      <PageNav />
    </>
  );
}
