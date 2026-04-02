"use client";

import { useEffect } from "react";
import { useI18n } from "@/lib/i18n";
import type { OfferData } from "@/data/translations";

interface Props {
  offer: OfferData | null;
  onClose: () => void;
}

export default function OfferModal({ offer, onClose }: Props) {
  const { t } = useI18n();

  useEffect(() => {
    if (offer) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [offer]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  if (!offer) return null;

  const descParagraphs = t(offer.modalDescKey).split("\n\n");

  const whatsappText = encodeURIComponent(
    `Hola! Me interesa: ${t(offer.modalTitleKey)}`
  );

  return (
    <div
      className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-modal-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Image */}
        <div
          className="h-64 sm:h-80 bg-cover bg-center relative"
          style={{ backgroundImage: `url('${offer.image}')` }}
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/50 text-white text-2xl flex items-center justify-center hover:bg-black/80 transition-all hover:scale-110 cursor-pointer"
          >
            &times;
          </button>
          <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-white to-transparent" />
        </div>

        {/* Body */}
        <div className="px-8 sm:px-10 pb-10 -mt-4 relative">
          {offer.tagKey && (
            <span
              className={`inline-block px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-white mb-4 ${
                offer.tagStyle === "blue"
                  ? "bg-blue-600"
                  : offer.tagStyle === "dark"
                    ? "bg-gray-900"
                    : offer.tagStyle === "green"
                      ? "bg-emerald-500"
                      : "bg-rose-700"
              }`}
            >
              {t(offer.tagKey)}
            </span>
          )}

          <h2 className="font-serif text-3xl text-gray-900 mb-5 leading-tight">
            {t(offer.modalTitleKey)}
          </h2>

          <div className="text-gray-500 leading-relaxed mb-7 space-y-3">
            {descParagraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          {/* Includes */}
          <div className="mb-8">
            <h4 className="text-xs uppercase tracking-widest text-gray-400 font-semibold mb-4">
              {t("modal_includes")}
            </h4>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {offer.includes.map((key) => (
                <li
                  key={key}
                  className="flex items-center gap-2 px-4 py-3 bg-stone-50 rounded-lg text-sm text-gray-700"
                >
                  <span className="text-amber-500 font-bold">✓</span>
                  {t(key)}
                </li>
              ))}
            </ul>
          </div>

          {/* CTA */}
          <div className="text-center pt-6 border-t border-stone-200">
            <a
              href={`https://wa.me/541137553783?text=${whatsappText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 w-full px-8 py-5 rounded-full bg-gradient-to-r from-amber-500 to-amber-400 text-white text-lg font-semibold shadow-lg shadow-amber-500/40 hover:-translate-y-1 hover:shadow-xl hover:shadow-amber-500/50 transition-all animate-pulse-slow"
            >
              {t("btn_book")}
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-5 h-5"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
            </a>
            <p className="text-gray-400 text-sm mt-3">{t("modal_note")}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
