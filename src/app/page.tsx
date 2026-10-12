import { ExternalLink, Mail } from "lucide-react";
import PageNav from "@/components/PageNav";
import { buttonVariants } from "@/lib/button";
import { profile } from "@/data/profile";

const heading =
  "text-2xl font-bold leading-tight tracking-tighter sm:text-3xl md:text-4xl lg:leading-[1.1]";

export default function IntroductionPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: `${profile.role} & ${profile.secondaryRole}`,
    email: `mailto:${profile.email}`,
    url: profile.siteUrl,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Victoria Falls",
      addressCountry: "ZW",
    },
    sameAs: profile.socials.map((social) => social.href),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="mb-10">
        <div className="flex flex-col items-start gap-1 py-0">
          <h1 className={heading}>{profile.name}</h1>
          <h1 className={`${heading} mt-2 text-muted-foreground`}>
            {profile.tagline}
          </h1>
          <p className="w-full text-left text-base font-light text-foreground sm:text-lg">
            {profile.intro}
          </p>
          <div className="my-4 flex w-full items-center justify-start gap-2 pt-2">
            {profile.cvUrl ? (
              <a
                href={profile.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonVariants({ variant: "default", size: "sm" })}
              >
                Get Resume
                <ExternalLink className="h-3 w-3" />
              </a>
            ) : null}
            <a
              href={`mailto:${profile.email}`}
              className={buttonVariants({
                variant: profile.cvUrl ? "outline" : "default",
                size: "sm",
              })}
            >
              Send Mail
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      <PageNav />
    </>
  );
}
