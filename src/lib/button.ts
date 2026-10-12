import { cn } from "@/lib/cn";

type Variant = "default" | "outline" | "ghost" | "secondary";
type Size = "sm" | "default" | "icon";

const base =
  "inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0";

const variants: Record<Variant, string> = {
  default: "bg-primary text-primary-foreground shadow-xs hover:bg-primary/90",
  outline:
    "border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50",
  ghost: "hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50",
  secondary: "bg-secondary text-secondary-foreground shadow-xs hover:bg-secondary/80",
};

const sizes: Record<Size, string> = {
  sm: "h-8 gap-1.5 px-3 has-[>svg]:px-2.5",
  default: "h-9 px-4 py-2 has-[>svg]:px-3",
  icon: "size-9",
};

export function buttonVariants({
  variant = "default",
  size = "default",
  className,
}: {
  variant?: Variant;
  size?: Size;
  className?: string;
} = {}) {
  return cn(base, variants[variant], sizes[size], className);
}
