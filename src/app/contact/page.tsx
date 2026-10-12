import type { Metadata } from "next";
import PageTitle from "@/components/PageTitle";
import PageNav from "@/components/PageNav";
import ContactForm from "@/components/ContactForm";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Pride Panashe Moyana about freelance projects, junior developer roles, or just to say hello.",
};

export default function ContactPage() {
  return (
    <>
      <PageTitle
        title="Contact"
        tagline="Get in touch before I write another line of code!"
      />

      <div className="max-w-2xl">
        <ContactForm />
        <p className="mt-6 text-sm text-muted-foreground">
          Prefer email? Reach me directly at{" "}
          <a
            href={`mailto:${profile.email}`}
            className="font-medium text-primary transition-colors hover:text-primary/80"
          >
            {profile.email}
          </a>
          .
        </p>
      </div>

      <PageNav />
    </>
  );
}
