import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import type { ServiceId } from '../data/translations';
import {
  ArrowForwardIcon,
  BulletCctvIcon,
  CodeMonitorIcon,
  DesktopTowerIcon,
  ServerRackIcon,
} from './Icons';
import { TechnicalVisual, type TechnicalVisualKind } from './TechnicalVisual';

interface ServicesSectionProps {
  onOpenManagedIt: () => void;
}

const SERVICE_ICONS: Partial<Record<ServiceId, React.ReactNode>> = {
  'it-network': <ServerRackIcon size={24} className="text-[#D91A2A]" />,
  'fullstack-dev': <CodeMonitorIcon size={24} className="text-[#D91A2A]" />,
  'hardware-supply': <DesktopTowerIcon size={24} className="text-[#D91A2A]" />,
  surveillance: <BulletCctvIcon size={24} className="text-[#D91A2A]" />,
};

const SERVICE_VISUAL_KINDS: Partial<Record<ServiceId, TechnicalVisualKind>> = {
  'it-network': 'network-cabling',
  'fullstack-dev': 'code-workstation',
  'hardware-supply': 'pc-assembly',
  surveillance: 'cctv-camera',
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onOpenManagedIt }) => {
  const { t, isRtl } = useLanguage();

  return (
    <section
      id="services"
      className="scroll-mt-20 md:scroll-mt-28 lg:scroll-mt-20 bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl">
          <div className="flex items-center gap-3">
            <span className="h-[2px] w-7 bg-[#D91A2A]" aria-hidden="true" />
            <p className="font-heading text-xs tracking-[0.14em] text-[#D91A2A] uppercase">
              {t.services.eyebrow}
            </p>
          </div>
          <h2 className="font-heading mt-3 text-2xl leading-tight text-[#1B263B] sm:text-3xl lg:text-4xl">
            {t.services.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#415A77]">
            {t.services.subtitle}
          </p>
        </div>

        {/* 4 Core Service Cards (responsive 2x2 / 4-column grid) */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {t.services.items.map((service) => (
            <article
              key={service.id}
              className="group relative flex flex-col border border-[#415A77]/20 bg-white transition-colors duration-200 hover:border-[#415A77]/45"
            >
              {/* Thin #D91A2A hover top accent */}
              <div
                aria-hidden="true"
                className="h-[3px] w-full bg-[#415A77]/15 transition-colors duration-200 group-hover:bg-[#D91A2A]"
              />

              {/* Cool-toned technical visual / architectural blueprint */}
              <TechnicalVisual
                kind={SERVICE_VISUAL_KINDS[service.id] ?? 'network-cabling'}
                src={service.imageFile}
                alt={service.imageAlt}
                tag={service.blueprintTag}
                className="h-44 w-full border-b border-[#415A77]/20"
              />

              {/* Card Content */}
              <div className="flex flex-1 flex-col p-6">
                <div className="flex h-11 w-11 items-center justify-center border border-[#415A77]/20 bg-[#F8FAFC]">
                  {SERVICE_ICONS[service.id]}
                </div>

                <h3 className="font-heading mt-5 text-lg leading-snug text-[#1B263B]">
                  {service.title}
                </h3>

                <p className="mt-3 flex-1 text-sm leading-relaxed text-[#415A77]">
                  {service.description}
                </p>

                {service.id === 'it-network' && (
                  <a
                    href="/managed-it"
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenManagedIt();
                    }}
                    className="mt-5 inline-flex items-center justify-between gap-2 border border-[#D91A2A]/30 bg-[#F8FAFC] px-3 py-2 text-xs font-heading text-[#1B263B] transition-colors hover:border-[#D91A2A] hover:bg-[#D91A2A] hover:text-white"
                  >
                    <span>{t.services.exploreManagedItLink}</span>
                    <ArrowForwardIcon
                      size={14}
                      className={`shrink-0 text-current ${isRtl ? 'rotate-180' : ''}`}
                    />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
