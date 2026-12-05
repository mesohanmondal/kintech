"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";

import { cn } from "@/lib/cn";

export type ModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  closeLabel: string;
  children: ReactNode;
  title?: ReactNode;
  description?: ReactNode;
  className?: string;
};

export function Modal({
  open,
  onOpenChange,
  closeLabel,
  children,
  title,
  description,
  className,
}: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const descriptionId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={title ? titleId : undefined}
      aria-describedby={description ? descriptionId : undefined}
      onCancel={(event) => {
        event.preventDefault();
        onOpenChange(false);
      }}
      onClose={() => onOpenChange(false)}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onOpenChange(false);
        }
      }}
      className="m-auto w-[calc(100%-2.5rem)] max-w-2xl bg-transparent p-0 text-foreground"
    >
      <section
        className={cn(
          "relative rounded-card border-2 border-border bg-surface p-8 shadow-card-hover",
          className,
        )}
      >
        <button
          type="button"
          aria-label={closeLabel}
          onClick={() => onOpenChange(false)}
          className="absolute right-5 top-5 grid size-11 place-items-center rounded-pill border-1.5 border-border text-muted transition-colors hover:border-accent hover:text-accent"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none">
            <path
              d="m6 6 12 12M18 6 6 18"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </button>
        {title ? (
          <h2 id={titleId} className="pr-14 font-display text-h4">
            {title}
          </h2>
        ) : null}
        {description ? (
          <p id={descriptionId} className="mt-3 pr-14 font-sans text-body text-muted">
            {description}
          </p>
        ) : null}
        <div className={cn(Boolean(title || description) && "mt-8")}>
          {children}
        </div>
      </section>
    </dialog>
  );
}
