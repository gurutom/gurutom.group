"use client";

import { useI18n } from "@/lib/i18n";

const items = [
  { icon: "🎯", titleKey: "why1_title", descKey: "why1_desc" },
  { icon: "💎", titleKey: "why2_title", descKey: "why2_desc" },
  { icon: "💰", titleKey: "why3_title", descKey: "why3_desc" },
  { icon: "🗣", titleKey: "why4_title", descKey: "why4_desc" },
];

export default function WhyUs() {
  const { t } = useI18n();

  return (
    <section id="why" className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="font-serif text-4xl lg:text-5xl text-gray-900 text-center mb-16 tracking-tight">
          {t("why_title")}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {items.map((item, i) => (
            <div
              key={item.titleKey}
              className="text-center p-8 rounded-2xl border border-transparent hover:bg-stone-50 hover:border-stone-200 hover:-translate-y-1 transition-all duration-400 opacity-0 animate-slide-up"
              style={{ animationDelay: `${i * 100}ms`, animationFillMode: "forwards" }}
            >
              <div className="text-4xl mb-5">{item.icon}</div>
              <h3 className="font-serif text-lg text-gray-900 mb-3">
                {t(item.titleKey)}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                {t(item.descKey)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
