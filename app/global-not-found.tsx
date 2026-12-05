import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import {
  comfortaa,
  nunitoSans,
  plusJakartaSans,
  poppins,
} from "@/app/fonts";
import { ICONS, ILLUSTRATIONS } from "@/lib/constants";

import "./globals.css";

export const metadata: Metadata = {
  title: "Page not found | KinTech",
  description: "The page you requested does not exist.",
};

export default function GlobalNotFound() {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${comfortaa.variable} ${poppins.variable} ${plusJakartaSans.variable} ${nunitoSans.variable} antialiased`}
    >
      <body>
        <header className="border-b border-border/40 bg-background">
          <div className="mx-auto flex h-20 max-w-content items-center justify-between px-5 sm:px-8 xl:px-0">
            <Link href="/" aria-label="KinTech home" className="flex items-center gap-2">
              <Image src="/icon.png" alt="" width={40} height={40} className="size-10" />
              <span className="font-display text-2xl font-bold text-accent">KinTech</span>
            </Link>
            <Link
              href="/"
              className="inline-flex min-h-11 items-center rounded-pill bg-accent px-6 font-sans text-sm font-medium text-background"
            >
              Back to Home
            </Link>
          </div>
        </header>
        <main id="main-content">
          <section className="relative isolate min-h-[calc(100svh-5rem)] overflow-hidden py-12">
            <div className="relative mx-auto flex min-h-[42rem] max-w-content flex-col items-center justify-center px-5 text-center sm:px-8 xl:px-0">
              <Image
                src={ICONS.confettiLeft}
                alt=""
                width={130}
                height={93}
                className="absolute left-[4%] top-[24%] hidden sm:block"
              />
              <Image
                src={ICONS.confettiRight}
                alt=""
                width={133}
                height={85}
                className="absolute right-[4%] top-[20%] hidden sm:block"
              />
              <Image
                src={ICONS.numerals}
                alt="404"
                width={728}
                height={244}
                className="absolute left-1/2 top-[34%] -z-10 h-auto w-[92%] max-w-4xl -translate-x-1/2 -translate-y-1/2"
              />
              <Image
                src={ICONS.groundShadow}
                alt=""
                width={986}
                height={170}
                className="absolute bottom-[17%] left-1/2 -z-10 h-auto w-[90%] max-w-5xl -translate-x-1/2 opacity-80"
              />
              <Image
                src={ILLUSTRATIONS["404"]}
                alt="A puzzled KinTech designer sitting beneath a 404 message"
                width={330}
                height={495}
                preload
                className="mt-8 h-auto w-56 sm:w-72"
              />
              <h1 className="mt-4 font-display text-h3 text-foreground">
                This page wandered off
              </h1>
              <p className="mt-3 max-w-lg font-sans text-body text-muted">
                The address may have changed, or the page no longer exists.
              </p>
              <Link
                href="/"
                className="mt-7 inline-flex min-h-12 items-center rounded-pill bg-accent px-7 font-sans font-medium text-background"
              >
                Back to Home
              </Link>
            </div>
          </section>
        </main>
      </body>
    </html>
  );
}
