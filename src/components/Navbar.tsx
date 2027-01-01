import React, { useEffect, useState } from 'react';
import type { AppRoute } from '../App';
import { useLanguage } from '../context/LanguageContext';
import { BrandLogo } from './BrandLogo';
import { CloseIcon, MenuIcon } from './Icons';

interface NavbarProps {
  route: AppRoute;
  onNavigate: (nextRoute: AppRoute, sectionId?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ route, onNavigate }) => {
  const { lang, setLang, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: Array<{ route: AppRoute; sectionId?: string; href: string; label: string }> = [
    { route: '/', sectionId: 'home', href: '/#home', label: t.nav.home },
    { route: '/', sectionId: 'services', href: '/#services', label: t.nav.services },
    { route: '/managed-it', href: '/managed-it', label: t.nav.managedIt },
    { route: '/', sectionId: 'about', href: '/#about', label: t.nav.about },
    { route: '/', sectionId: 'process', href: '/#process', label: t.nav.process },
    { route: route, sectionId: 'contact', href: `${route === '/' ? '' : route}#contact`, label: t.nav.contact },
  ];

  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    targetRoute: AppRoute,
    sectionId?: string,
  ) => {
    event.preventDefault();
    setMobileOpen(false);
    onNavigate(targetRoute, sectionId);
  };

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#415A77]/20 bg-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:bg-[#1B263B] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        {t.nav.skipToContent}
      </a>

      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Start Edge: Brand Logo */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/', undefined)}
          className="flex shrink-0 items-center focus-visible:outline-2"
          aria-label={t.brand.logoAlt}
        >
          <BrandLogo variant="header" />
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-5 lg:flex xl:gap-7">
          {navItems.map((item) => {
            const isActive = item.route === '/managed-it' && route === '/managed-it';
            return (
              <a
                key={`${item.route}-${item.sectionId ?? 'root'}`}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.route, item.sectionId)}
                aria-current={isActive ? 'page' : undefined}
                className={`font-heading whitespace-nowrap text-xs tracking-[0.06em] uppercase transition-colors ${
                  isActive
                    ? 'text-[#D91A2A] underline underline-offset-8 decoration-2'
                    : 'text-[#1B263B] hover:text-[#D91A2A]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* End Edge: Language Toggle + CTA */}
        <div className="hidden items-center gap-3 md:flex">
          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex items-center border border-[#415A77]/25 bg-[#F8FAFC] p-0.5"
          >
            <button
              type="button"
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
              className={`font-heading-en px-2.5 py-1.5 text-[11px] tracking-[0.08em] transition-colors cursor-pointer ${
                lang === 'en'
                  ? 'bg-[#1B263B] text-white'
                  : 'text-[#415A77] hover:text-[#1B263B]'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang('ar')}
              aria-pressed={lang === 'ar'}
              dir="ltr"
              className={`font-heading-en px-2.5 py-1.5 text-[11px] tracking-[0.08em] transition-colors cursor-pointer ${
                lang === 'ar'
                  ? 'bg-[#1B263B] text-white'
                  : 'text-[#415A77] hover:text-[#1B263B]'
              }`}
            >
              AR
            </button>
          </div>

          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, route, 'contact')}
            className="font-heading inline-flex items-center justify-center bg-[#D91A2A] px-4 py-2.5 text-xs tracking-[0.05em] text-white uppercase transition-colors hover:bg-[#b81523]"
          >
            {t.nav.cta}
          </a>
        </div>

        {/* Mobile Controls (< md): Compact Language Toggle + Hamburger */}
        <div className="flex items-center gap-2 md:hidden">
          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex items-center border border-[#415A77]/25 bg-[#F8FAFC] p-0.5"
          >
            <button
              type="button"
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
              className={`font-heading-en px-2 py-1 text-[11px] cursor-pointer ${
                lang === 'en' ? 'bg-[#1B263B] text-white' : 'text-[#415A77]'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang('ar')}
              aria-pressed={lang === 'ar'}
              dir="ltr"
              className={`font-heading-en px-2 py-1 text-[11px] cursor-pointer ${
                lang === 'ar' ? 'bg-[#1B263B] text-white' : 'text-[#415A77]'
              }`}
            >
              AR
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? t.nav.menuClose : t.nav.menuOpen}
            className="inline-flex h-10 w-10 items-center justify-center border border-[#415A77]/25 bg-white text-[#1B263B] cursor-pointer"
          >
            {mobileOpen ? (
              <CloseIcon className="text-[#1B263B]" size={20} />
            ) : (
              <MenuIcon className="text-[#1B263B]" size={20} />
            )}
          </button>
        </div>
      </div>

      {/* Tablet Nav Bar (md to lg) */}
      <nav
        aria-label="Tablet navigation"
        className="hidden border-t border-[#415A77]/15 bg-[#F8FAFC] px-6 py-2.5 md:flex md:items-center md:justify-center md:gap-7 lg:hidden"
      >
        {navItems.map((item) => {
          const isActive = item.route === '/managed-it' && route === '/managed-it';
          return (
            <a
              key={`tablet-${item.route}-${item.sectionId ?? 'root'}`}
              href={item.href}
              onClick={(e) => handleLinkClick(e, item.route, item.sectionId)}
              aria-current={isActive ? 'page' : undefined}
              className={`font-heading text-xs tracking-[0.05em] uppercase transition-colors ${
                isActive ? 'text-[#D91A2A]' : 'text-[#1B263B] hover:text-[#D91A2A]'
              }`}
            >
              {item.label}
            </a>
          );
        })}
      </nav>

      {/* Mobile Drawer (< md) */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-[#415A77]/20 bg-white px-4 pt-3 pb-5 md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-[#415A77]/15">
            {navItems.map((item) => {
              const isActive = item.route === '/managed-it' && route === '/managed-it';
              return (
                <a
                  key={`mobile-${item.route}-${item.sectionId ?? 'root'}`}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.route, item.sectionId)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`font-heading py-3 text-sm transition-colors ${
                    isActive ? 'text-[#D91A2A]' : 'text-[#1B263B] hover:text-[#D91A2A]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
          <div className="mt-4 pt-3 border-t border-[#415A77]/15">
            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, route, 'contact')}
              className="font-heading flex w-full items-center justify-center bg-[#D91A2A] px-4 py-3 text-xs tracking-[0.06em] text-white uppercase"
            >
              {t.nav.cta}
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

