"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { isActiveSection, sections } from "@/data/navigation";
import { cn } from "@/lib/cn";

export default function SideNav() {
  const pathname = usePathname();

  return (
    <aside className="border-grid fixed top-14 z-30 hidden h-[calc(100vh-3.5rem)] w-full shrink-0 border-r md:sticky md:block">
      <div className="no-scrollbar h-full overflow-auto py-6 pr-4 lg:py-8">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-1">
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
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "group relative flex h-8 w-full items-center rounded-lg px-2 transition-colors hover:bg-accent hover:text-accent-foreground",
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
      </div>
    </aside>
  );
}
