import en from "@/messages/en.json";

import type { AppLocale } from "./routing";

export type AppMessages = typeof en;

const messageLoaders = {
  en: () => import("@/messages/en.json").then((module) => module.default),
} satisfies Record<AppLocale, () => Promise<AppMessages>>;

export function loadMessages(locale: AppLocale) {
  return messageLoaders[locale]();
}
