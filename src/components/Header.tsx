import React, { useState, useEffect } from 'react';
import { ShoppingBag, Heart, Menu, X, Globe, ShieldCheck } from 'lucide-react';
import { Language, PageTab } from '../types';
import { translations } from '../data/translations';

interface HeaderProps {
  currentLang: Language;
  onLanguageChange: (lang: Language) => void;
  activeTab: PageTab;
  onTabChange: (tab: PageTab, subSection?: 'story' | 'international') => void;
  cartCount: number;
  wishlistCount: number;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentLang,
  onLanguageChange,
  activeTab,
  onTabChange,
  cartCount,
  wishlistCount,
  onOpenCart,
  onOpenWishlist,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const t = translations[currentLang];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLabels: Record<
    Language,
    {
      home: string;
      catalog: string;
      about: string;
      tracking: string;
      blog: string;
      contact: string;
    }
  > = {
    ca: {
      home: 'Inici',
      catalog: 'Catàleg',
      about: 'Qui Som',
      tracking: 'Seguiment',
      blog: 'Blog',
      contact: 'Contacte',
    },
    es: {
      home: 'Inicio',
      catalog: 'Catálogo',
      about: 'Quiénes Somos',
      tracking: 'Seguimiento',
      blog: 'Blog',
      contact: 'Contacto',
    },
    en: {
      home: 'Home',
      catalog: 'Catalog',
      about: 'About Us',
      tracking: 'Tracking',
      blog: 'Blog',
      contact: 'Contact',
    },
  };

  const nl = navLabels[currentLang];

  const tabItems: { id: PageTab; href: string; label: string; highlight?: boolean }[] = [
    { id: 'home', href: '#inici', label: nl.home },
    { id: 'catalog', href: '#cataleg', label: nl.catalog, highlight: true },
    { id: 'about', href: '#qui-som', label: nl.about },
    { id: 'tracking', href: '#seguiment', label: nl.tracking },
    { id: 'blog', href: '#blog', label: nl.blog },
    { id: 'contact', href: '#contacte', label: nl.contact },
  ];

  const handleSelectTab = (tab: PageTab, subSection?: 'story' | 'international') => {
    setMobileMenuOpen(false);
    onTabChange(tab, subSection);
  };

  const languages: { code: Language; label: string; full: string }[] = [
    { code: 'ca', label: 'CA', full: 'Català' },
    { code: 'en', label: 'EN', full: 'English' },
    { code: 'es', label: 'ES', full: 'Español' },
  ];

  return (
    <>
      {/* Top Luxury Announcement Bar highlighting Web Shopping */}
      <div className="bg-[#1A1816] text-[#EADBCE] text-xs py-2 px-3 sm:px-4 text-center tracking-widest uppercase font-light border-b border-[#2D2A26] transition-colors">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
          <span className="hidden md:inline-flex items-center gap-1.5 text-[11px] opacity-80 shrink-0">
            <ShieldCheck className="w-3.5 h-3.5 text-[#A8834F]" />
            Boutique Oficial en Línia
          </span>
          <span className="mx-auto text-[10px] sm:text-xs leading-snug">
            Venda per web amb enviament blindat gratuït · Estoig artesanal ELORA inclòs
          </span>
          <span className="hidden md:inline-block text-[11px] opacity-80 shrink-0">
            Lliurament segur 24-48h
          </span>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#FAFAF7]/95 backdrop-blur-md shadow-[0_4px_20px_rgba(0,0,0,0.04)] border-b border-[#E8E2D9]'
            : 'bg-[#FAFAF7] border-b border-[#EFEAE2]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20 gap-2 sm:gap-6">
            {/* Zone 1: Brand Wordmark */}
            <div className="shrink-0 flex items-center">
              <a
                href="#inici"
                onClick={(e) => {
                  e.preventDefault();
                  handleSelectTab('home');
                }}
                className="group flex flex-col items-start cursor-pointer whitespace-nowrap shrink-0"
              >
                <span className="font-serif text-xl sm:text-3xl tracking-[0.2em] sm:tracking-[0.25em] font-medium text-[#1A1816] group-hover:text-[#A8834F] transition-colors">
                  ELORA
                </span>
                <span className="text-[8px] sm:text-[9px] tracking-[0.28em] sm:tracking-[0.35em] text-[#8C8276] uppercase font-sans -mt-1">
                  Haute Joaillerie
                </span>
              </a>
            </div>

            {/* Zone 2: Desktop Tabbed Navigation */}
            <nav
              aria-label="Navegació per pestanyes"
              role="tablist"
              className="hidden lg:flex items-center gap-4 xl:gap-7 text-xs font-medium tracking-[0.14em] uppercase text-[#3A3530]"
            >
              {tabItems.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <a
                    key={tab.id}
                    href={tab.href}
                    role="tab"
                    aria-selected={isActive}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      handleSelectTab(tab.id);
                    }}
                    className={`py-2 relative group cursor-pointer whitespace-nowrap shrink-0 transition-colors ${
                      isActive
                        ? 'text-[#1A1816] font-semibold'
                        : tab.highlight
                        ? 'text-[#1A1816] hover:text-[#A8834F]'
                        : 'text-[#5C554B] hover:text-[#A8834F]'
                    }`}
                  >
                    {tab.label}
                    <span
                      className={`absolute bottom-0 left-0 h-[1.5px] bg-[#A8834F] transition-all duration-300 ${
                        isActive ? 'w-full' : 'w-0 group-hover:w-full'
                      }`}
                    />
                  </a>
                );
              })}
            </nav>

            {/* Zone 3: Actions & Language Switcher (always shrink-0 so it NEVER clips or gets pushed off-screen) */}
            <div className="flex items-center gap-1.5 sm:gap-3.5 shrink-0">
              {/* Language Selector Dropdown (Desktop & Tablet; also accessible in mobile drawer) */}
              <div className="relative hidden sm:block">
                <button
                  onClick={() => setLangDropdownOpen(!langDropdownOpen)}
                  className="flex items-center gap-1 text-xs font-medium tracking-wider uppercase text-[#3A3530] hover:text-[#A8834F] transition-colors py-1.5 px-2 rounded border border-transparent hover:border-[#E8E2D9] cursor-pointer"
                  title="Canviar idioma"
                  aria-label="Language selection"
                >
                  <Globe className="w-3.5 h-3.5 text-[#8C8276] shrink-0" />
                  <span>{currentLang.toUpperCase()}</span>
                </button>

                {langDropdownOpen && (
                  <div
                    className="absolute right-0 mt-2 w-36 bg-[#FAFAF7] border border-[#DED7CB] shadow-lg rounded-none py-1 z-50 text-xs"
                    onMouseLeave={() => setLangDropdownOpen(false)}
                  >
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => {
                          onLanguageChange(lang.code);
                          setLangDropdownOpen(false);
                        }}
                        className={`w-full text-left px-3 py-2 flex items-center justify-between hover:bg-[#F2ECE3] transition-colors cursor-pointer ${
                          currentLang === lang.code
                            ? 'text-[#A8834F] font-semibold bg-[#F7F2EB]'
                            : 'text-[#3A3530]'
                        }`}
                      >
                        <span>{lang.full}</span>
                        <span className="text-[10px] text-[#8C8276] uppercase">
                          {lang.label}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Wishlist Button */}
              <button
                onClick={onOpenWishlist}
                className="relative p-2 text-[#3A3530] hover:text-[#A8834F] transition-colors cursor-pointer shrink-0"
                aria-label="Llista de Desitjos"
                title="Peces Desades"
              >
                <Heart className="w-5 h-5 stroke-[1.5]" />
                {wishlistCount > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 bg-[#A8834F] text-white text-[10px] font-semibold rounded-full flex items-center justify-center">
                    {wishlistCount}
                  </span>
                )}
              </button>

              {/* Shopping Bag Button */}
              <button
                onClick={onOpenCart}
                className="relative flex items-center gap-1.5 sm:gap-2 py-2 px-2.5 sm:px-4 bg-[#1A1816] text-[#FAF8F5] hover:bg-[#A8834F] transition-all duration-200 cursor-pointer shrink-0 shadow-sm active:scale-[0.98]"
                aria-label="Cistella de compra"
                title="Veure Cistella"
              >
                <ShoppingBag className="w-4 h-4 text-[#EADBCE] stroke-[1.5] shrink-0" />
                <span className="text-[11px] sm:text-xs font-medium tracking-wider uppercase whitespace-nowrap">
                  <span className="hidden sm:inline">Cistella </span>
                  <span className="text-[#EADBCE]">({cartCount})</span>
                </span>
              </button>

              {/* Mobile Menu Hamburger */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 text-[#1A1816] hover:text-[#A8834F] transition-colors cursor-pointer shrink-0"
                aria-label={mobileMenuOpen ? 'Tancar menú' : 'Obrir menú'}
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile & Tablet Direct Tab Strip (Always visible below lg for one-tap tab switching) */}
        <div className="lg:hidden border-t border-[#EFEAE2] bg-[#FAF8F5]">
          <nav
            aria-label="Pestanyes mòbil"
            role="tablist"
            className="max-w-7xl mx-auto px-3 sm:px-6 flex items-center gap-5 overflow-x-auto no-scrollbar"
          >
            {tabItems.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <a
                  key={tab.id}
                  href={tab.href}
                  role="tab"
                  aria-selected={isActive}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    handleSelectTab(tab.id);
                  }}
                  className={`py-2.5 text-[11px] tracking-[0.14em] uppercase whitespace-nowrap shrink-0 border-b-2 transition-colors cursor-pointer ${
                    isActive
                      ? 'border-[#A8834F] text-[#1A1816] font-semibold'
                      : 'border-transparent text-[#6B6358] hover:text-[#1A1816]'
                  }`}
                >
                  {tab.label}
                </a>
              );
            })}
          </nav>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#FAFAF7] border-b border-[#E8E2D9] px-5 py-5 shadow-xl animate-fadeIn max-h-[calc(100dvh-105px)] overflow-y-auto">
            <nav
              aria-label="Navegació completa mòbil"
              className="flex flex-col gap-1.5 text-sm font-medium tracking-[0.16em] uppercase text-[#3A3530]"
            >
              {tabItems.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <a
                    key={tab.id}
                    href={tab.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleSelectTab(tab.id);
                    }}
                    className={`text-left py-2.5 px-2 border-b border-[#F0EAE1] transition-colors flex items-center justify-between ${
                      isActive ? 'text-[#A8834F] font-semibold bg-[#F5EFE6]/60' : 'hover:text-[#A8834F]'
                    }`}
                  >
                    <span>{tab.label}</span>
                    {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#A8834F]" />}
                  </a>
                );
              })}

              <a
                href="#qui-som-internacional"
                onClick={(e) => {
                  e.preventDefault();
                  handleSelectTab('about', 'international');
                }}
                className="text-left py-2.5 px-2 border-b border-[#F0EAE1] hover:text-[#A8834F] transition-colors"
              >
                {t.nav.international}
              </a>

              {/* Mobile Client Care & Legal Quick Links */}
              <div className="pt-3 pb-1 border-b border-[#F0EAE1] space-y-1">
                <span className="text-[10px] tracking-[0.2em] text-[#8C8276] uppercase px-2 block">
                  {currentLang === 'es'
                    ? 'Envíos, Devoluciones & Legal'
                    : currentLang === 'en'
                    ? 'Shipping, Returns & Legal'
                    : 'Enviaments, Devolucions & Legal'}
                </span>
                <div className="grid grid-cols-2 gap-1 text-[11px] tracking-wider">
                  <a
                    href="#enviaments"
                    onClick={(e) => {
                      e.preventDefault();
                      handleSelectTab('shipping');
                    }}
                    className={`py-2 px-2 transition-colors ${
                      activeTab === 'shipping' ? 'text-[#A8834F] font-semibold' : 'text-[#5C554B] hover:text-[#A8834F]'
                    }`}
                  >
                    {currentLang === 'es'
                      ? 'Envíos Internacionales'
                      : currentLang === 'en'
                      ? 'Intl Shipping'
                      : 'Enviaments'}
                  </a>
                  <a
                    href="#devolucions"
                    onClick={(e) => {
                      e.preventDefault();
                      handleSelectTab('returns');
                    }}
                    className={`py-2 px-2 transition-colors ${
                      activeTab === 'returns' ? 'text-[#A8834F] font-semibold' : 'text-[#5C554B] hover:text-[#A8834F]'
                    }`}
                  >
                    {currentLang === 'es'
                      ? 'Devoluciones'
                      : currentLang === 'en'
                      ? 'Returns (30d)'
                      : 'Devolucions'}
                  </a>
                  <a
                    href="#condicions-venda"
                    onClick={(e) => {
                      e.preventDefault();
                      handleSelectTab('terms');
                    }}
                    className={`py-2 px-2 transition-colors ${
                      activeTab === 'terms' ? 'text-[#A8834F] font-semibold' : 'text-[#5C554B] hover:text-[#A8834F]'
                    }`}
                  >
                    {currentLang === 'es'
                      ? 'Condiciones Venta'
                      : currentLang === 'en'
                      ? 'Terms of Sale'
                      : 'Condicions Venda'}
                  </a>
                  <a
                    href="#privacitat-cookies"
                    onClick={(e) => {
                      e.preventDefault();
                      handleSelectTab('privacy');
                    }}
                    className={`py-2 px-2 transition-colors ${
                      activeTab === 'privacy' ? 'text-[#A8834F] font-semibold' : 'text-[#5C554B] hover:text-[#A8834F]'
                    }`}
                  >
                    {currentLang === 'es'
                      ? 'Privacidad'
                      : currentLang === 'en'
                      ? 'Privacy & Cookies'
                      : 'Privacitat'}
                  </a>
                </div>
              </div>

              {/* Mobile Language Selector */}
              <div className="pt-3 flex items-center gap-3">
                <span className="text-xs text-[#8C8276] uppercase tracking-wider">Idioma:</span>
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => onLanguageChange(lang.code)}
                    className={`text-xs px-2.5 py-1.5 border transition-colors cursor-pointer ${
                      currentLang === lang.code
                        ? 'border-[#1A1816] bg-[#1A1816] text-[#FAF8F5]'
                        : 'border-[#DED7CB] text-[#3A3530]'
                    }`}
                  >
                    {lang.label}
                  </button>
                ))}
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
};
