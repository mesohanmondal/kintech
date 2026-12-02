"use client";

import Image from "next/image";
import {
  AnimatePresence,
  m,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "framer-motion";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";

import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import { mainNavigation } from "@/lib/site-data";

const navItems = mainNavigation;

export function SiteHeader() {
  const t = useTranslations("Nav");
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const reduceMotion = useReducedMotion();
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 24);
  });

  useEffect(() => {
    if (!menuOpen) {
      return;
    }

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    }

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  function isActive(href: string) {
    if (href === "/") {
      return pathname === "/";
    }

    if (href === "/portfolio" && pathname.startsWith("/project")) {
      return true;
    }

    return pathname.startsWith(href);
  }

  return (
    <m.header
      initial={reduceMotion ? false : { y: -18, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: reduceMotion ? 0 : 0.55 }}
      className={cn(
        "sticky top-0 z-50 border-b backdrop-blur-xl transition-[background-color,border-color,box-shadow] duration-300",
        scrolled
          ? "border-border/80 bg-background/95 shadow-[0_12px_40px_rgba(0,0,0,0.22)]"
          : "border-border/40 bg-background/80",
      )}
    >
      <div className="mx-auto flex h-20 max-w-content items-center justify-between px-5 sm:px-8 xl:px-0">
        <Link
          href="/"
          aria-label={t("homeLabel")}
          className="shrink-0 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          onClick={() => setMenuOpen(false)}
        >
          <span className="flex items-center gap-2">
            <Image
              src="/icon.png"
              alt=""
              width={40}
              height={40}
              priority
              className="size-10"
            />
            <span className="font-display text-xl font-bold text-accent tracking-tight">
              Kintech
            </span>
          </span>
        </Link>

        <nav aria-label={t("primaryLabel")} className="hidden items-center gap-8 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.key}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={cn(
                "relative py-2 font-sans text-sm transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent",
                isActive(item.href) ? "text-foreground" : "text-muted",
              )}
            >
              {item.label}
              {!isActive(item.href) ? (
                <m.span
                  className="absolute -bottom-px left-1/2 -translate-x-1/2 h-px bg-accent/60 origin-left"
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ type: "spring", stiffness: 300, damping: 25 }}
                />
              ) : null}
              {isActive(item.href) ? (
                <m.span
                  layoutId="primary-navigation-active"
                  className="absolute inset-x-0 -bottom-px h-px bg-accent shadow-[0_0_12px_rgba(198,255,61,0.7)]"
                  transition={{ type: "spring", stiffness: 340, damping: 30 }}
                />
              ) : null}
            </Link>
          ))}
        </nav>

        <Link
          href="/contact"
          className="hidden min-h-11 items-center rounded-pill bg-accent px-6 font-sans text-sm font-medium text-background transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:inline-flex"
        >
          {t("getInTouch")}
        </Link>

        <m.button
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? t("closeMenu") : t("openMenu")}
          onClick={() => setMenuOpen((open) => !open)}
          whileTap={reduceMotion ? undefined : { scale: 0.9 }}
          className="grid size-11 place-items-center rounded-pill border border-border text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent lg:hidden"
        >
          <span className="sr-only">{menuOpen ? t("closeMenu") : t("openMenu")}</span>
          <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none">
            {menuOpen ? (
              <path
                d="m6 6 12 12M18 6 6 18"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            ) : (
              <path
                d="M4 7h16M4 12h16M4 17h16"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            )}
          </svg>
        </m.button>
      </div>

      <AnimatePresence>
        {menuOpen ? (
          <m.div
            id="mobile-navigation"
            initial={reduceMotion ? false : { opacity: 0, y: -12, scaleY: 0.96 }}
            animate={{ opacity: 1, y: 0, scaleY: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -10, scaleY: 0.96 }}
            transition={{ duration: reduceMotion ? 0 : 0.28 }}
            className="absolute inset-x-0 top-full max-h-[calc(100svh-5rem)] origin-top overflow-y-auto border-b border-border px-5 shadow-card backdrop-blur-xl lg:hidden"
          >
            Hello
            <nav aria-label={t("mobileLabel")} className="mx-auto grid max-w-content py-5">
              {navItems.map((item, index) => (
                <m.div
                  key={item.key}
                  initial={reduceMotion ? false : { opacity: 0, x: -14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: reduceMotion ? 0 : index * 0.045 }}
                >
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    onClick={() => setMenuOpen(false)}
                    className={cn(
                      "block border-b border-border/50 py-4 font-display text-lg focus-visible:outline-2 focus-visible:outline-accent",
                      isActive(item.href) ? "text-accent" : "text-foreground",
                    )}
                  >
                    {item.label}
                  </Link>
                </m.div>
              ))}
              <div className="mt-5 flex items-center">
                <Link
                  href="/contact"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex min-h-11 flex-1 items-center justify-center rounded-pill bg-accent px-5 font-sans text-sm font-medium text-background"
                >
                  {t("getInTouch")}
                </Link>
              </div>
            </nav>
          </m.div>
        ) : null}
      </AnimatePresence>
    </m.header>
  );
}
