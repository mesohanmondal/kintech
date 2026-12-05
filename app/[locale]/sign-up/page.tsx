import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { AuthScreen } from "@/components/site/auth-screen";
import type { AppLocale } from "@/i18n/routing";
import { localizedMetadata } from "@/lib/metadata";

type SignUpPageProps = {
  params: Promise<{ locale: AppLocale }>;
};

export async function generateMetadata({
  params,
}: SignUpPageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata.signUp" });

  return {
    ...localizedMetadata({
      path: "/sign-up",
      title: t("title"),
      description: t("description"),
    }),
    robots: { index: false, follow: false },
  };
}

export default async function SignUpPage({ params }: SignUpPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <AuthScreen mode="signUp" />;
}
