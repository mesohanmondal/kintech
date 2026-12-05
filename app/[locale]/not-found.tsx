import Image from "next/image";
import { getTranslations } from "next-intl/server";

import { WordReveal } from "@/components/motion/word-reveal";
import { Container } from "@/components/ui/container";
import { Link } from "@/i18n/navigation";
import { ICONS, ILLUSTRATIONS } from "@/lib/constants";

export default async function NotFound() {
  const t = await getTranslations("NotFound");

  return (
    <main id="main-content">
      <section className="relative isolate min-h-[calc(100svh-5rem)] overflow-hidden py-12">
        <Container className="relative flex min-h-[42rem] flex-col items-center justify-center text-center">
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
            alt={t("imageAlt")}
            width={330}
            height={495}
            preload
            className="mt-8 h-auto w-56 sm:w-72"
          />
          <h1 className="mt-4 font-display text-h3 text-foreground">
            <WordReveal segments={[{ text: t("title") }]} delay={80} />
          </h1>
          <p className="mt-3 max-w-lg font-sans text-body text-muted">
            {t("description")}
          </p>
          <Link
            href="/"
            className="pressable mt-7 inline-flex min-h-12 items-center rounded-pill bg-accent px-7 font-sans font-medium text-background hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {t("backHome")}
          </Link>
        </Container>
      </section>
    </main>
  );
}
