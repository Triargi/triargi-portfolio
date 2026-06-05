"use client";

import { useTranslation } from "@/contexts/LanguageContext";

export function LanguageToggle() {
  const { locale, setLocale } = useTranslation();

  return (
    <div className="flex items-center rounded-full border border-border bg-surface/50 p-0.5 text-xs font-medium uppercase tracking-wider">
      <button
        onClick={() => setLocale("en")}
        className={`rounded-full px-3 py-1 transition-all ${
          locale === "en" ? "bg-accent text-background" : "text-muted hover:text-foreground"
        }`}
      >
        EN
      </button>
      <button
        onClick={() => setLocale("id")}
        className={`rounded-full px-3 py-1 transition-all ${
          locale === "id" ? "bg-accent text-background" : "text-muted hover:text-foreground"
        }`}
      >
        ID
      </button>
    </div>
  );
}
