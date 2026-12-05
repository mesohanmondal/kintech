import { useId, type ComponentProps, type ReactNode } from "react";

import { cn } from "@/lib/cn";

import { Field } from "./field";

export type InputProps = ComponentProps<"input"> & {
  label?: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  fieldClassName?: string;
};

export function Input({
  id,
  label,
  hint,
  error,
  fieldClassName,
  className,
  "aria-describedby": ariaDescribedBy,
  ...props
}: InputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const descriptionId = error
    ? `${inputId}-error`
    : hint
      ? `${inputId}-hint`
      : undefined;

  return (
    <Field
      id={inputId}
      label={label}
      hint={hint}
      error={error}
      className={fieldClassName}
    >
      <input
        id={inputId}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={
          [ariaDescribedBy, descriptionId].filter(Boolean).join(" ") || undefined
        }
        className={cn(
          "h-14 w-full rounded-card border-1.5 border-border bg-background px-6 font-sans text-body text-foreground placeholder:text-muted focus-visible:border-accent focus-visible:outline-none",
          className,
        )}
        {...props}
      />
    </Field>
  );
}
