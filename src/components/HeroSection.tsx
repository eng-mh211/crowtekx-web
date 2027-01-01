import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { VERIFIED_CONTACT } from '../data/translations';
import { MapPinIcon, PrecisionGridIcon, ShieldIcon } from './Icons';
import { TechnicalVisual } from './TechnicalVisual';

export const HeroSection: React.FC = () => {
  const { t, isRtl } = useLanguage();

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-[#415A77]/20 bg-circuit-light scroll-mt-20"
    >
      <div className="relative mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 lg:min-h-[640px]">
          {/* Start Column: Copy Panel */}
          <div className="relative z-10 flex flex-col justify-center px-4 py-12 sm:px-6 sm:py-16 lg:col-span-7 lg:py-20 lg:ps-8 lg:pe-14">
            {/* Pill Badge */}
            <div className="mb-5">
              <span className="inline-flex items-center gap-2.5 border border-[#415A77]/25 bg-white px-3.5 py-1.5 text-[11px] font-heading tracking-[0.12em] text-[#1B263B] uppercase">
                <span className="h-2 w-2 bg-[#D91A2A]" aria-hidden="true" />
                {t.hero.badge}
              </span>
            </div>

            {/* Primary H1 */}
            <h1
              className={`font-heading text-[#1B263B] tracking-tight ${
                isRtl
                  ? 'text-2xl leading-[1.4] sm:text-3xl lg:text-[2.35rem] lg:leading-[1.35]'
                  : 'text-3xl leading-[1.14] sm:text-4xl lg:text-[3.05rem] lg:leading-[1.1]'
              }`}
            >
              {t.hero.h1}
            </h1>

            {/* Cross-language companion tagline */}
            <p
              dir={t.hero.companionLang === 'ar' ? 'rtl' : 'ltr'}
              lang={t.hero.companionLang}
              className={`mt-3.5 border-s-2 border-[#D91A2A] ps-3.5 text-sm leading-relaxed text-[#415A77] ${
                t.hero.companionLang === 'ar'
                  ? 'font-heading-ar text-[0.95rem] font-semibold'
                  : 'font-heading-en text-xs tracking-[0.06em] uppercase'
              }`}
            >
              {t.hero.companionTagline}
            </p>

            {/* Lead copy */}
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#415A77] sm:text-[1.0625rem]">
              {t.hero.lead}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#contact"
                className="font-heading inline-flex items-center justify-center bg-[#D91A2A] px-6 py-3.5 text-xs tracking-[0.07em] text-white uppercase transition-colors hover:bg-[#b81523]"
              >
                {t.hero.primaryCta}
              </a>
              <a
                href={VERIFIED_CONTACT.whatsappBaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-heading inline-flex items-center justify-center border border-[#1B263B] bg-white px-6 py-3.5 text-xs tracking-[0.07em] text-[#1B263B] uppercase transition-colors hover:bg-[#1B263B] hover:text-white"
              >
                {t.hero.secondaryCta}
              </a>
            </div>

            {/* Trust Row — Verified Facts Only, No Invented Numbers */}
            <div className="mt-10 border-t border-[#415A77]/20 pt-6">
              <ul className="grid grid-cols-1 gap-3.5 sm:grid-cols-3 sm:gap-4">
                <li className="flex items-center gap-2.5 text-xs font-semibold text-[#1B263B]">
                  <MapPinIcon size={18} className="text-[#D91A2A] shrink-0" />
                  <span>{t.hero.trustItems.location}</span>
                </li>
                <li className="flex items-center gap-2.5 text-xs font-semibold text-[#1B263B]">
                  <ShieldIcon size={18} className="text-[#D91A2A] shrink-0" />
                  <span>{t.hero.trustItems.team}</span>
                </li>
                <li className="flex items-center gap-2.5 text-xs font-semibold text-[#1B263B]">
                  <PrecisionGridIcon size={18} className="text-[#D91A2A] shrink-0" />
                  <span>{t.hero.trustItems.precision}</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Mobile/Tablet Angled Divider Strip (< lg) */}
          <div className="relative h-5 w-full bg-[#1B263B] lg:hidden" aria-hidden="true">
            <div className="absolute inset-0 bg-[#F8FAFC] section-diag-bottom" />
            <div className="absolute inset-0 bg-[#D91A2A] section-diag-crimson-bar" />
          </div>

          {/* Mobile/Tablet Visual Column (< lg) */}
          <div className="relative min-h-[290px] sm:min-h-[360px] lg:hidden">
            <TechnicalVisual
              kind="server-corridor"
              src="/images/hero-server-corridor.jpg"
              alt={t.hero.visualCaption}
              tag={t.hero.visualLabel}
              caption={t.hero.visualCaption}
              className="h-full min-h-[290px] sm:min-h-[360px]"
            />
          </div>
        </div>
      </div>

      {/* Desktop Full-Bleed End Visual + Mirrored Diagonal Divider (lg+) */}
      <div className="pointer-events-none hidden lg:block lg:absolute lg:inset-y-0 lg:end-0 lg:w-[44%]">
        {/* Diagonal Divider Layers (#1B263B navy band + #D91A2A crimson slash) */}
        <div aria-hidden="true" className="absolute inset-0 z-20">
          <div className="absolute inset-0 bg-[#1B263B] hero-navy-accent" />
          <div className="absolute inset-0 bg-[#D91A2A] hero-crimson-slash" />
        </div>

        <div className="relative h-full w-full hero-visual-clip">
          <TechnicalVisual
            kind="server-corridor"
            src="/images/hero-server-corridor.jpg"
            alt={t.hero.visualCaption}
            tag={t.hero.visualLabel}
            caption={t.hero.visualCaption}
            className="h-full w-full"
            captionClassName="lg:ps-16 xl:ps-20 lg:pe-6"
          />
        </div>
      </div>
    </section>
  );
};
