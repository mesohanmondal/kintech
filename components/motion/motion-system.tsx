"use client";

import {
  AnimatePresence,
  domAnimation,
  LazyMotion,
  m,
  MotionConfig,
  useReducedMotion,
  useInView,
} from "framer-motion";
import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/cn";
import { usePathname } from "@/i18n/navigation";

const ease = [0.22, 1, 0.36, 1] as const;

export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user" transition={{ duration: 0.65, ease }}>
        {children}
      </MotionConfig>
    </LazyMotion>
  );
}

export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();

  return (
    <AnimatePresence mode="wait" initial={false}>
      <m.div
        key={pathname}
        initial={reduceMotion ? false : { opacity: 0, y: 24, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={
          reduceMotion
            ? undefined
            : { opacity: 0, y: -16, scale: 0.99, transition: { duration: 0.3 } }
        }
        transition={{
          duration: reduceMotion ? 0 : 0.55,
          ease,
        }}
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
  distance = 40,
  amount = 0.08,
}: RevealProps) {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [hasMounted, setHasMounted] = useState(false);
  const isInView = useInView(ref, { once: false, amount });

  useEffect(() => {
    const timer = setTimeout(() => {
      setHasMounted(true);
    }, reduceMotion ? 0 : 150 + delay * 1000);
    return () => clearTimeout(timer);
  }, [reduceMotion, delay]);

  const offsets = {
    up: { x: 0, y: distance },
    down: { x: 0, y: -distance },
    left: { x: distance, y: 0 },
    right: { x: -distance, y: 0 },
    none: { x: 0, y: 0 },
  };

  const cssMap = {
    up: "fade-in-up",
    down: "fade-in-down",
    left: "fade-in-left",
    right: "fade-in-right",
    none: "fade-in-up",
  };

  const start = offsets[direction];
  const shouldShow = reduceMotion || hasMounted || isInView;

  return (
    <m.div
      ref={ref}
      className={cn(cssMap[direction], className)}
      initial={reduceMotion ? false : { opacity: 0, ...start }}
      animate={
        shouldShow
          ? { opacity: 1, x: 0, y: 0 }
          : { opacity: 0, ...start }
      }
      whileInView={
        reduceMotion
          ? undefined
          : { opacity: 1, x: 0, y: 0 }
      }
      viewport={{ amount }}
      transition={{
        delay: reduceMotion ? 0 : delay,
        duration: reduceMotion ? 0 : 0.8,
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

export function Stagger({
  children,
  className,
  delay = 0,
  stagger = 0.1,
  amount = 0.1,
}: StaggerProps) {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [hasMounted, setHasMounted] = useState(false);
  const isInView = useInView(ref, { once: false, amount });

  useEffect(() => {
    const timer = setTimeout(() => {
      setHasMounted(true);
    }, reduceMotion ? 0 : 150 + delay * 1000);
    return () => clearTimeout(timer);
  }, [reduceMotion, delay]);

  return (
    <m.div
      ref={ref}
      className={className}
      initial={reduceMotion ? false : "hidden"}
      animate={
        reduceMotion || hasMounted || isInView ? "visible" : "hidden"
      }
      variants={{
        hidden: {},
        visible: {
          transition: {
            delayChildren: reduceMotion ? 0 : delay,
            staggerChildren: reduceMotion ? 0 : stagger,
          },
        },
      }}
    >
      {children}
    </m.div>
  );
}

export function StaggerItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setHasMounted(true);
    }, reduceMotion ? 0 : 100);
    return () => clearTimeout(timer);
  }, [reduceMotion]);

  return (
    <m.div
      className={className}
      variants={{
        hidden: { opacity: 0, y: 24, scale: 0.985 },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration: reduceMotion ? 0 : 0.7, ease },
        },
      }}
      initial={reduceMotion ? false : "hidden"}
      animate={reduceMotion || hasMounted ? "visible" : "hidden"}
    >
      {children}
    </m.div>
  );
}

export function Float({
  children,
  className,
  distance = 10,
  duration = 6,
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
      animate={
        reduceMotion
          ? undefined
          : { y: [0, -distance, 0], rotate: [0, 0.5, 0] }
      }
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
      whileHover={reduceMotion ? undefined : { y: -6, scale: 1.01 }}
      whileTap={reduceMotion ? undefined : { scale: 0.985 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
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
        transition={{ duration: 28, ease: "linear", repeat: Infinity }}
      >
        <span className="absolute left-1/2 top-0 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_24px_rgba(198,255,61,0.75)]" />
        <span className="absolute bottom-[12%] left-[9%] size-2 rounded-full bg-foreground/70" />
      </m.div>
      <m.div
        className="absolute inset-[15%] rounded-full border border-dashed border-border/80"
        animate={reduceMotion ? undefined : { rotate: -360 }}
        transition={{ duration: 22, ease: "linear", repeat: Infinity }}
      >
        <span className="absolute right-[4%] top-[28%] size-2.5 rounded-full bg-accent" />
      </m.div>
      <m.div
        className="absolute inset-[28%] rounded-full bg-[radial-gradient(circle,rgba(198,255,61,0.16),rgba(16,48,43,0.03)_65%,transparent_72%)] blur-sm"
        animate={
          reduceMotion
            ? undefined
            : { scale: [0.92, 1.08, 0.92], opacity: [0.55, 0.9, 0.55] }
        }
        transition={{ duration: 4.8, ease: "easeInOut", repeat: Infinity }}
      />
      <m.span
        className="absolute left-[8%] top-[24%] h-px w-[28%] origin-left bg-gradient-to-r from-transparent to-accent/70"
        animate={reduceMotion ? undefined : { scaleX: [0.35, 1, 0.35], opacity: [0.2, 0.8, 0.2] }}
        transition={{ duration: 3.6, ease: "easeInOut", repeat: Infinity }}
      />
      <m.span
        className="absolute bottom-[20%] right-[4%] h-px w-[34%] origin-right bg-gradient-to-l from-transparent to-accent/70"
        animate={reduceMotion ? undefined : { scaleX: [1, 0.3, 1], opacity: [0.8, 0.2, 0.8] }}
        transition={{ duration: 4.2, ease: "easeInOut", repeat: Infinity }}
      />
    </div>
  );
}
