import { Fragment, type CSSProperties } from "react";

import { cn } from "@/lib/cn";

export type WordRevealSegment = {
  text: string;
  className?: string;
};

type WordRevealProps = {
  segments: readonly WordRevealSegment[];
  className?: string;
  delay?: number;
};

/**
 * Splits a heading into words and reveals them with a small CSS-only stagger.
 * It renders on the server, so the heading never depends on hydration to appear.
 */
export function WordReveal({
  segments,
  className,
  delay = 0,
}: WordRevealProps) {
  const words = segments.flatMap((segment) =>
    segment.text
      .split(/\s+/)
      .filter(Boolean)
      .map((word) => ({ text: word, className: segment.className })),
  );

  if (words.length === 0) {
    return null;
  }

  return (
    <span className={className}>
      {words.map((word, index) => (
        <Fragment key={`${word.text}-${index}`}>
          <span className="reveal-word-wrap">
            <span
              className={cn("reveal-word", word.className)}
              style={
                {
                  "--word-index": index,
                  "--word-delay": `${delay}ms`,
                } as CSSProperties
              }
            >
              {word.text}
            </span>
          </span>
          {index < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </span>
  );
}
