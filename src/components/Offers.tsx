"use client";

import { useState } from "react";
import { useI18n } from "@/lib/i18n";
import { offers, type OfferData } from "@/data/translations";
import OfferModal from "./OfferModal";

export default function Offers() {
  const { t } = useI18n();
  const [activeOffer, setActiveOffer] = useState<OfferData | null>(null);

  const tagColors: Record<string, string> = {
    primary: "bg-rose-700",
    blue: "bg-blue-600",
    dark: "bg-gray-900",
    green: "bg-emerald-500",
  };

  return (
    <section id="offers" className="py-24 lg:py-32 bg-stone-50">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="font-serif text-4xl lg:text-5xl text-gray-900 text-center mb-4 tracking-tight">
          {t("offers_title")}
        </h2>
        <p className="text-gray-500 text-center text-lg mb-16 max-w-xl mx-auto">
          {t("offers_subtitle")}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {offers.map((offer, i) => (
            <div
              key={offer.id}
              className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-500 cursor-pointer flex flex-col opacity-0 animate-slide-up"
              style={{ animationDelay: `${i * 100}ms`, animationFillMode: "forwards" }}
              onClick={() => setActiveOffer(offer)}
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={offer.image}
                  alt={t(offer.titleKey)}
                  className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700"
                  loading="lazy"
                />
                {offer.tagKey && (
                  <span
                    className={`absolute top-4 left-4 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-white ${
                      tagColors[offer.tagStyle || "primary"]
                    }`}
                  >
                    {t(offer.tagKey)}
                  </span>
                )}
              </div>
              <div className="p-7 flex flex-col flex-1">
                <h3 className="font-serif text-xl text-gray-900 mb-2">
                  {t(offer.titleKey)}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-5 flex-1">
                  {t(offer.shortKey)}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {offer.highlights.map((h) => (
                    <span
                      key={h}
                      className="px-3 py-1.5 bg-stone-100 rounded-lg text-xs text-gray-600 font-medium whitespace-nowrap"
                    >
                      {t(h)}
                    </span>
                  ))}
                </div>
                <button className="w-full py-3.5 rounded-full bg-gray-900 text-white text-sm font-semibold hover:bg-rose-700 transition-colors cursor-pointer">
                  {t("btn_details")}
                </button>
              </div>
            </div>
          ))}

          {/* Custom CTA card */}
          <div
            className="bg-gradient-to-br from-gray-900 to-rose-800 rounded-2xl flex items-center justify-center p-10 text-center hover:-translate-y-2 transition-all duration-500 opacity-0 animate-slide-up"
            style={{ animationDelay: "500ms", animationFillMode: "forwards" }}
          >
            <div>
              <div className="text-5xl mb-5 opacity-80">✦</div>
              <h3 className="font-serif text-2xl text-white mb-4">
                {t("offer6_title")}
              </h3>
              <p className="text-white/70 mb-7 leading-relaxed">
                {t("offer6_short")}
              </p>
              <a
                href="https://wa.me/541137553783"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-amber-500 to-amber-400 text-white font-semibold shadow-lg shadow-amber-500/40 hover:-translate-y-1 hover:shadow-xl transition-all"
              >
                {t("offer6_cta")}
              </a>
            </div>
          </div>
        </div>
      </div>

      <OfferModal
        offer={activeOffer}
        onClose={() => setActiveOffer(null)}
      />
    </section>
  );
}
