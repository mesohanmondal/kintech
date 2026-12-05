"use client";

import {
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";

import { cn } from "@/lib/cn";

export type TabItem = {
  value: string;
  label: ReactNode;
  content: ReactNode;
  disabled?: boolean;
};

export type TabsProps = {
  items: TabItem[];
  label: string;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  className?: string;
};

export function Tabs({
  items,
  label,
  value,
  defaultValue,
  onValueChange,
  className,
}: TabsProps) {
  const id = useId();
  const firstEnabled = items.find((item) => !item.disabled)?.value;
  const [internalValue, setInternalValue] = useState(
    defaultValue ?? firstEnabled ?? "",
  );
  const selectedValue = value ?? internalValue;
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  function select(nextValue: string) {
    if (value === undefined) {
      setInternalValue(nextValue);
    }
    onValueChange?.(nextValue);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const enabledIndexes = items
      .map((item, itemIndex) => (item.disabled ? -1 : itemIndex))
      .filter((itemIndex) => itemIndex >= 0);
    const position = enabledIndexes.indexOf(index);
    let nextIndex: number | undefined;

    if (event.key === "ArrowRight") {
      nextIndex = enabledIndexes[(position + 1) % enabledIndexes.length];
    } else if (event.key === "ArrowLeft") {
      nextIndex =
        enabledIndexes[(position - 1 + enabledIndexes.length) % enabledIndexes.length];
    } else if (event.key === "Home") {
      nextIndex = enabledIndexes[0];
    } else if (event.key === "End") {
      nextIndex = enabledIndexes.at(-1);
    }

    if (nextIndex === undefined) {
      return;
    }

    event.preventDefault();
    const nextItem = items[nextIndex];
    if (nextItem) {
      select(nextItem.value);
      tabRefs.current[nextIndex]?.focus();
    }
  }

  const selectedItem = items.find((item) => item.value === selectedValue);

  return (
    <div className={cn("grid gap-8", className)}>
      <div
        role="tablist"
        aria-label={label}
        className="flex max-w-full gap-3 overflow-x-auto pb-1"
      >
        {items.map((item, index) => {
          const selected = item.value === selectedValue;

          return (
            <button
              key={item.value}
              ref={(node) => {
                tabRefs.current[index] = node;
              }}
              id={`${id}-tab-${index}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`${id}-panel-${index}`}
              tabIndex={selected ? 0 : -1}
              disabled={item.disabled}
              onClick={() => select(item.value)}
              onKeyDown={(event) => handleKeyDown(event, index)}
              className={cn(
                "min-h-12 shrink-0 rounded-pill border-1.5 px-6 font-sans text-body-sm font-medium transition-colors disabled:opacity-50",
                selected
                  ? "border-accent bg-accent text-background"
                  : "border-border bg-surface text-foreground hover:border-accent",
              )}
            >
              {item.label}
            </button>
          );
        })}
      </div>
      {selectedItem ? (
        <div
          id={`${id}-panel-${items.indexOf(selectedItem)}`}
          role="tabpanel"
          aria-labelledby={`${id}-tab-${items.indexOf(selectedItem)}`}
        >
          {selectedItem.content}
        </div>
      ) : null}
    </div>
  );
}
