import React from 'react';
import { useLanguage } from '../context/LanguageContext';

export const ProcessSection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section
      id="process"
      className="scroll-mt-20 md:scroll-mt-28 lg:scroll-mt-20 border-b border-[#415A77]/20 bg-circuit-light py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl">
          <div className="flex items-center gap-3">
            <span className="h-[2px] w-7 bg-[#D91A2A]" aria-hidden="true" />
            <p className="font-heading text-xs tracking-[0.14em] text-[#D91A2A] uppercase">
              {t.process.eyebrow}
            </p>
          </div>
          <h2 className="font-heading mt-3 text-2xl leading-tight text-[#1B263B] sm:text-3xl lg:text-4xl">
            {t.process.heading}
          </h2>
        </div>

        {/* 4-Step Connected Horizontal Strip (Desktop) / Stacked (Mobile) */}
        <ol className="relative mt-12 grid grid-cols-1 gap-6 lg:grid-cols-4 lg:gap-0">
          {t.process.steps.map((step, index) => {
            const isLast = index === t.process.steps.length - 1;
            return (
              <li
                key={step.number}
                className="relative flex flex-col border border-[#415A77]/20 bg-white p-6 lg:border-0 lg:bg-transparent lg:p-0"
              >
                {/* Connector Track (Desktop) */}
                <div className="flex items-center">
                  <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center border border-[#415A77]/25 bg-white">
                    <span
                      dir="ltr"
                      className="font-heading-en text-base font-bold tracking-wider text-[#D91A2A]"
                    >
                      {step.number}
                    </span>
                  </div>

                  {/* Thin #415A77 horizontal connector between nodes on desktop */}
                  {!isLast && (
                    <div
                      aria-hidden="true"
                      className="hidden h-px flex-1 bg-[#415A77]/35 lg:block"
                    />
                  )}
                </div>

                {/* Vertical mobile connector */}
                {!isLast && (
                  <div
                    aria-hidden="true"
                    className="ms-6 mt-2 h-4 w-px bg-[#415A77]/30 lg:hidden"
                  />
                )}

                {/* Step Content Box */}
                <div
                  className={`mt-4 lg:mt-6 lg:flex-1 lg:border lg:border-[#415A77]/20 lg:bg-white lg:p-6 ${
                    !isLast ? 'lg:me-5' : ''
                  }`}
                >
                  <h3 className="font-heading text-base leading-snug text-[#1B263B]">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#415A77]">{step.summary}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
};

