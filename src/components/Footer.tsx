import React from 'react';
import type { AppRoute } from '../App';
import { useLanguage } from '../context/LanguageContext';
import { VERIFIED_CONTACT } from '../data/translations';

interface FooterProps {
  route: AppRoute;
  onNavigate: (nextRoute: AppRoute, sectionId?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ route, onNavigate }) => {
  const { t } = useLanguage();

  const navLinks: Array<{ route: AppRoute; sectionId?: string; href: string; label: string }> = [
    { route: '/', sectionId: 'home', href: '/#home', label: t.nav.home },
    { route: '/', sectionId: 'services', href: '/#services', label: t.nav.services },
    { route: '/managed-it', href: '/managed-it', label: t.nav.managedIt },
    { route: '/', sectionId: 'about', href: '/#about', label: t.nav.about },
    { route: '/', sectionId: 'process', href: '/#process', label: t.nav.process },
    {
      route: route,
      sectionId: 'contact',
      href: `${route === '/' ? '' : route}#contact`,
      label: t.nav.contact,
    },
  ];

  return (
    <footer className="border-t-2 border-[#D91A2A] bg-[#1B263B] text-white pb-24 md:pb-12">
      <div className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Brand Name */}
          <div className="lg:col-span-5">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="inline-block font-heading-en text-xl tracking-[0.14em] text-white transition-colors hover:text-[#D91A2A]"
              dir="ltr"
            >
              {t.brand.nameEn}
            </a>
            <p className="mt-2 max-w-md text-xs leading-relaxed text-[#F8FAFC]/75">
              <span dir="rtl" lang="ar" className="font-body-ar">
                {t.brand.nameAr}
              </span>
            </p>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-3">
            <h2 className="font-heading text-xs tracking-[0.14em] text-[#F8FAFC]/65 uppercase">
              {t.footer.navigationTitle}
            </h2>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((item) => (
                <li key={`${item.route}-${item.sectionId ?? 'root'}`}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.route, item.sectionId);
                    }}
                    className="text-sm text-[#F8FAFC]/90 transition-colors hover:text-[#D91A2A]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Verified Contact Row / Column */}
          <div className="lg:col-span-4">
            <h2 className="font-heading text-xs tracking-[0.14em] text-[#F8FAFC]/65 uppercase">
              {t.footer.contactTitle}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F8FAFC]/90">
              <li>
                <a
                  href={VERIFIED_CONTACT.emailHref}
                  className="transition-colors hover:text-[#D91A2A]"
                >
                  <span dir="ltr" className="inline-block">
                    {VERIFIED_CONTACT.email}
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={VERIFIED_CONTACT.phoneHref}
                  className="transition-colors hover:text-[#D91A2A]"
                >
                  <span dir="ltr" className="inline-block">
                    {VERIFIED_CONTACT.phoneDisplay}
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={VERIFIED_CONTACT.websiteHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#D91A2A]"
                >
                  <span dir="ltr" className="inline-block">
                    {VERIFIED_CONTACT.websiteDisplay}
                  </span>
                </a>
              </li>
              <li className="text-[#F8FAFC]/80">{t.footer.locationShort}</li>
            </ul>
          </div>
        </div>

        {/* Verified Inline Contact Strip */}
        <div className="mt-10 border-t border-white/15 pt-6">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-[#F8FAFC]/80">
            <span dir="ltr" className="inline-block">
              {VERIFIED_CONTACT.email}
            </span>
            <span aria-hidden="true" className="text-[#D91A2A]">
              •
            </span>
            <span dir="ltr" className="inline-block">
              {VERIFIED_CONTACT.phoneDisplay}
            </span>
            <span aria-hidden="true" className="text-[#D91A2A]">
              •
            </span>
            <span dir="ltr" className="inline-block">
              {VERIFIED_CONTACT.websiteDisplay}
            </span>
            <span aria-hidden="true" className="text-[#D91A2A]">
              •
            </span>
            <span>{t.footer.locationShort}</span>
          </div>

          {/* Proprietary Legal Notice */}
          <p className="mt-4 text-xs leading-relaxed text-[#F8FAFC]/65">{t.footer.legal}</p>
        </div>
      </div>
    </footer>
  );
};

