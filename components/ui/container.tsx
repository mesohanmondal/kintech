import type { ComponentProps } from "react";

import { cn } from "@/lib/cn";

export type ContainerProps = ComponentProps<"div"> & {
  /** Use a slimmer gutter on small screens where the default one is too narrow. */
  gutter?: "default" | "tight";
};

export function Container({
  className,
  gutter = "default",
  ...props
}: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto max-w-container",
        gutter === "tight"
          ? "w-[calc(100%-1rem)] sm:w-[calc(100%-5rem)]"
          : "w-[calc(100%-5rem)]",
        className,
      )}
      {...props}
    />
  );
}
