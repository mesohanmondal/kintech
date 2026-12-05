import type { ElementType, ReactNode } from "react";

import { cn } from "@/lib/cn";

export type SectionHeadingProps = {
  title: ReactNode;
  description?: ReactNode;
  eyebrow?: ReactNode;
  as?: "h1" | "h2" | "h3";
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  title,
  description,
  eyebrow,
  as = "h2",
  align = "left",
  className,
}: SectionHeadingProps) {
  const Heading = as as ElementType;

  return (
    <header
      className={cn(
        "grid gap-4",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow ? (
        <p className="font-sans text-body-sm font-medium text-accent">
          {eyebrow}
        </p>
      ) : null}
      <Heading className="font-display text-h2 text-foreground">{title}</Heading>
      {description ? (
        <p className="max-w-2xl font-sans text-body text-muted">
          {description}
        </p>
      ) : null}
    </header>
  );
}
