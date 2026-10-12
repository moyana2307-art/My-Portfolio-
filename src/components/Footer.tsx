import PhoneContact from "@/components/PhoneContact";
import { profile } from "@/data/profile";

async function getCurrentYear() {
  "use cache";
  return new Date().getFullYear();
}

export default async function Footer() {
  const year = await getCurrentYear();

  return (
    <footer className="border-t border-border bg-background/95 py-2 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container-wrapper">
        <div className="container flex flex-col items-center justify-center py-4">
          <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center text-xs text-muted-foreground sm:text-sm">
            <span>
              ©{year} {profile.name}
            </span>
            <span aria-hidden>·</span>
            <a
              href={`mailto:${profile.email}`}
              className="font-medium text-foreground transition-colors hover:text-primary"
            >
              {profile.email}
            </a>
            <span aria-hidden>·</span>
            <PhoneContact />
          </div>
        </div>
      </div>
    </footer>
  );
}
