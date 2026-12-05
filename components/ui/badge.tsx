import type { ComponentProps } from "react";

import { cn } from "@/lib/cn";

const variants = {
  accent: "bg-accent text-background",
  surface: "bg-surface text-foreground",
  outline: "border-1.5 border-border bg-transparent text-muted",
} as const;

export type BadgeProps = ComponentProps<"span"> & {
  variant?: keyof typeof variants;
};

export function Badge({
  className,
  variant = "accent",
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex min-h-10 items-center rounded-pill px-5 font-sans text-body-sm font-medium",
        variants[variant],
        className,
      )}
      {...props}
    />
  );
}
