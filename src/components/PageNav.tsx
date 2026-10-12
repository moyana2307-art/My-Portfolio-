"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { sectionIndex, sections } from "@/data/navigation";
import { buttonVariants } from "@/lib/button";

export default function PageNav() {
  const pathname = usePathname();
  const index = sectionIndex(pathname);
  if (index === -1) return null;

  const prev = index > 0 ? sections[index - 1] : null;
  const next =
    index < sections.length - 1
      ? sections[index + 1]
      : { title: "Home", href: "/" };

  return (
    <nav
      className="mt-8 flex w-full flex-row items-center justify-between"
      aria-label="Section navigation"
    >
      {prev ? (
        <Link
          href={prev.href}
          className={buttonVariants({
            variant: "ghost",
            size: "default",
            className: "gap-1 pl-2.5",
          })}
        >
          <ChevronLeft className="h-4 w-4" />
          {prev.title}
        </Link>
      ) : (
        <span />
      )}

      <Link
        href={next.href}
        className={buttonVariants({
          variant: "ghost",
          size: "default",
          className: "ml-auto gap-1 pr-2.5",
        })}
      >
        {next.title}
        <ChevronRight className="h-4 w-4" />
      </Link>
    </nav>
  );
}
