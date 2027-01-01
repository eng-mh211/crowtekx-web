import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { VERIFIED_CONTACT } from '../data/translations';

export const MobileActionBar: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div
      role="region"
      aria-label="Quick actions"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[#415A77]/25 bg-white px-3 pt-2.5 pb-safe md:hidden"
    >
      <div className="grid grid-cols-2 gap-2.5">
        <a
          href={VERIFIED_CONTACT.whatsappBaseUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-heading flex items-center justify-center bg-[#D91A2A] px-3 py-3 text-xs tracking-[0.05em] text-white uppercase"
        >
          {t.mobileBar.whatsapp}
        </a>
        <a
          href="#contact"
          className="font-heading flex items-center justify-center bg-[#1B263B] px-3 py-3 text-xs tracking-[0.05em] text-white uppercase"
        >
          {t.mobileBar.quote}
        </a>
      </div>
    </div>
  );
};

