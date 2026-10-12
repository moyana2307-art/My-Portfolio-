"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { createPortal } from "react-dom";
import { ExternalLink, Menu, X } from "lucide-react";
import { isActiveSection, sections } from "@/data/navigation";
import { profile, socialByLabel } from "@/data/profile";
import { cn } from "@/lib/cn";

export default function MobileNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const linkedin = socialByLabel("LinkedIn");

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open navigation menu"
        className="inline-flex h-9 w-9 items-center justify-center rounded-full text-foreground transition-colors hover:bg-muted md:hidden"
      >
        <Menu className="h-5 w-5" />
      </button>

      {open
        ? createPortal(
            <div className="fixed inset-0 z-[70] md:hidden">
              <button
                type="button"
                aria-label="Close navigation menu"
                onClick={() => setOpen(false)}
                className="absolute inset-0 cursor-default bg-background/70 backdrop-blur-sm"
              />
              <div className="animate-palette-in absolute inset-y-0 left-0 flex w-72 max-w-[85%] flex-col overflow-y-auto border-r border-border bg-background p-6">
                <div className="flex items-center justify-between">
                  <Link
                    href="/"
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-2.5"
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
                    <span className="font-semibold tracking-tight">
                      {profile.domain}
                    </span>
                  </Link>
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    aria-label="Close navigation menu"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <nav className="mt-6 flex flex-col gap-1 text-sm">
                  <Link
                    href="/"
                    className="group flex items-center gap-1.5 rounded-md px-2 py-2 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                  >
                    Home
                  </Link>
                  {linkedin ? (
                    <a
                      href={linkedin.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-1.5 rounded-md px-2 py-2 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                    >
                      LinkedIn
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  ) : null}
                  {profile.cvUrl ? (
                    <a
                      href={profile.cvUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-1.5 rounded-md px-2 py-2 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                    >
                      Resume
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  ) : null}
                </nav>

                <div className="mt-6 flex flex-col gap-1">
                  <h4 className="rounded-md px-2 py-1 text-sm font-medium">
                    Sections
                  </h4>
                  <div className="grid grid-flow-row auto-rows-max gap-0.5 text-sm">
                    {sections.map((section) => {
                      const active = isActiveSection(section.href, pathname);
                      return (
                        <Link
                          key={section.href}
                          href={section.href}
                          onClick={() => setOpen(false)}
                          aria-current={active ? "page" : undefined}
                          className={cn(
                            "flex h-8 w-full items-center rounded-lg px-2 transition-colors hover:bg-accent hover:text-accent-foreground",
                            active
                              ? "bg-accent font-medium text-accent-foreground"
                              : "font-normal text-foreground",
                          )}
                        >
                          {section.title}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>,
            document.body,
          )
        : null}
    </>
  );
}
