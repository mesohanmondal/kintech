import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { AuthScreen } from "@/components/site/auth-screen";
import type { AppLocale } from "@/i18n/routing";
import { localizedMetadata } from "@/lib/metadata";

type SignInPageProps = {
  params: Promise<{ locale: AppLocale }>;
};

export async function generateMetadata({
  params,
}: SignInPageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata.signIn" });

  return {
    ...localizedMetadata({
      path: "/sign-in",
      title: t("title"),
      description: t("description"),
    }),
    robots: { index: false, follow: false },
  };
}

export default async function SignInPage({ params }: SignInPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <AuthScreen mode="signIn" />;
}
