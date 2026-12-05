"use client";

import { useTranslations } from "next-intl";
import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export function ContactForm() {
  const t = useTranslations("Contact.form");
  const [status, setStatus] = useState("");
  const recipientEmail = "hello@kintech.agency";

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const subject = encodeURIComponent(t("emailSubject", { name }));
    const body = encodeURIComponent(
      `${t("emailName")}: ${name}\n${t("emailAddress")}: ${email}\n\n${message}`,
    );

    setStatus(t("openingEmail"));
    window.location.href = `mailto:${recipientEmail}?subject=${subject}&body=${body}`;
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5">
      <Input
        name="name"
        label={t("name")}
        placeholder={t("namePlaceholder")}
        autoComplete="name"
        required
        minLength={2}
        fieldClassName="[&_label]:text-ink"
        className="border-border bg-background text-foreground"
      />
      <Input
        name="email"
        type="email"
        label={t("email")}
        placeholder={t("emailPlaceholder")}
        autoComplete="email"
        required
        fieldClassName="[&_label]:text-ink"
        className="border-border bg-background text-foreground"
      />
      <Textarea
        name="message"
        label={t("message")}
        placeholder={t("messagePlaceholder")}
        required
        minLength={20}
        rows={6}
        fieldClassName="[&_label]:text-ink"
        className="min-h-44 border-border bg-background text-foreground"
      />
      <div className="flex flex-wrap items-center gap-5 pt-1">
        <Button type="submit" className="rounded-pill">
          {t("submit")}
        </Button>
        <p aria-live="polite" className="font-sans text-sm text-muted">
          {status}
        </p>
      </div>
    </form>
  );
}
