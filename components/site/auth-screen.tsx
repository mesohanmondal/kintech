import Image from "next/image";
import { getTranslations } from "next-intl/server";

import {
  Float,
  MotionGraphic,
  Reveal,
} from "@/components/motion/motion-system";
import { AuthForm } from "@/components/site/auth-form";
import { Container } from "@/components/ui/container";
import { ILLUSTRATIONS } from "@/lib/constants";

export async function AuthScreen({ mode }: { mode: "signIn" | "signUp" }) {
  const t = await getTranslations("Auth");

  return (
    <main id="main-content">
      <section className="py-12 sm:py-16 lg:min-h-[calc(100svh-5rem)]">
        <Container
          gutter="tight"
          className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[0.8fr_1.2fr]"
        >
          <Reveal className="relative hidden min-h-[40rem] min-w-0 lg:block" direction="right">
            <MotionGraphic className="left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-70" />
            <Float className="absolute inset-0" distance={10}>
              <Image
                src={ILLUSTRATIONS.cta}
                alt={t("imageAlt")}
                fill
                sizes="38vw"
                className="object-contain"
              />
            </Float>
          </Reveal>
          <Reveal className="mx-auto w-full min-w-0 max-w-2xl" direction="left" delay={0.08}>
            <AuthForm mode={mode} />
          </Reveal>
        </Container>
      </section>
    </main>
  );
}
