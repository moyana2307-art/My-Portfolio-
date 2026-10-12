"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ExternalLink } from "lucide-react";
import Clock from "@/components/Clock";
import CommandPalette from "@/components/CommandPalette";
import MobileNav from "@/components/MobileNav";
import MusicToggle from "@/components/MusicToggle";
import ThemeToggle from "@/components/ThemeToggle";
import { GithubIcon } from "@/components/BrandIcons";
import { profile, socialByLabel } from "@/data/profile";
import { cn } from "@/lib/cn";

export default function SiteHeader() {
  const pathname = usePathname();
  const github = socialByLabel("GitHub");
  const linkedin = socialByLabel("LinkedIn");

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60">
      <div className="container-wrapper">
        <div className="container flex h-13 items-center">
          <div className="mr-4 hidden md:flex">
            <Link
              href="/"
              className="mr-6 flex items-center gap-2.5"
              aria-label={`${profile.name}, home`}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.8}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-6 w-6"
                aria-hidden
              >
                <path d="M13 5H19V11" />
                <path d="M19 5L5 19" />
              </svg>
              <span className="hidden font-semibold tracking-tight lg:inline-block">
                {profile.domain}
              </span>
            </Link>

            <nav
              className="flex items-center gap-6 text-sm"
              aria-label="Primary"
            >
              <Link
                href="/"
                className={cn(
                  "transition-colors",
                  pathname === "/"
                    ? "font-medium text-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                Home
              </Link>
              {linkedin ? (
                <a
                  href={linkedin.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-foreground"
                >
                  LinkedIn
                  <ExternalLink className="h-3 w-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              ) : null}
              {profile.cvUrl ? (
                <a
                  href={profile.cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-foreground"
                >
                  Resume
                  <ExternalLink className="h-3 w-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              ) : null}
            </nav>
          </div>

          <MobileNav />

          <div className="ml-auto flex items-center gap-2 md:gap-3">
            <CommandPalette />
            <Clock />
            <div className="flex items-center gap-1">
              <MusicToggle />
              <ThemeToggle />
              {github ? (
                <a
                  href={github.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="grid h-9 w-9 place-items-center rounded-full transition-all hover:scale-105 hover:bg-muted"
                >
                  <GithubIcon className="h-[18px] w-[18px]" />
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
