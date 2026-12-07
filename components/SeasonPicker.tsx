"use client";

import { useSeason } from "@/components/SeasonProvider";
import { useLanguage } from "@/components/LanguageProvider";
import { SEASONS, type SeasonId } from "@/lib/seasons";

const ICONS: Record<SeasonId, React.ReactNode> = {
  // Cloud with rain — monsoon
  monsoon: (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M7 15a4 4 0 01-.6-7.96A5.5 5.5 0 0117 7.5a3.75 3.75 0 01.5 7.47" />
      <path d="M8 18l-1 2.5M12 18l-1 2.5M16 18l-1 2.5" />
    </svg>
  ),
  // Sun — summer
  summer: (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
      <circle cx="12" cy="12" r="4" fill="currentColor" stroke="none" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  ),
  // Snowflake — winter
  winter: (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden>
      <path d="M12 2v20M2 12h20M4.5 4.5l15 15M19.5 4.5l-15 15" />
    </svg>
  ),
  // Diya (oil lamp) with flame — Diwali
  diwali: (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden>
      <path d="M12 2.5c1.6 2 2.4 3.6 2.4 5a2.4 2.4 0 01-4.8 0c0-1.4.8-3 2.4-5z" />
      <path d="M3 12.5h18c-.6 4.2-4.3 7-9 7s-8.4-2.8-9-7z" />
    </svg>
  ),
};

export default function SeasonPicker({ className = "" }: { className?: string }) {
  const { id, setSeason } = useSeason();
  const { t } = useLanguage();

  return (
    <div
      className={`inline-flex items-center gap-1 p-1 rounded-full bg-ink-2/60 backdrop-blur-sm border border-ink-3 ${className}`}
      role="group"
      aria-label={t("picker.season")}
    >
      {SEASONS.map((s) => {
        const active = s.id === id;
        const label = t(`seasons.${s.id}`);
        return (
          <button
            key={s.id}
            type="button"
            onClick={() => setSeason(s.id)}
            data-cursor="hover"
            aria-label={label}
            aria-pressed={active}
            title={label}
            className={`group relative w-7 h-7 rounded-full flex items-center justify-center transition-all duration-300 ${
              active
                ? "text-background scale-110"
                : "text-ice-300 hover:text-ice-50"
            }`}
            style={
              active
                ? { background: s.accent, boxShadow: `0 0 12px ${s.accent}55` }
                : undefined
            }
          >
            {ICONS[s.id]}
          </button>
        );
      })}
    </div>
  );
}
