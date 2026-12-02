"use client";

import Lenis from "lenis";
import { useEffect, useRef } from "react";

export function LenisScroll({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  const lenisRef = useRef<Lenis | null>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion) {
      return;
    }

    const lenis = new Lenis({
      wrapper: window,
      content: document.documentElement,
      duration: 1.2,
      easing: (t: number) => 1 - Math.pow(1 - t, 3),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      syncTouch: false,
      touchMultiplier: 2,
      wheelMultiplier: 1,
      infinite: false,
      autoRaf: false,
    });

    // Disable CSS smooth-scroll to let Lenis handle scrolling
    document.documentElement.style.scrollBehavior = "auto";

    lenisRef.current = lenis;

    function raf(time: number) {
      lenis.raf(time);
      rafRef.current = requestAnimationFrame(raf);
    }

    rafRef.current = requestAnimationFrame(raf);

    // Handle anchor link clicks for smooth scroll
    function handleClick(event: MouseEvent) {
      const link = (event.target as HTMLElement).closest('a[href^="#"]');
      if (!link) return;

      const href = link.getAttribute("href");
      if (!href || href === "#") return;

      event.preventDefault();

      const target = document.querySelector(href);
      if (target) {
        lenis.scrollTo(target, {
          offset: -60,
          duration: 1.2,
          easing: (t: number) => 1 - Math.pow(1 - t, 3),
          lock: false,
        });
      } else if (href.startsWith("#")) {
        lenis.scrollTo(href, {
          offset: -60,
          duration: 1.2,
          easing: (t: number) => 1 - Math.pow(1 - t, 3),
          lock: false,
        });
      }
    }

    document.addEventListener("click", handleClick);

    return () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
      document.documentElement.style.scrollBehavior = "";
      document.removeEventListener("click", handleClick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  return <div className={className}>{children}</div>;
}
