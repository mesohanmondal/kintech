import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

export type AccordionItem = {
  id: string;
  title: ReactNode;
  content: ReactNode;
};

export type AccordionProps = {
  items: AccordionItem[];
  type?: "single" | "multiple";
  className?: string;
};

export function Accordion({
  items,
  type = "single",
  className,
}: AccordionProps) {
  const groupName = type === "single" ? "kintech-accordion" : undefined;

  return (
    <div className={cn("divide-y divide-border", className)}>
      {items.map((item) => (
        <details key={item.id} name={groupName} className="group py-2">
          <summary className="flex min-h-16 list-none items-center justify-between gap-6 rounded-card px-6 font-display text-h6 text-foreground marker:content-none">
            <span>{item.title}</span>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="size-6 shrink-0 text-accent transition-transform group-open:rotate-180"
              fill="none"
            >
              <path
                d="m6 9 6 6 6-6"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </summary>
          <div className="px-6 pb-6 font-sans text-body text-muted">
            {item.content}
          </div>
        </details>
      ))}
    </div>
  );
}
