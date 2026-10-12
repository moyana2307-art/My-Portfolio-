"use client";

import { useEffect, useRef, useState } from "react";
import { MessageCircle, Phone } from "lucide-react";
import { profile } from "@/data/profile";

/**
 * Phone number that reveals two choices on click: call, or message on WhatsApp.
 */
export default function PhoneContact() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const tel = `tel:${profile.phone.replace(/[^\d+]/g, "")}`;
  const whatsapp = `https://wa.me/${profile.whatsapp.replace(/\D/g, "")}`;

  return (
    <span ref={ref} className="relative inline-flex">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-haspopup="menu"
        aria-expanded={open}
        className="inline-flex items-center gap-1.5 font-medium text-foreground transition-colors hover:text-primary"
      >
        <Phone className="h-3.5 w-3.5" />
        {profile.phone}
      </button>

      {open ? (
        <span
          role="menu"
          className="animate-palette-in absolute bottom-full left-1/2 z-50 mb-2 w-48 -translate-x-1/2 overflow-hidden rounded-lg border bg-popover p-1 text-left shadow-lg"
        >
          <a
            href={tel}
            role="menuitem"
            className="flex items-center gap-2 rounded-md px-2.5 py-2 text-xs text-popover-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
          >
            <Phone className="h-3.5 w-3.5" />
            Call now
          </a>
          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            role="menuitem"
            className="flex items-center gap-2 rounded-md px-2.5 py-2 text-xs text-popover-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            Message on WhatsApp
          </a>
        </span>
      ) : null}
    </span>
  );
}
