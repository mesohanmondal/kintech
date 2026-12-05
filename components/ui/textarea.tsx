import { useId, type ComponentProps, type ReactNode } from "react";

import { cn } from "@/lib/cn";

import { Field } from "./field";

export type TextareaProps = ComponentProps<"textarea"> & {
  label?: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  fieldClassName?: string;
};

export function Textarea({
  id,
  label,
  hint,
  error,
  fieldClassName,
  className,
  "aria-describedby": ariaDescribedBy,
  ...props
}: TextareaProps) {
  const generatedId = useId();
  const textareaId = id ?? generatedId;
  const descriptionId = error
    ? `${textareaId}-error`
    : hint
      ? `${textareaId}-hint`
      : undefined;

  return (
    <Field
      id={textareaId}
      label={label}
      hint={hint}
      error={error}
      className={fieldClassName}
    >
      <textarea
        id={textareaId}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={
          [ariaDescribedBy, descriptionId].filter(Boolean).join(" ") || undefined
        }
        className={cn(
          "min-h-32 w-full resize-y rounded-card border-1.5 border-border bg-background px-6 py-4 font-sans text-body text-foreground placeholder:text-muted focus-visible:border-accent focus-visible:outline-none",
          className,
        )}
        {...props}
      />
    </Field>
  );
}
