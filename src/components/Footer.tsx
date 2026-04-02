"use client";

import { useI18n } from "@/lib/i18n";

export default function Footer() {
  const { t } = useI18n();

  return (
    <footer className="bg-gray-900 py-10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <a href="#" className="font-serif text-xl font-bold text-white">
          GuruTom<span className="text-amber-500 font-normal"> Travel</span>
        </a>
        <p className="text-white/50 text-sm">{t("footer_text")}</p>
      </div>
    </footer>
  );
}
