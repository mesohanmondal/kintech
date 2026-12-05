import { useId, type ComponentProps, type ReactNode } from "react";

import { cn } from "@/lib/cn";

import { Field } from "./field";

export type SelectOption = {
  value: string;
  label: string;
  disabled?: boolean;
};

export type SelectProps = Omit<ComponentProps<"select">, "children"> & {
  options: SelectOption[];
  label?: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  placeholder?: string;
  fieldClassName?: string;
};

export function Select({
  id,
  options,
  label,
  hint,
  error,
  placeholder,
  fieldClassName,
  className,
  "aria-describedby": ariaDescribedBy,
  ...props
}: SelectProps) {
  const generatedId = useId();
  const selectId = id ?? generatedId;
  const descriptionId = error
    ? `${selectId}-error`
    : hint
      ? `${selectId}-hint`
      : undefined;

  return (
    <Field
      id={selectId}
      label={label}
      hint={hint}
      error={error}
      className={fieldClassName}
    >
      <select
        id={selectId}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={
          [ariaDescribedBy, descriptionId].filter(Boolean).join(" ") || undefined
        }
        className={cn(
          "h-14 w-full rounded-card border-1.5 border-border bg-background px-6 font-sans text-body text-foreground focus-visible:border-accent focus-visible:outline-none",
          className,
        )}
        {...props}
      >
        {placeholder ? (
          <option value="" disabled>
            {placeholder}
          </option>
        ) : null}
        {options.map((option) => (
          <option
            key={option.value}
            value={option.value}
            disabled={option.disabled}
          >
            {option.label}
          </option>
        ))}
      </select>
    </Field>
  );
}
