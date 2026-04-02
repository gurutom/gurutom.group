"use client";

import { useState, useEffect } from "react";
import { useI18n } from "@/lib/i18n";
import type { Locale } from "@/data/translations";

export default function Header() {
  const { t, locale, setLocale } = useI18n();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const langs: Locale[] = ["es", "ru", "en"];

  const navLinks = [
    { href: "#offers", key: "nav_offers" },
    { href: "#why", key: "nav_why" },
    { href: "#contact", key: "nav_contact" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/97 backdrop-blur-xl py-3 shadow-sm"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <a
            href="#"
            className={`font-serif text-2xl font-bold transition-colors ${
              scrolled ? "text-gray-900" : "text-white"
            }`}
          >
            GuruTom
            <span className="text-amber-500 font-normal"> Travel</span>
          </a>

          <nav className="hidden md:flex gap-8">
            {navLinks.map((l) => (
              <a
                key={l.key}
                href={l.href}
                className={`text-sm font-medium transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-0.5 after:bg-amber-500 after:transition-all hover:after:w-full ${
                  scrolled
                    ? "text-gray-600 hover:text-gray-900"
                    : "text-white/85 hover:text-white"
                }`}
              >
                {t(l.key)}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex gap-1 rounded-lg p-0.5 bg-white/15 backdrop-blur-sm">
            {langs.map((l) => (
              <button
                key={l}
                onClick={() => setLocale(l)}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold tracking-wider transition-all cursor-pointer ${
                  locale === l
                    ? "bg-amber-500 text-white"
                    : scrolled
                      ? "text-gray-500 hover:bg-gray-100"
                      : "text-white/70 hover:text-white hover:bg-white/10"
                }`}
              >
                {l.toUpperCase()}
              </button>
            ))}
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden flex flex-col gap-1.5 p-2 cursor-pointer"
            aria-label="Menu"
          >
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className={`w-6 h-0.5 rounded transition-all ${
                  scrolled ? "bg-gray-900" : "bg-white"
                } ${
                  mobileOpen && i === 0
                    ? "rotate-45 translate-y-2"
                    : mobileOpen && i === 1
                      ? "opacity-0"
                      : mobileOpen && i === 2
                        ? "-rotate-45 -translate-y-2"
                        : ""
                }`}
              />
            ))}
          </button>
        </div>
      </header>

      {/* Mobile nav */}
      <div
        className={`fixed inset-0 z-40 bg-gray-900/98 backdrop-blur-xl flex flex-col items-center justify-center gap-8 transition-opacity duration-300 ${
          mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        {navLinks.map((l) => (
          <a
            key={l.key}
            href={l.href}
            onClick={() => setMobileOpen(false)}
            className="font-serif text-3xl text-white"
          >
            {t(l.key)}
          </a>
        ))}
        <div className="flex gap-2 mt-4">
          {langs.map((l) => (
            <button
              key={l}
              onClick={() => {
                setLocale(l);
                setMobileOpen(false);
              }}
              className={`px-4 py-2 rounded-lg text-sm font-bold tracking-wider cursor-pointer ${
                locale === l
                  ? "bg-amber-500 text-white"
                  : "text-white/60 hover:text-white"
              }`}
            >
              {l.toUpperCase()}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
