import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

export type FieldProps = {
  children: ReactNode;
  id: string;
  label?: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  className?: string;
};

export function Field({
  children,
  id,
  label,
  hint,
  error,
  className,
}: FieldProps) {
  return (
    <div className={cn("grid gap-2", className)}>
      {label ? (
        <label htmlFor={id} className="font-sans text-body-sm text-foreground">
          {label}
        </label>
      ) : null}
      {children}
      {error ? (
        <p
          id={`${id}-error`}
          role="alert"
          className="font-sans text-body-sm text-foreground"
        >
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="font-sans text-body-sm text-muted">
          {hint}
        </p>
      ) : null}
    </div>
  );
}
