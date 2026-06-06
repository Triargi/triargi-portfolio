"use client";

import { useTranslation } from "@/contexts/LanguageContext";

export function LanguageToggle({ dark = false }: { dark?: boolean }) {
  const { locale, setLocale } = useTranslation();

  return (
    <div
      className={`flex items-center rounded-full p-0.5 text-xs font-bold uppercase tracking-wider ${
        dark ? "bg-dark-surface border border-border-dark" : "bg-surface border border-border"
      }`}
    >
      <button
        onClick={() => setLocale("en")}
        className={`rounded-full px-2.5 py-1 transition-all ${
          locale === "en"
            ? "bg-accent text-[#0a0a0a]"
            : dark
              ? "text-muted hover:text-foreground"
              : "text-muted hover:text-foreground"
        }`}
      >
        EN
      </button>
      <button
        onClick={() => setLocale("id")}
        className={`rounded-full px-2.5 py-1 transition-all ${
          locale === "id"
            ? "bg-accent text-[#0a0a0a]"
            : dark
              ? "text-muted hover:text-foreground"
              : "text-muted hover:text-foreground"
        }`}
      >
        ID
      </button>
    </div>
  );
}
