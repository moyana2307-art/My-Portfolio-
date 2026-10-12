"use client";

import { useRef, useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import { buttonVariants } from "@/lib/button";
import { profile } from "@/data/profile";
import { cn } from "@/lib/cn";

type Status = "idle" | "submitting" | "success" | "error" | "mailto";
type Errors = Partial<Record<"name" | "email" | "message", string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * To wire up a real form service (Formspree, Resend, a server action, etc.),
 * set NEXT_PUBLIC_FORM_ENDPOINT in your environment. Until then the form
 * composes an email draft via the visitor's mail client, not a fake success.
 */
const ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? "";

export default function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});

  const validate = (data: {
    name: string;
    email: string;
    message: string;
  }): Errors => {
    const next: Errors = {};
    if (!data.name.trim()) next.name = "Please add your name.";
    if (!data.email.trim()) next.email = "Please add your email.";
    else if (!EMAIL_RE.test(data.email.trim()))
      next.email = "That doesn't look like a valid email.";
    if (!data.message.trim()) next.message = "Please write a short message.";
    else if (data.message.trim().length < 10)
      next.message = "A little more detail helps (10+ characters).";
    return next;
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const data = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      message: String(formData.get("message") ?? ""),
    };

    const found = validate(data);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      setStatus("idle");
      return;
    }

    if (!ENDPOINT) {
      const body = `${data.message}\n\n${data.name} (${data.email})`;
      const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(
        `Portfolio enquiry from ${data.name}`,
      )}&body=${encodeURIComponent(body)}`;
      window.location.href = mailto;
      setStatus("mailto");
      return;
    }

    try {
      setStatus("submitting");
      const response = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error("Request failed");
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  };

  const fieldClass = (hasError?: string) =>
    cn(
      "w-full rounded-md border bg-transparent px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
      hasError ? "border-destructive" : "border-input",
    );

  if (status === "success") {
    return (
      <div className="flex flex-col items-center justify-center gap-3 rounded-xl border bg-card p-10 text-center">
        <CheckCircle2 size={30} className="text-emerald-500" />
        <h3 className="text-lg font-semibold">Message sent</h3>
        <p className="max-w-sm text-sm text-muted-foreground">
          Thanks for reaching out. I&apos;ll get back to you as soon as I can.
        </p>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="space-y-5">
      <div>
        <label
          htmlFor="name"
          className="mb-1.5 block text-sm font-medium text-foreground"
        >
          Name<span className="text-destructive">*</span>
        </label>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          placeholder="Your name"
          aria-invalid={Boolean(errors.name)}
          className={fieldClass(errors.name)}
        />
        {errors.name ? <FieldError message={errors.name} /> : null}
      </div>

      <div>
        <label
          htmlFor="email"
          className="mb-1.5 block text-sm font-medium text-foreground"
        >
          Email<span className="text-destructive">*</span>
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          aria-invalid={Boolean(errors.email)}
          className={fieldClass(errors.email)}
        />
        <p className="mt-1.5 text-xs text-muted-foreground">
          Temporary emails are also accepted, unless you wish to hear back 😉
        </p>
        {errors.email ? <FieldError message={errors.email} /> : null}
      </div>

      <div>
        <label
          htmlFor="message"
          className="mb-1.5 block text-sm font-medium text-foreground"
        >
          Message<span className="text-destructive">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          placeholder="Tell me a little about your project, role, or idea…"
          aria-invalid={Boolean(errors.message)}
          className={cn(fieldClass(errors.message), "resize-y")}
        />
        {errors.message ? <FieldError message={errors.message} /> : null}
      </div>

      <div className="flex flex-wrap items-center gap-2 pt-1">
        <button
          type="submit"
          disabled={status === "submitting"}
          className={buttonVariants({ variant: "default" })}
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" /> Sending…
            </>
          ) : (
            "Submit"
          )}
        </button>
        <button
          type="reset"
          onClick={() => {
            setErrors({});
            setStatus("idle");
          }}
          className={buttonVariants({ variant: "outline" })}
        >
          Reset
        </button>
      </div>

      {status === "mailto" ? (
        <p className="flex items-center gap-2 text-xs text-muted-foreground">
          <CheckCircle2 size={14} className="text-emerald-500" />
          Your email app should now be open. Nothing happened?{" "}
          <a
            href={`mailto:${profile.email}`}
            className="text-foreground underline underline-offset-4"
          >
            Email me directly.
          </a>
        </p>
      ) : null}

      {status === "error" ? (
        <p className="flex items-center gap-2 text-xs text-destructive">
          <AlertCircle size={14} />
          Something went wrong. Please try again or email me directly.
        </p>
      ) : null}

      {status === "idle" && !ENDPOINT ? (
        <p className="text-xs text-muted-foreground">
          Sends via your email app. No data is stored by this site.
        </p>
      ) : null}
    </form>
  );
}

function FieldError({ message }: { message: string }) {
  return (
    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-destructive">
      <AlertCircle size={12} />
      {message}
    </p>
  );
}
