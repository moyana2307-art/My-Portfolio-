import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, ExternalLink, Calendar, Target } from "lucide-react";
import PageNav from "@/components/PageNav";
import { GithubIcon } from "@/components/BrandIcons";
import { getProject, projects, type FeatureStatus } from "@/data/projects";
import { profile } from "@/data/profile";
import { cn } from "@/lib/cn";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project not found" };

  return {
    title: project.caseStudy ? `${project.title} — Case Study` : project.title,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: project.caseStudy ? `${project.title} — Case Study` : project.title,
      description: project.summary,
      url: `${profile.siteUrl}/projects/${project.slug}`,
      type: "article",
    },
  };
}

const statusStyle: Record<FeatureStatus, string> = {
  implemented: "border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  "in-progress": "border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-400",
  planned: "border-border bg-muted text-muted-foreground",
};

const statusLabel: Record<FeatureStatus, string> = {
  implemented: "Implemented",
  "in-progress": "In progress",
  planned: "Planned",
};

function Block({
  index,
  title,
  children,
}: {
  index: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <div className="flex items-center gap-3">
        <span className="font-mono text-xs text-muted-foreground">{index}</span>
        <h2 className="text-lg font-semibold tracking-tight sm:text-xl">
          {title}
        </h2>
      </div>
      <div className="mt-3 space-y-4 leading-relaxed text-muted-foreground">
        {children}
      </div>
    </section>
  );
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const currentIndex = projects.findIndex((item) => item.slug === project.slug);
  const next = projects[(currentIndex + 1) % projects.length];
  const { caseStudy } = project;
  const hasLinks = Boolean(project.links.live || project.links.repo);

  const meta = [
    { icon: Calendar, label: "Timeline", value: project.year ?? "Ongoing" },
    { icon: Target, label: "Category", value: project.category },
  ];

  return (
    <article>
      <Link
        href="/projects"
        className="group inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft
          size={15}
          className="transition-transform duration-200 group-hover:-translate-x-0.5"
        />
        All projects
      </Link>

      <header className="mt-6 max-w-3xl">
        <p className="text-sm text-muted-foreground">{project.category}</p>
        <h1 className="mt-3 text-2xl font-bold leading-tight tracking-tighter sm:text-3xl md:text-4xl lg:leading-[1.1]">
          {project.title}
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
          {project.summary}
        </p>
      </header>

      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
        {meta.map((item) => {
          const Icon = item.icon;
          return (
            <span
              key={item.label}
              className="inline-flex items-center gap-2 text-sm text-muted-foreground"
            >
              <Icon size={15} />
              <span className="text-xs uppercase tracking-wider">
                {item.label}:
              </span>
              {item.value}
            </span>
          );
        })}
        {project.status === "in-progress" ? (
          <span className="inline-flex items-center rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-amber-600 dark:text-amber-400">
            In Progress
          </span>
        ) : null}
      </div>

      {project.previewImage ? (
        <div className="mt-8 overflow-hidden rounded-xl border border-border bg-card">
          <Image
            src={project.previewImage.src}
            alt={project.previewImage.alt}
            width={1600}
            height={1000}
            className="h-auto w-full"
            priority={project.slug === "epress-computech-attendance-app"}
          />
        </div>
      ) : null}

      {caseStudy ? (
        <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-14">
          <div className="min-w-0 space-y-12">
            <Block index="01" title="Overview">
              <p>{caseStudy.overview}</p>
            </Block>

            <Block index="02" title="The problem">
              <p>{caseStudy.problem}</p>
            </Block>

            <Block index="03" title="Who it's for">
              <p>{caseStudy.users}</p>
            </Block>

            <Block index="04" title="Design approach">
              <p>{caseStudy.designApproach}</p>
            </Block>

            <Block index="05" title="Technical approach">
              <p>{caseStudy.technicalApproach}</p>
            </Block>

            <section>
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs text-muted-foreground">06</span>
                <h2 className="text-lg font-semibold tracking-tight sm:text-xl">
                  Main features
                </h2>
              </div>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {caseStudy.features.map((feature) => (
                  <div
                    key={feature.title}
                    className="rounded-xl border border-border bg-card p-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-sm font-semibold">{feature.title}</h3>
                      <span
                        className={cn(
                          "shrink-0 rounded-full border px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider",
                          statusStyle[feature.status],
                        )}
                      >
                        {statusLabel[feature.status]}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {feature.body}
                    </p>
                  </div>
                ))}
              </div>
              <p className="mt-3 text-xs text-muted-foreground">
                Status labels distinguish what is built from what is planned.
                Nothing here is claimed before it exists.
              </p>
            </section>

            <Block index="07" title="Challenges & lessons">
              <p>{caseStudy.challenges}</p>
              <p>{caseStudy.lessons}</p>
            </Block>
          </div>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="space-y-4">
              <div className="rounded-xl border border-border bg-card p-4">
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Current status
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                  {caseStudy.statusSummary}
                </p>
              </div>

              <div className="rounded-xl border border-border bg-card p-4">
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  My role
                </p>
                <ul className="mt-2.5 space-y-2">
                  {caseStudy.role.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-muted-foreground"
                    >
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground"
                        aria-hidden
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {project.stack.length > 0 ? (
                <div className="rounded-xl border border-border bg-card p-4">
                  <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Technology stack
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-border bg-muted px-2 py-0.5 text-[11px] text-muted-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ) : null}

              <div className="rounded-xl border border-border bg-card p-4">
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Links
                </p>
                {hasLinks ? (
                  <div className="mt-2.5 flex flex-col gap-2">
                    {project.links.live ? (
                      <a
                        href={project.links.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-md border border-border px-3 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground"
                      >
                        <ExternalLink size={15} /> View Live Website
                      </a>
                    ) : null}
                    {project.links.repo ? (
                      <a
                        href={project.links.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-md border border-border px-3 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground"
                      >
                        <GithubIcon size={15} /> Source code
                      </a>
                    ) : null}
                  </div>
                ) : (
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                    Public links for this project aren&apos;t available yet.
                  </p>
                )}
              </div>
            </div>
          </aside>
        </div>
      ) : (
        <div className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,1fr)_18rem]">
          <div className="rounded-xl border border-border bg-card p-6">
            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Project details
            </p>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              {project.summary}
            </p>
            <dl className="mt-6 grid gap-4 sm:grid-cols-2">
              <div>
                <dt className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Category
                </dt>
                <dd className="mt-1 text-sm text-foreground">{project.category}</dd>
              </div>
              <div>
                <dt className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Status
                </dt>
                <dd className="mt-1 text-sm text-foreground">
                  {project.status === "live"
                    ? "Live"
                    : project.status === "in-progress"
                      ? "In progress"
                      : "Details available on request"}
                </dd>
              </div>
            </dl>
            {project.status === "in-progress" ? (
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                This project is currently in progress. More details will be added as the work develops.
              </p>
            ) : null}
          </div>

          <aside className="space-y-4">
            <div className="rounded-xl border border-border bg-card p-4">
              <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Links
              </p>
              {hasLinks ? (
                <div className="mt-2.5 flex flex-col gap-2">
                  {project.links.live ? (
                    <a
                      href={project.links.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-md border border-border px-3 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground"
                    >
                      <ExternalLink size={15} /> View Live Website
                    </a>
                  ) : null}
                  {project.links.repo ? (
                    <a
                      href={project.links.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-md border border-border px-3 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground"
                    >
                      <GithubIcon size={15} /> Source code
                    </a>
                  ) : null}
                </div>
              ) : (
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                  Public links for this project aren&apos;t available yet.
                </p>
              )}
            </div>
          </aside>
        </div>
      )}

      <div className="mt-16 flex items-center justify-between gap-6 rounded-xl border border-border bg-card p-5 transition-colors hover:border-muted-foreground/40 sm:p-6">
        <div className="min-w-0">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Next project
          </p>
          <p className="mt-1.5 truncate text-lg font-semibold tracking-tight">
            {next.title}
          </p>
        </div>
        <Link
          href={`/projects/${next.slug}`}
          aria-label={`View ${next.title}`}
          className="group grid h-11 w-11 shrink-0 place-items-center rounded-full border border-border transition-colors hover:bg-primary hover:text-primary-foreground"
        >
          <ArrowRight
            size={18}
            className="transition-transform duration-200 group-hover:translate-x-0.5"
          />
        </Link>
      </div>

      <PageNav />
    </article>
  );
}

