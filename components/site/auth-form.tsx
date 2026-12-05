"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { useState, type FormEvent } from "react";

import { ICONS } from "@/lib/constants";
import { Link } from "@/i18n/navigation";

type AuthFormProps = {
  mode: "signIn" | "signUp";
};

export function AuthForm({ mode }: AuthFormProps) {
  const t = useTranslations("Auth");
  const [showPassword, setShowPassword] = useState(false);
  const [status, setStatus] = useState("");
  const isSignUp = mode === "signUp";

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;

    if (!form.reportValidity()) {
      return;
    }

    if (isSignUp) {
      const data = new FormData(form);
      if (data.get("password") !== data.get("confirmPassword")) {
        setStatus(t("passwordMismatch"));
        return;
      }
    }

    setStatus(t("secureProviderNotice"));
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full rounded-card border border-border bg-surface p-6 shadow-card sm:p-9"
    >
      <h1 className="font-display text-h4 text-foreground sm:text-h3">
        {isSignUp ? t("signUpTitle") : t("signInTitle")}
        <span className="ml-2 text-accent">::</span>
      </h1>
      <p className="mt-4 max-w-xl font-sans text-body text-muted">
        {isSignUp ? t("signUpIntro") : t("signInIntro")}
      </p>

      <div className="mt-8 grid grid-cols-1 gap-4">
        <label className="grid min-w-0 gap-2 font-sans text-sm text-muted">
          <span>{t("email")}</span>
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder={t("emailPlaceholder")}
            className="h-14 w-full rounded-pill border border-border bg-transparent px-6 text-foreground outline-none transition-colors placeholder:text-muted/70 focus:border-accent"
          />
        </label>
        <label className="grid min-w-0 gap-2 font-sans text-sm text-muted">
          <span>{t("password")}</span>
          <span className="relative">
            <input
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete={isSignUp ? "new-password" : "current-password"}
              required
              minLength={8}
              placeholder={t("passwordPlaceholder")}
              className="h-14 w-full rounded-pill border border-border bg-transparent px-6 pr-14 text-foreground outline-none transition-colors placeholder:text-muted/70 focus:border-accent"
            />
            <button
              type="button"
              aria-label={showPassword ? t("hidePassword") : t("showPassword")}
              onClick={() => setShowPassword((visible) => !visible)}
              className="absolute right-4 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-full text-muted hover:text-accent focus-visible:outline-2 focus-visible:outline-accent"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none">
                <path
                  d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <circle cx="12" cy="12" r="2.5" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </button>
          </span>
        </label>
        {isSignUp ? (
          <label className="grid min-w-0 gap-2 font-sans text-sm text-muted">
            <span>{t("confirmPassword")}</span>
            <input
              name="confirmPassword"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              required
              minLength={8}
              placeholder={t("confirmPasswordPlaceholder")}
              className="h-14 w-full rounded-pill border border-border bg-transparent px-6 text-foreground outline-none transition-colors placeholder:text-muted/70 focus:border-accent"
            />
          </label>
        ) : null}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 font-sans text-xs text-muted">
        {isSignUp ? (
          <div className="flex items-center gap-2">
            <input id="auth-terms" type="checkbox" required className="accent-accent" />
            <label htmlFor="auth-terms">
              {t("termsPrefix")} {" "}
              <Link
                href="/privacy"
                className="text-foreground underline decoration-accent underline-offset-4"
              >
                {t("termsLink")}
              </Link>
            </label>
          </div>
        ) : (
          <a
            href="mailto:hello@kintech.agency?subject=Password%20access%20help"
            className="ml-auto transition-colors hover:text-accent"
          >
            {t("forgotPassword")}
          </a>
        )}
      </div>

      <div className="my-6 flex items-center gap-4 font-sans text-xs text-muted">
        <span className="h-px flex-1 bg-border" />
        {t("orContinue")}
        <span className="h-px flex-1 bg-border" />
      </div>

      <button
        type="button"
        onClick={() => setStatus(t("googleProviderNotice"))}
        className="flex min-h-14 w-full items-center justify-center gap-3 rounded-pill border border-border font-sans text-sm text-muted transition-colors hover:border-accent hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        <Image
          src={ICONS.google}
          alt=""
          width={24}
          height={24}
        />
        {t("withGoogle")}
      </button>

      <button
        type="submit"
        className="pressable mx-auto mt-7 flex min-h-14 min-w-52 items-center justify-center rounded-pill bg-accent px-8 font-sans font-medium text-background hover:-translate-y-0.5 hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        {isSignUp ? t("signUp") : t("signIn")}
      </button>

      <p aria-live="polite" className="mt-4 text-center font-sans text-xs text-accent">
        {status}
      </p>
      <p className="mt-5 text-center font-sans text-xs text-muted">
        {isSignUp ? t("hasAccount") : t("noAccount")} {" "}
        <Link
          href={isSignUp ? "/sign-in" : "/sign-up"}
          className="text-foreground underline decoration-accent underline-offset-4"
        >
          {isSignUp ? t("signIn") : t("signUp")}
        </Link>
      </p>
    </form>
  );
}
