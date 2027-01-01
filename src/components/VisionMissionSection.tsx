import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { CheckIcon } from './Icons';

export const VisionMissionSection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section
      id="about"
      className="relative overflow-hidden border-y border-[#415A77]/30 bg-circuit-dark text-white scroll-mt-20 md:scroll-mt-28 lg:scroll-mt-20"
    >
      {/* Top Angled Diagonal Accent Divider (Mirrors cleanly in RTL) */}
      <div className="relative h-7 w-full bg-white" aria-hidden="true">
        <div className="absolute inset-0 bg-[#1B263B] section-diag-top-navy" />
        <div className="absolute inset-0 bg-[#D91A2A] section-diag-top-crimson" />
      </div>

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        {/* Eyebrow & Heading */}
        <div className="max-w-3xl">
          <div className="flex items-center gap-3">
            <span className="h-[2px] w-7 bg-[#D91A2A]" aria-hidden="true" />
            <p className="font-heading text-xs tracking-[0.14em] text-[#D91A2A] uppercase">
              {t.about.eyebrow}
            </p>
          </div>
          <h2 className="font-heading mt-3 text-2xl leading-tight text-white sm:text-3xl lg:text-4xl">
            {t.about.heading}
          </h2>
        </div>

        {/* Two-Column Architectural Split: Vision + Mission */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Vision Panel */}
          <div className="flex flex-col justify-between border border-white/15 bg-[#152033]/90 p-7 sm:p-9 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between border-b border-white/15 pb-4">
                <span className="font-heading text-xs tracking-[0.14em] text-[#D91A2A] uppercase">
                  {t.about.visionLabel}
                </span>
                <span className="h-2 w-2 bg-[#D91A2A]" aria-hidden="true" />
              </div>
              <blockquote className="font-heading mt-6 text-xl leading-relaxed text-[#F8FAFC] sm:text-2xl sm:leading-snug">
                {t.about.visionText}
              </blockquote>
            </div>

            <div className="mt-8 border-t border-white/15 pt-4">
              <p className="font-heading text-[10px] tracking-[0.16em] text-[#F8FAFC]/65 uppercase">
                {t.about.blueprintNote}
              </p>
            </div>
          </div>

          {/* Mission Panel — 3 Clean Rows with #D91A2A Monoline Check Icons */}
          <div className="border border-white/15 bg-[#1B263B]/85 p-7 sm:p-9 lg:col-span-7">
            <div className="flex items-center justify-between border-b border-white/15 pb-4">
              <span className="font-heading text-xs tracking-[0.14em] text-[#F8FAFC] uppercase">
                {t.about.missionLabel}
              </span>
              <span
                dir="ltr"
                className="font-heading-en text-[11px] tracking-[0.12em] text-[#F8FAFC]/55"
              >
                01 — 03
              </span>
            </div>

            <ul className="mt-2 divide-y divide-white/12">
              {t.about.missionItems.map((item, idx) => (
                <li key={idx} className="flex items-start gap-4 py-6 first:pt-5 last:pb-1">
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center border border-[#D91A2A]/45 bg-[#152033]">
                    <CheckIcon size={18} className="text-[#D91A2A]" />
                  </div>
                  <p className="text-base leading-relaxed text-[#F8FAFC]/90">{item}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
