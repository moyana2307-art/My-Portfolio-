import type { Metadata } from "next";
import PageTitle from "@/components/PageTitle";
import PageNav from "@/components/PageNav";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "About Me",
  description:
    "About Pride Panashe Moyana, a software developer and product designer from Victoria Falls, Zimbabwe.",
};

export default function AboutPage() {
  return (
    <>
      <PageTitle
        title="About Me"
        tagline="More than just a title: let's dive deeper!"
      />

      {profile.photoUrl ? (
        <div className="mb-6 overflow-hidden rounded-xl border bg-muted">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={profile.photoUrl}
            alt={`Portrait of ${profile.name}`}
            className="aspect-square w-full max-w-xs object-cover"
          />
        </div>
      ) : null}

      <div className="space-y-4">
        {profile.bio.map((paragraph) => (
          <p
            key={paragraph.slice(0, 24)}
            className="leading-relaxed text-muted-foreground"
          >
            {paragraph}
          </p>
        ))}
      </div>

      <PageNav />
    </>
  );
}
