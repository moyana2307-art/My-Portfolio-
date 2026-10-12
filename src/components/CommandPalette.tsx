"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { createPortal } from "react-dom";
import { CornerDownLeft, Mail, Search } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import { sections } from "@/data/navigation";
import { profile, socialByLabel } from "@/data/profile";
import { cn } from "@/lib/cn";

type Item = {
  id: string;
  label: string;
  hint: string;
  group: "Pages" | "Elsewhere";
  icon: React.ReactNode;
  run: () => void;
};

export default function CommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const github = socialByLabel("GitHub");
  const linkedin = socialByLabel("LinkedIn");

  const items = useMemo<Item[]>(() => {
    const pageItems: Item[] = sections.map((section) => ({
      id: `page-${section.href}`,
      label: section.title,
      hint: section.href,
      group: "Pages",
      icon: <span className="font-mono text-[10px] text-muted-foreground">→</span>,
      run: () => router.push(section.href),
    }));

    const externalItems: Item[] = [];
    if (github) {
      externalItems.push({
        id: "github",
        label: "GitHub",
        hint: github.handle,
        group: "Elsewhere",
        icon: <GithubIcon size={15} />,
        run: () => window.open(github.href, "_blank", "noopener,noreferrer"),
      });
    }
    if (linkedin) {
      externalItems.push({
        id: "linkedin",
        label: "LinkedIn",
        hint: linkedin.handle,
        group: "Elsewhere",
        icon: <LinkedinIcon size={15} />,
        run: () => window.open(linkedin.href, "_blank", "noopener,noreferrer"),
      });
    }
    externalItems.push({
      id: "email",
      label: "Email me",
      hint: profile.email,
      group: "Elsewhere",
      icon: <Mail size={15} />,
      run: () => {
        window.location.href = `mailto:${profile.email}`;
      },
    });

    return [...pageItems, ...externalItems];
  }, [github, linkedin, router]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q),
    );
  }, [items, query]);

  const openRef = useRef(false);

  useEffect(() => {
    openRef.current = open;
  }, [open]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (openRef.current) {
          setOpen(false);
        } else {
          setQuery("");
          setActive(0);
          setOpen(true);
        }
        return;
      }
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
      const id = window.setTimeout(() => inputRef.current?.focus(), 20);
      return () => {
        document.body.style.overflow = "";
        window.clearTimeout(id);
      };
    }
    document.body.style.overflow = "";
  }, [open]);

  const close = () => {
    setOpen(false);
    setQuery("");
  };

  const select = (item: Item) => {
    item.run();
    close();
  };

  const onInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((prev) => (results.length ? (prev + 1) % results.length : 0));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((prev) =>
        results.length ? (prev - 1 + results.length) % results.length : 0,
      );
    } else if (event.key === "Enter") {
      event.preventDefault();
      const item = results[active];
      if (item) select(item);
    }
  };

  let lastGroup: Item["group"] | null = null;

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setQuery("");
          setActive(0);
          setOpen(true);
        }}
        aria-label="Search sections (Command K)"
        className="relative hidden h-8 w-full justify-start rounded-[0.5rem] border border-border bg-muted/50 text-sm font-normal text-muted-foreground shadow-none transition-colors hover:bg-muted md:inline-flex md:w-40 lg:w-56 xl:w-64"
      >
        <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 opacity-60" />
        <span className="hidden pl-6 lg:inline-flex">Search sections...</span>
        <span className="inline-flex pl-6 lg:hidden">Search...</span>
        <kbd className="pointer-events-none absolute right-[0.3rem] top-[0.3rem] inline-flex h-5 select-none items-center rounded border border-border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground sm:inline-flex">
          ⌘K
        </kbd>
      </button>

      <button
        type="button"
        onClick={() => {
          setQuery("");
          setActive(0);
          setOpen(true);
        }}
        aria-label="Search sections (Command K)"
        className="inline-flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted md:hidden"
      >
        <Search className="h-[18px] w-[18px]" />
      </button>

      {open
        ? createPortal(
            <div
              className="fixed inset-0 z-[80] flex items-start justify-center p-4 pt-[14vh]"
              role="dialog"
              aria-modal="true"
              aria-label="Command palette"
            >
              <button
                type="button"
                aria-label="Close search"
                onClick={close}
                className="absolute inset-0 cursor-default bg-background/70 backdrop-blur-sm"
              />
              <div className="animate-palette-in relative w-full max-w-lg overflow-hidden rounded-xl border border-border bg-popover text-popover-foreground shadow-2xl">
                <div className="flex items-center gap-2 border-b border-border px-3.5">
                  <Search size={16} className="text-muted-foreground" />
                  <input
                    ref={inputRef}
                    value={query}
                    onChange={(event) => {
                      setQuery(event.target.value);
                      setActive(0);
                    }}
                    onKeyDown={onInputKeyDown}
                    placeholder="Search for a command to run..."
                    className="h-12 w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
                  />
                </div>

                <div className="max-h-80 overflow-y-auto p-2">
                  {results.length === 0 ? (
                    <p className="px-3 py-6 text-center text-sm text-muted-foreground">
                      No results for “{query}”.
                    </p>
                  ) : (
                    results.map((item, index) => {
                      const showGroup = item.group !== lastGroup;
                      lastGroup = item.group;
                      return (
                        <div key={item.id}>
                          {showGroup ? (
                            <p className="px-2.5 pb-1 pt-2 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                              {item.group}
                            </p>
                          ) : null}
                          <button
                            type="button"
                            onMouseEnter={() => setActive(index)}
                            onClick={() => select(item)}
                            className={cn(
                              "flex w-full items-center gap-3 rounded-lg px-2.5 py-2 text-left text-sm transition-colors",
                              index === active
                                ? "bg-accent text-accent-foreground"
                                : "text-foreground",
                            )}
                          >
                            <span className="grid h-6 w-6 shrink-0 place-items-center text-muted-foreground">
                              {item.icon}
                            </span>
                            <span className="flex-1 truncate">{item.label}</span>
                            <span className="truncate text-xs text-muted-foreground">
                              {item.hint}
                            </span>
                          </button>
                        </div>
                      );
                    })
                  )}
                </div>

                <div className="flex items-center justify-between border-t border-border px-3.5 py-2.5 text-[11px] text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <CornerDownLeft size={12} /> to open
                  </span>
                  <span>Esc to close</span>
                </div>
              </div>
            </div>,
            document.body,
          )
        : null}
    </>
  );
}
