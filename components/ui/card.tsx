import type { ComponentProps } from "react";

import { cn } from "@/lib/cn";

const variants = {
  surface: "border border-border bg-surface",
  service: "border-2 border-border bg-surface backdrop-blur-card",
  project: "overflow-hidden border border-border bg-surface",
  plain: "bg-transparent",
} as const;

export type CardProps = ComponentProps<"article"> & {
  variant?: keyof typeof variants;
  interactive?: boolean;
};

export function Card({
  className,
  variant = "surface",
  interactive = false,
  ...props
}: CardProps) {
  return (
    <article
      className={cn(
        "rounded-card text-foreground",
        variants[variant],
        interactive &&
          "transition-[translate,box-shadow] duration-500 ease-out hover:-translate-y-1 hover:shadow-card-hover",
        className,
      )}
      {...props}
    />
  );
}
