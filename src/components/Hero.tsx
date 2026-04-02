"use client";

import { useI18n } from "@/lib/i18n";

export default function Hero() {
  const { t } = useI18n();

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center animate-hero-zoom"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1582336955600-4e4daa35096f?w=1920&q=85')",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900/80 via-rose-900/50 to-gray-900/70" />

      {/* Content */}
      <div className="relative z-10 text-center max-w-4xl px-6 pt-36 pb-20 animate-fade-in-up">
        <div className="inline-block px-6 py-2 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-400 text-sm font-medium tracking-wider uppercase mb-7">
          {t("hero_badge")}
        </div>

        <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-white leading-tight mb-6 tracking-tight">
          {t("hero_title")}
        </h1>

        <p className="text-lg text-white/85 font-light leading-relaxed mb-10 max-w-2xl mx-auto">
          {t("hero_subtitle")}
        </p>

        <div className="flex gap-4 justify-center flex-wrap mb-16">
          <a
            href="#offers"
            className="inline-flex items-center gap-2 px-9 py-4 rounded-full bg-gradient-to-r from-amber-500 to-amber-400 text-white font-semibold shadow-lg shadow-amber-500/40 hover:-translate-y-1 hover:shadow-xl hover:shadow-amber-500/50 transition-all"
          >
            {t("hero_cta")}
          </a>
          <a
            href="https://wa.me/541137553783"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-9 py-4 rounded-full border-2 border-white/40 text-white font-semibold backdrop-blur-sm hover:bg-white/10 hover:border-white/70 transition-all"
          >
            {t("hero_cta2")}
          </a>
        </div>

        {/* Stats */}
        <div className="inline-flex items-center gap-8 px-10 py-6 bg-white/8 backdrop-blur-xl rounded-2xl border border-white/10 flex-wrap justify-center">
          <div className="text-center">
            <strong className="block text-2xl text-amber-400 font-bold">
              500+
            </strong>
            <span className="text-xs text-white/60 uppercase tracking-wider">
              {t("stat_clients")}
            </span>
          </div>
          <div className="w-px h-10 bg-white/15 hidden sm:block" />
          <div className="text-center">
            <strong className="block text-2xl text-amber-400 font-bold">
              50+
            </strong>
            <span className="text-xs text-white/60 uppercase tracking-wider">
              {t("stat_wineries")}
            </span>
          </div>
          <div className="w-px h-10 bg-white/15 hidden sm:block" />
          <div className="text-center">
            <strong className="block text-2xl text-amber-400 font-bold">
              5★
            </strong>
            <span className="text-xs text-white/60 uppercase tracking-wider">
              {t("stat_rating")}
            </span>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10">
        <div className="w-6 h-10 border-2 border-white/40 rounded-xl relative">
          <div className="absolute top-1.5 left-1/2 -translate-x-1/2 w-1 h-2 bg-amber-500 rounded-full animate-scroll-down" />
        </div>
      </div>
    </section>
  );
}
