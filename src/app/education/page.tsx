import type { Metadata } from "next";
import PageTitle from "@/components/PageTitle";
import PageNav from "@/components/PageNav";
import { certifications, education } from "@/data/education";

export const metadata: Metadata = {
  title: "Education",
  description:
    "Pride Panashe Moyana's education, training and certifications in product design and software development.",
};

export default function EducationPage() {
  return (
    <>
      <PageTitle
        title="Education"
        tagline="I learned a lot, but the real learning happens in the code editor!"
      />

      <div className="mb-8 space-y-4">
        <p className="leading-relaxed text-muted-foreground">
          My foundation comes from hands-on training in product design and
          software development, complemented by real projects and plenty of
          self-teaching. Learning by building has been just as important as any
          formal programme.
        </p>
        <p className="leading-relaxed text-muted-foreground">
          Every entry below is a genuine part of how I&apos;ve learned, and nothing
          is padded to fill space.
        </p>
      </div>

      <ol className="space-y-6">
        {education.map((item, index) => (
          <li key={`${item.program}-${item.provider}`} className="relative pl-9">
            <span
              className="absolute left-0 top-0.5 grid h-6 w-6 place-items-center rounded-full border text-xs font-medium text-muted-foreground"
              aria-hidden
            >
              {index + 1}
            </span>

            <div className="flex flex-wrap items-start justify-between gap-2">
              <h3 className="font-semibold leading-6 tracking-tight">
                {item.program}{" "}
                <span className="font-normal text-muted-foreground">
                  · {item.provider}
                  {item.location ? ` · ${item.location}` : ""}
                </span>
              </h3>
              {item.placeholder ? (
                <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-amber-600 dark:text-amber-400">
                  Placeholder
                </span>
              ) : null}
            </div>

            {item.period ? (
              <p className="mt-1 text-sm text-muted-foreground">{item.period}</p>
            ) : null}

            {item.summary ? (
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {item.summary}
              </p>
            ) : null}

            {item.highlights?.length ? (
              <ul className="mt-3 space-y-1.5">
                {item.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-2.5 text-sm text-muted-foreground"
                  >
                    <span
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground"
                      aria-hidden
                    />
                    {highlight}
                  </li>
                ))}
              </ul>
            ) : null}
          </li>
        ))}
      </ol>

      {certifications.length ? (
        <section className="mt-14">
          <h2 className="text-lg font-semibold tracking-tight">
            Certifications
          </h2>

          <div className="mt-6 space-y-8">
            {certifications.map((group) => (
              <div key={group.category}>
                <h3 className="mb-3 text-sm font-medium text-muted-foreground">
                  {group.category}
                </h3>
                <ul className="grid gap-2 sm:grid-cols-2">
                  {group.items.map((cert) => (
                    <li
                      key={cert.title}
                      className="flex items-start justify-between gap-3 rounded-lg border bg-card px-4 py-3"
                    >
                      <span className="min-w-0">
                        <span className="block text-sm font-medium">
                          {cert.title}
                        </span>
                        <span className="block text-xs text-muted-foreground">
                          {cert.provider}
                        </span>
                      </span>
                      {cert.date ? (
                        <span className="shrink-0 text-xs text-muted-foreground">
                          {cert.date}
                        </span>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      <PageNav />
    </>
  );
}
