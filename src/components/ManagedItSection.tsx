import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import type { ManagedItCapabilityId } from '../data/translations';
import {
  ArrowForwardIcon,
  LocationWrenchIcon,
  LockShieldIcon,
  MonitorShieldIcon,
  ServerPulseIcon,
} from './Icons';
import { TechnicalVisual } from './TechnicalVisual';

interface ManagedItSectionProps {
  onQualifyManagedIt: (brief: string) => void;
  isStandalonePage?: boolean;
  onBackHome?: () => void;
}

const CAPABILITY_ICONS: Record<ManagedItCapabilityId, React.ReactNode> = {
  monitoring: <ServerPulseIcon size={22} className="text-[#D91A2A]" />,
  'remote-support': <MonitorShieldIcon size={22} className="text-[#D91A2A]" />,
  'onsite-baghdad': <LocationWrenchIcon size={22} className="text-[#D91A2A]" />,
};

export const ManagedItSection: React.FC<ManagedItSectionProps> = ({
  onQualifyManagedIt,
  isStandalonePage = false,
  onBackHome,
}) => {
  const { lang, isRtl, t } = useLanguage();
  const [comparisonMode, setComparisonMode] = useState<'reactive' | 'managed'>('managed');

  const handleContactClick = () => {
    onQualifyManagedIt('');
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      contactEl.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  const activeSteps =
    comparisonMode === 'managed'
      ? t.managedIt.comparison.managedSteps
      : t.managedIt.comparison.reactiveSteps;

  return (
    <section
      id="managed-it"
      className={`relative overflow-hidden border-b border-[#415A77]/20 bg-circuit-light scroll-mt-20 md:scroll-mt-28 lg:scroll-mt-20 ${
        isStandalonePage ? '' : 'border-t'
      }`}
    >
      {/* Signature Angled Diagonal Accent Divider (Mirrors cleanly in RTL) */}
      {!isStandalonePage && (
        <div className="relative h-6 w-full bg-white" aria-hidden="true">
          <div className="absolute inset-0 bg-[#F8FAFC] section-diag-top-navy" />
          <div className="absolute inset-0 bg-[#1B263B] section-diag-top-navy-band" />
          <div className="absolute inset-0 bg-[#D91A2A] section-diag-top-crimson" />
        </div>
      )}

      <div
        className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${
          isStandalonePage ? 'py-10 sm:py-14 lg:py-16' : 'py-16 sm:py-20 lg:py-24'
        }`}
      >
        {/* Back to Main Website Breadcrumb on Standalone Page */}
        {isStandalonePage && onBackHome && (
          <div className="mb-8 flex items-center justify-between border-b border-[#415A77]/20 pb-4">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onBackHome();
              }}
              className="font-heading inline-flex items-center gap-2 text-xs tracking-[0.06em] text-[#1B263B] uppercase transition-colors hover:text-[#D91A2A]"
            >
              <ArrowForwardIcon
                size={15}
                className={`text-[#D91A2A] ${isRtl ? '' : 'rotate-180'}`}
              />
              <span>{lang === 'ar' ? 'العودة إلى الموقع الرئيسي' : 'Back to Main Website'}</span>
            </a>
            <span className="font-heading text-[11px] tracking-[0.12em] text-[#415A77] uppercase">
              {lang === 'ar' ? 'قسم مستقل • CROWTEKX' : 'DEDICATED PAGE • CROWTEKX'}
            </span>
          </div>
        )}

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Start Panel (#F8FAFC): Flagship Copy, Capabilities, Reactive vs Managed Toggle, Trust Strip */}
          <div className="lg:col-span-7">
            {/* Consistent English Uppercase Pill Badge */}
            <div>
              <span
                dir="ltr"
                className="font-heading-en inline-flex items-center gap-2.5 border border-[#415A77]/25 bg-white px-3.5 py-1.5 text-[11px] tracking-[0.14em] text-[#1B263B] uppercase"
              >
                <span className="h-2 w-2 bg-[#D91A2A]" aria-hidden="true" />
                {t.managedIt.badge}
              </span>
            </div>

            {/* Headline & Subtitle */}
            {isStandalonePage ? (
              <h1 className="font-heading mt-4 text-3xl leading-tight text-[#1B263B] sm:text-4xl lg:text-[2.65rem]">
                {t.managedIt.headline}
              </h1>
            ) : (
              <h2 className="font-heading mt-4 text-2xl leading-tight text-[#1B263B] sm:text-3xl lg:text-4xl">
                {t.managedIt.headline}
              </h2>
            )}
            <p className="mt-2.5 text-base font-semibold text-[#415A77] sm:text-lg">
              {t.managedIt.subtitle}
            </p>

            {/* Hook Callout with thin 3px #D91A2A vertical start-edge accent bar */}
            <div className="mt-6 border border-[#415A77]/20 border-s-[3px] border-s-[#D91A2A] bg-white px-5 py-4">
              <p className="text-sm leading-relaxed text-[#415A77] sm:text-[0.95rem]">
                <strong className="font-heading text-[#1B263B]">{t.managedIt.hookTitle}</strong>
                <span className="mx-1.5 text-[#D91A2A]" aria-hidden="true">
                  —
                </span>
                <span>{t.managedIt.hookBody}</span>
              </p>
            </div>

            {/* Three Capability Cards (1px borders, #D91A2A monoline icons) */}
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {t.managedIt.capabilities.map((cap) => (
                <article
                  key={cap.id}
                  className="group flex flex-col border border-[#415A77]/20 bg-white transition-colors duration-200 hover:border-[#415A77]/45"
                >
                  <div
                    aria-hidden="true"
                    className="h-[3px] w-full bg-[#415A77]/15 transition-colors duration-200 group-hover:bg-[#D91A2A]"
                  />
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex h-10 w-10 items-center justify-center border border-[#415A77]/20 bg-[#F8FAFC]">
                      {CAPABILITY_ICONS[cap.id]}
                    </div>
                    <h3 className="font-heading mt-4 text-sm leading-snug text-[#1B263B]">
                      {cap.title}
                    </h3>
                    <p className="mt-2.5 text-xs leading-relaxed text-[#415A77]">
                      {cap.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            {/* Interactive Toggle: Reactive IT vs. CROWTEKX Managed IT */}
            <div className="mt-8 border border-[#415A77]/20 bg-white p-5 sm:p-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-heading text-[11px] tracking-[0.14em] text-[#D91A2A] uppercase">
                    {t.managedIt.comparison.eyebrow}
                  </p>
                  <p className="mt-1 text-xs text-[#415A77]">
                    {comparisonMode === 'managed'
                      ? t.managedIt.comparison.managedSummary
                      : t.managedIt.comparison.reactiveSummary}
                  </p>
                </div>

                {/* 2-Tab Pill Switcher */}
                <div
                  role="tablist"
                  aria-label={t.managedIt.comparison.eyebrow}
                  className="inline-flex shrink-0 self-start border border-[#415A77]/25 bg-[#F8FAFC] p-0.5 sm:self-center"
                >
                  <button
                    type="button"
                    role="tab"
                    id="tab-reactive-it"
                    aria-selected={comparisonMode === 'reactive'}
                    aria-controls="panel-it-comparison"
                    onClick={() => setComparisonMode('reactive')}
                    className={`font-heading px-3.5 py-2 text-[11px] tracking-[0.04em] transition-colors cursor-pointer ${
                      comparisonMode === 'reactive'
                        ? 'bg-[#1B263B] text-white'
                        : 'text-[#415A77] hover:text-[#1B263B]'
                    }`}
                  >
                    {t.managedIt.comparison.reactiveTab}
                  </button>
                  <button
                    type="button"
                    role="tab"
                    id="tab-managed-it"
                    aria-selected={comparisonMode === 'managed'}
                    aria-controls="panel-it-comparison"
                    onClick={() => setComparisonMode('managed')}
                    className={`font-heading px-3.5 py-2 text-[11px] tracking-[0.04em] transition-colors cursor-pointer ${
                      comparisonMode === 'managed'
                        ? 'bg-[#D91A2A] text-white'
                        : 'text-[#415A77] hover:text-[#1B263B]'
                    }`}
                  >
                    {t.managedIt.comparison.managedTab}
                  </button>
                </div>
              </div>

              {/* Workflow Comparison Steps */}
              <div
                id="panel-it-comparison"
                role="tabpanel"
                aria-labelledby={
                  comparisonMode === 'managed' ? 'tab-managed-it' : 'tab-reactive-it'
                }
                className="mt-5 border-t border-[#415A77]/15 pt-5"
              >
                <ol className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
                  {activeSteps.map((step, index) => {
                    const isLast = index === activeSteps.length - 1;
                    return (
                      <li
                        key={`${comparisonMode}-${index}`}
                        className={`relative flex flex-col justify-between border p-3.5 ${
                          comparisonMode === 'managed'
                            ? 'border-[#1B263B]/20 bg-[#F8FAFC]'
                            : 'border-[#415A77]/20 bg-white'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span
                            dir="ltr"
                            className={`font-heading-en text-[11px] font-bold ${
                              comparisonMode === 'managed' ? 'text-[#D91A2A]' : 'text-[#415A77]'
                            }`}
                          >
                            0{index + 1}
                          </span>
                          {!isLast && (
                            <ArrowForwardIcon
                              size={13}
                              className={`${
                                comparisonMode === 'managed' ? 'text-[#D91A2A]' : 'text-[#415A77]/60'
                              } ${isRtl ? 'rotate-180' : ''}`}
                            />
                          )}
                        </div>
                        <p className="mt-2 text-xs font-semibold leading-snug text-[#1B263B]">
                          {step}
                        </p>
                      </li>
                    );
                  })}
                </ol>
              </div>
            </div>

            {/* Remote Access Trust Strip */}
            <div className="mt-6 flex items-start gap-3.5 border border-[#415A77]/20 bg-white px-5 py-4">
              <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center border border-[#415A77]/20 bg-[#F8FAFC]">
                <LockShieldIcon size={19} className="text-[#D91A2A]" />
              </div>
              <p className="text-xs leading-relaxed text-[#415A77] sm:text-[0.8125rem]">
                {t.managedIt.trustStrip.text}
              </p>
            </div>
          </div>

          {/* End Panel (#1B263B Dark Card): Monitoring Visual + Direct Contact Us CTA */}
          <aside className="border border-[#1B263B] bg-[#1B263B] text-white lg:col-span-5">
            <div className="h-[3px] w-full bg-[#D91A2A]" aria-hidden="true" />

            {/* Cool-Toned Monitoring Operations Photo */}
            <TechnicalVisual
              kind="b2b-desk"
              src="/images/support-b2b-desk.jpg"
              alt={t.managedIt.visualAlt}
              tag={t.managedIt.visualTag}
              className="h-56 w-full border-b border-white/15 sm:h-64"
            />

            <div className="p-6 sm:p-8">
              <p className="font-heading text-[11px] tracking-[0.14em] text-[#D91A2A] uppercase">
                {t.nav.managedIt}
              </p>
              <h3 className="font-heading mt-2 text-xl text-white">
                {lang === 'ar'
                  ? 'هل تحتاج دعماً فنياً موثوقاً لمؤسستك؟'
                  : 'Need reliable IT support for your organization?'}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#F8FAFC]/80">
                {lang === 'ar'
                  ? 'تواصل مع فريقنا الهندسي في بغداد لمناقشة متطلبات مؤسستك وإعداد عرض فني مناسب.'
                  : 'Reach out to our engineering team in Baghdad to discuss your environment and prepare a tailored technical proposal.'}
              </p>

              <div className="mt-7">
                <button
                  type="button"
                  onClick={handleContactClick}
                  className="font-heading flex w-full items-center justify-center gap-2 bg-[#D91A2A] px-6 py-3.5 text-xs tracking-[0.07em] text-white uppercase transition-colors hover:bg-[#b81523] cursor-pointer"
                >
                  <span>{t.nav.contact}</span>
                  <ArrowForwardIcon
                    size={15}
                    className={`text-white ${isRtl ? 'rotate-180' : ''}`}
                  />
                </button>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};
