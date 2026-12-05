import type { ComponentProps } from "react";

import { cn } from "@/lib/cn";

const variants = {
  primary:
    "bg-accent text-background hover:bg-accent-hover border border-transparent",
  secondary:
    "border-1.5 border-border bg-background text-foreground hover:bg-surface",
  tertiary:
    "border border-transparent bg-transparent text-foreground hover:text-accent",
} as const;

const sizes = {
  default: "h-14 px-8",
  compact: "h-12 px-6 text-base leading-6",
  icon: "size-14 p-2",
} as const;

export type ButtonProps = ComponentProps<"button"> & {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
};

export function Button({
  className,
  variant = "primary",
  size = "default",
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex shrink-0 items-center justify-center gap-3 rounded-card font-display text-h6 transition-[transform,translate,scale,background-color,border-color,color,box-shadow] duration-300 ease-out active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50",
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    />
  );
}
