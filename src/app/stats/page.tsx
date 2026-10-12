import type { Metadata } from "next";
import { GithubIcon } from "@/components/BrandIcons";
import PageTitle from "@/components/PageTitle";
import PageNav from "@/components/PageNav";
import { githubUsername, stats, statsNote } from "@/data/stats";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "Stats",
  description:
    "A snapshot of Pride Panashe Moyana's work, with accurate counts derived from the projects, skills and training on this site.",
};

export default function StatsPage() {
  return (
    <>
      <PageTitle
        title={profile.domain}
        tagline="About this portfolio"
        className="mb-6"
      />

      <p className="mb-8 leading-relaxed text-muted-foreground">
        Insights and metrics about this portfolio website.
      </p>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((stat) => (
          <div key={stat.label} className="rounded-xl border bg-card p-5">
            <p className="text-sm text-muted-foreground">{stat.label}</p>
            <p className="mt-2 text-3xl font-bold tracking-tighter sm:text-4xl">
              {stat.value}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">{stat.hint}</p>
          </div>
        ))}
      </div>

      <p className="mt-4 text-xs text-muted-foreground">{statsNote}</p>

      <section className="mt-12">
        <h1 className="text-2xl font-bold leading-tight tracking-tighter sm:text-3xl md:text-4xl lg:leading-[1.1]">
          GitHub Stats
        </h1>
        <p className="mt-2 mb-6 leading-relaxed text-muted-foreground">
          Insights and metrics about my GitHub profile.
        </p>

        {githubUsername ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-xl border bg-card p-5">
              <p className="text-sm text-muted-foreground">GitHub</p>
              <a
                href={`https://github.com/${githubUsername}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-primary/80"
              >
                <GithubIcon className="h-4 w-4" />@{githubUsername}
              </a>
            </div>
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">
            Live GitHub metrics will appear here once a username is configured.
            no numbers are invented in the meantime.
          </p>
        )}
      </section>

      <PageNav />
    </>
  );
}
