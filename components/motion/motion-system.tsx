"use client";

import {
  AnimatePresence,
  domAnimation,
  LazyMotion,
  m,
  MotionConfig,
  useInView,
  useReducedMotion,
} from "framer-motion";
import { useLenis } from "lenis/react";
import type { ReactNode } from "react";
import { createContext, useContext, useEffect, useRef, useState } from "react";

import { usePathname } from "@/i18n/navigation";

const ease = [0.22, 1, 0.36, 1] as const;
const enterDuration = 0.48;
const revealDuration = 0.72;

export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user" transition={{ duration: 0.6, ease }}>
        {children}
      </MotionConfig>
    </LazyMotion>
  );
}

export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const lenis = useLenis();
  const reduceMotion = useReducedMotion();
  const previousPathname = useRef(pathname);
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setHasMounted(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (previousPathname.current === pathname) {
      return;
    }

    previousPathname.current = pathname;

    if (!lenis) {
      return;
    }

    const lenisInstance = lenis;
    const hash = window.location.hash;
    const targetId = hash ? decodeURIComponent(hash.slice(1)) : "";
    const startedAt = performance.now();
    let frame = 0;
    let cancelled = false;

    // The previous page is still mounted while it exits, so a hash target on
    // the next page may not exist yet. Poll briefly until it does, then let
    // Lenis position it. Routes without a target still reset to the top.
    function settleScroll() {
      if (cancelled) {
        return;
      }

      if (targetId) {
        const target = document.getElementById(targetId);

        if (target) {
          // The new page may have changed the document height after Lenis last
          // measured it, so refresh the limit before applying the offset.
          lenisInstance.resize();

          // Reveal and page-enter animations use transforms, so the target's
          // current visual position can differ from its settled position.
          // Measure that displacement and compensate for it, otherwise an
          // anchor inside an entering card lands a few pixels off.
          const translateY = (() => {
            let total = 0;
            let element: HTMLElement | null = target;

            while (element) {
              const transform = window.getComputedStyle(element).transform;

              if (transform && transform !== "none") {
                const matrix = new DOMMatrixReadOnly(transform);
                total += matrix.m42;
              }

              element = element.parentElement;
            }

            return total;
          })();

          // Lenis already honours an element's scroll-margin. Only add the
          // header offset for anchors that do not define their own margin.
          const scrollMargin =
            Number.parseFloat(getComputedStyle(target).scrollMarginTop) || 0;

          lenisInstance.scrollTo(target, {
            offset: (scrollMargin > 0 ? 0 : -88) - translateY,
            immediate: true,
          });
          return;
        }

        if (performance.now() - startedAt < 900) {
          frame = requestAnimationFrame(settleScroll);
          return;
        }
      }

      lenisInstance.scrollTo(0, { immediate: true });
    }

    frame = requestAnimationFrame(settleScroll);

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
    };
  }, [lenis, pathname]);

  return (
    <AnimatePresence mode="wait">
      <m.div
        key={pathname}
        data-page-transition
        initial={
          reduceMotion || !hasMounted ? false : { opacity: 0, y: 10 }
        }
        animate={{ opacity: 1, y: 0 }}
        exit={
          reduceMotion
            ? undefined
            : {
                opacity: 0,
                y: -6,
                transition: { duration: 0.2, ease: "easeIn" },
              }
        }
        transition={{ duration: reduceMotion ? 0 : enterDuration, ease }}
      >
        {children}
      </m.div>
    </AnimatePresence>
  );
}

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
  distance?: number;
  amount?: number;
};

export function Reveal({
  children,
  className,
  delay = 0,
  direction = "up",
  distance = 24,
  amount = 0.12,
}: RevealProps) {
  const reduceMotion = useReducedMotion();
  const offsets = {
    up: { x: 0, y: distance },
    down: { x: 0, y: -distance },
    left: { x: distance, y: 0 },
    right: { x: -distance, y: 0 },
    none: { x: 0, y: 0 },
  };

  return (
    <m.div
      data-reveal
      className={className}
      initial={reduceMotion ? false : { opacity: 0, ...offsets[direction] }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{
        delay: reduceMotion ? 0 : delay,
        duration: reduceMotion ? 0 : revealDuration,
        ease,
      }}
    >
      {children}
    </m.div>
  );
}

type StaggerProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  stagger?: number;
  amount?: number;
};

type StaggerContextValue = {
  visible: boolean;
  delay: number;
  stagger: number;
};

const StaggerContext = createContext<StaggerContextValue | null>(null);

export function Stagger({
  children,
  className,
  delay = 0,
  stagger = 0.08,
  amount = 0.12,
}: StaggerProps) {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount });
  const visible = reduceMotion || isInView;

  return (
    <StaggerContext.Provider value={{ visible, delay, stagger }}>
      <div ref={ref} data-stagger className={className}>
        {children}
      </div>
    </StaggerContext.Provider>
  );
}

export function StaggerItem({
  children,
  className,
  index = 0,
  distance = 18,
}: {
  children: ReactNode;
  className?: string;
  index?: number;
  distance?: number;
}) {
  const reduceMotion = useReducedMotion();
  const context = useContext(StaggerContext);
  const visible = reduceMotion || (context?.visible ?? true);
  const delay = context ? context.delay + index * context.stagger : 0;

  return (
    <m.div
      data-stagger-item
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: distance }}
      animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: distance }}
      transition={{
        delay: reduceMotion ? 0 : delay,
        duration: reduceMotion ? 0 : 0.62,
        ease,
      }}
    >
      {children}
    </m.div>
  );
}

export function Float({
  children,
  className,
  distance = 6,
  duration = 8,
}: {
  children: ReactNode;
  className?: string;
  distance?: number;
  duration?: number;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <m.div
      className={className}
      animate={reduceMotion ? undefined : { y: [0, -distance, 0] }}
      transition={{ duration, ease: "easeInOut", repeat: Infinity }}
    >
      {children}
    </m.div>
  );
}

export function HoverLift({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <m.div
      className={className}
      whileHover={reduceMotion ? undefined : { y: -5 }}
      whileTap={reduceMotion ? undefined : { scale: 0.995 }}
      transition={{ type: "spring", stiffness: 260, damping: 30, mass: 0.8 }}
    >
      {children}
    </m.div>
  );
}

export function MotionGraphic({
  className = "",
  compact = false,
}: {
  className?: string;
  compact?: boolean;
}) {
  const reduceMotion = useReducedMotion();
  const size = compact ? "size-56" : "size-[28rem]";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute isolate -z-10 ${size} ${className}`}
    >
      <m.div
        className="absolute inset-0 rounded-full border border-accent/15"
        animate={reduceMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 42, ease: "linear", repeat: Infinity }}
      >
        <span className="absolute left-1/2 top-0 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_24px_rgba(198,255,61,0.75)]" />
        <span className="absolute bottom-[12%] left-[9%] size-2 rounded-full bg-foreground/70" />
      </m.div>
      <m.div
        className="absolute inset-[15%] rounded-full border border-dashed border-border/80"
        animate={reduceMotion ? undefined : { rotate: -360 }}
        transition={{ duration: 32, ease: "linear", repeat: Infinity }}
      >
        <span className="absolute right-[4%] top-[28%] size-2.5 rounded-full bg-accent" />
      </m.div>
      <m.div
        className="absolute inset-[28%] rounded-full bg-[radial-gradient(circle,rgba(198,255,61,0.16),rgba(16,48,43,0.03)_65%,transparent_72%)] blur-sm"
        animate={
          reduceMotion
            ? undefined
            : { scale: [0.97, 1.04, 0.97], opacity: [0.5, 0.85, 0.5] }
        }
        transition={{ duration: 6.5, ease: "easeInOut", repeat: Infinity }}
      />
      <span className="absolute left-[8%] top-[24%] h-px w-[28%] origin-left bg-gradient-to-r from-transparent to-accent/70" />
      <span className="absolute bottom-[20%] right-[4%] h-px w-[34%] origin-right bg-gradient-to-l from-transparent to-accent/70" />
    </div>
  );
}
