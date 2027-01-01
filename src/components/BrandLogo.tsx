import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

interface BrandLogoProps {
  variant?: 'header' | 'footerBadge';
}

/**
 * Brand Guidelines V.1.00 — Strict Logo Rules:
 * - References /images/crowtekx-logo.png unaltered (no distortion, recoloring, outline, or drop shadow).
 * - If not yet present, displays a clear bordered placeholder container labeled for crowtekx-logo.png
 *   without inventing a replacement logo mark.
 * - In the #1B263B dark footer, placed inside a clean solid #FFFFFF rounded badge with generous padding.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({ variant = 'header' }) => {
  const { t } = useLanguage();
  const [imageMissing, setImageMissing] = useState(false);

  const isFooter = variant === 'footerBadge';

  const content = !imageMissing ? (
    <img
      src="/images/crowtekx-logo.png"
      alt={t.brand.logoAlt}
      onError={() => setImageMissing(true)}
      className={
        isFooter
          ? 'block h-12 sm:h-14 w-auto max-w-[220px] object-contain'
          : 'block h-10 sm:h-11 w-auto max-w-[190px] object-contain'
      }
      decoding="async"
    />
  ) : (
    <div
      className={`flex flex-col justify-center border border-dashed border-[#415A77]/45 bg-[#F8FAFC] text-start ${
        isFooter ? 'px-4 py-2.5 min-w-[210px]' : 'px-2.5 sm:px-3 py-1.5 min-w-[156px] sm:min-w-[172px]'
      }`}
      role="img"
      aria-label={`${t.brand.logoAlt} — ${t.brand.logoPlaceholderTitle}`}
    >
      <div className="flex items-center justify-between gap-3">
        <span
          dir="ltr"
          className="font-heading-en text-xs font-bold tracking-[0.14em] text-[#1B263B]"
        >
          CROWTEKX
        </span>
        <span
          dir="ltr"
          className="border border-[#D91A2A]/35 bg-white px-1.5 py-0.5 text-[10px] font-semibold text-[#D91A2A]"
        >
          crowtekx-logo.png
        </span>
      </div>
      <span
        dir="rtl"
        lang="ar"
        className="font-body-ar mt-0.5 text-[10px] leading-tight text-[#415A77]"
      >
        {t.brand.nameAr}
      </span>
    </div>
  );

  if (isFooter) {
    return (
      <div className="inline-flex items-center justify-center rounded-lg bg-white px-6 py-4 border border-[#415A77]/20">
        {content}
      </div>
    );
  }

  return <div className="inline-flex items-center bg-white">{content}</div>;
};

