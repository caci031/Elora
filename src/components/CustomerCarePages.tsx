import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  FileWarning,
  Globe,
  PackageCheck,
  Plane,
  RotateCcw,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { Language, PageTab } from '../types';
import {
  policySubNavLabels,
  returnsPolicyContent,
  shippingPolicyContent,
} from '../data/policiesContent';

interface PolicySubNavProps {
  currentLang: Language;
  activePage: Extract<PageTab, 'shipping' | 'returns' | 'terms' | 'privacy'>;
  onNavigate: (tab: PageTab) => void;
}

export const PolicySubNav: React.FC<PolicySubNavProps> = ({
  currentLang,
  activePage,
  onNavigate,
}) => {
  const nav = policySubNavLabels[currentLang];

  return (
    <div className="bg-[#FAF8F4] border-b border-[#E8E2D9] py-4 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.2em] text-[#8C7355] hover:text-[#1A1816] uppercase transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{nav.backHome}</span>
          </button>
          <span className="text-[#DED7CB]" aria-hidden="true">
            |
          </span>
          <button
            type="button"
            onClick={() => onNavigate('catalog')}
            className="text-[11px] font-medium tracking-[0.18em] text-[#5C554B] hover:text-[#A8834F] uppercase transition-colors cursor-pointer"
          >
            {nav.backCatalog}
          </button>
        </div>

        <div
          className="flex items-center gap-1.5 p-1 bg-[#EBE5DB] border border-[#DDD5C7] overflow-x-auto no-scrollbar max-w-full"
          role="tablist"
          aria-label="Customer Care & Legal Navigation"
        >
          {nav.items.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onNavigate(item.id)}
                className={`px-3 sm:px-4 py-2 text-[11px] sm:text-xs font-medium tracking-wider uppercase transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-[#1A1816] text-[#FAF8F5]'
                    : 'text-[#5C554B] hover:text-[#1A1816]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

interface ShippingPolicyPageProps {
  currentLang: Language;
  onNavigate: (tab: PageTab) => void;
}

export const ShippingPolicyPage: React.FC<ShippingPolicyPageProps> = ({
  currentLang,
  onNavigate,
}) => {
  const c = shippingPolicyContent[currentLang];

  return (
    <div className="bg-[#FAFAF7]">
      <PolicySubNav
        currentLang={currentLang}
        activePage="shipping"
        onNavigate={onNavigate}
      />

      <section className="py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {/* Header */}
          <div className="max-w-3xl space-y-4">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.25em] text-[#8C7355] uppercase">
              <Plane className="w-3.5 h-3.5 text-[#A8834F]" />
              <span>{c.eyebrow}</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#1A1816] font-normal tracking-tight text-balance">
              {c.title}
            </h1>
            <p className="text-base sm:text-lg text-[#5F574E] font-light leading-relaxed">
              {c.subtitle}
            </p>
          </div>

          {/* EU vs Non-EU Comparison Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            {/* Zone 1: EU */}
            <div className="bg-white border border-[#E5DDD0] p-6 sm:p-8 flex flex-col justify-between space-y-6 shadow-[0_8px_24px_rgba(26,24,22,0.04)]">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#8C7355]">
                    {c.euCard.badge}
                  </span>
                  <Truck className="w-4 h-4 text-[#A8834F] shrink-0" />
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl text-[#1A1816] font-normal">
                  {c.euCard.title}
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-4 border-y border-[#EFEAE2]">
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-[#8C8276] block">
                      {c.euCard.timeframeLabel}
                    </span>
                    <span className="text-sm font-semibold text-[#1A1816] block mt-1">
                      {c.euCard.timeframeValue}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-[#8C8276] block">
                      {c.euCard.costLabel}
                    </span>
                    <span className="text-sm font-semibold text-[#386641] block mt-1">
                      {c.euCard.costValue}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-[#8C8276] block">
                      {c.euCard.customsLabel}
                    </span>
                    <span className="text-sm font-medium text-[#1A1816] block mt-1">
                      {c.euCard.customsValue}
                    </span>
                  </div>
                </div>

                <ul className="space-y-2.5 text-sm text-[#5C554B] font-light">
                  {c.euCard.details.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#A8834F] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Zone 2: Non-EU */}
            <div className="bg-[#FAF8F4] border border-[#DDD3C2] p-6 sm:p-8 flex flex-col justify-between space-y-6 shadow-[0_8px_24px_rgba(26,24,22,0.04)]">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#8C7355]">
                    {c.nonEuCard.badge}
                  </span>
                  <Globe className="w-4 h-4 text-[#A8834F] shrink-0" />
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl text-[#1A1816] font-normal">
                  {c.nonEuCard.title}
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-4 border-y border-[#E5DDD0]">
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-[#8C8276] block">
                      {c.nonEuCard.timeframeLabel}
                    </span>
                    <span className="text-xs font-medium text-[#6E5229] bg-[#EFE4D2] border border-[#DFC9A6] px-2 py-1 inline-block mt-1">
                      {c.nonEuCard.timeframeValue}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-[#8C8276] block">
                      {c.nonEuCard.costLabel}
                    </span>
                    <span className="text-xs font-medium text-[#6E5229] bg-[#EFE4D2] border border-[#DFC9A6] px-2 py-1 inline-block mt-1">
                      {c.nonEuCard.costValue}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-[#8C8276] block">
                      {c.nonEuCard.customsLabel}
                    </span>
                    <span className="text-sm font-medium text-[#1A1816] block mt-1">
                      {c.nonEuCard.customsValue}
                    </span>
                  </div>
                </div>

                <ul className="space-y-2.5 text-sm text-[#5C554B] font-light">
                  {c.nonEuCard.details.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#A8834F] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* 100% Insured Armored Shipping Block */}
          <div className="bg-[#1A1816] text-[#FAF8F5] p-6 sm:p-10 border border-[#2D2A26] space-y-8">
            <div className="max-w-3xl space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.22em] text-[#EADBCE] uppercase">
                <ShieldCheck className="w-4 h-4 text-[#A8834F]" />
                <span>{c.insuredSection.eyebrow}</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl text-[#FAF8F5] font-normal">
                {c.insuredSection.title}
              </h2>
              <p className="text-sm sm:text-base text-[#C4B9AA] font-light leading-relaxed">
                {c.insuredSection.description}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t border-[#2D2A26]">
              {c.insuredSection.pillars.map((pillar) => (
                <div key={pillar.title} className="space-y-1.5">
                  <h3 className="font-serif text-lg text-[#EADBCE]">{pillar.title}</h3>
                  <p className="text-xs sm:text-sm text-[#A89F93] font-light leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Customs, Duties & Local Taxes Clarification */}
          <div className="bg-white border border-[#E5DDD0] p-6 sm:p-10 space-y-4">
            <h2 className="font-serif text-2xl sm:text-3xl text-[#1A1816] font-normal">
              {c.customsSection.title}
            </h2>
            <div className="space-y-3 text-sm sm:text-base text-[#5C554B] font-light leading-relaxed max-w-4xl">
              {c.customsSection.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
            <div className="p-4 bg-[#F5EFE6] border border-[#DFC9A6] text-xs sm:text-sm text-[#6E5229] leading-relaxed">
              {c.customsSection.pendingBanner}
            </div>
          </div>

          {/* Pending Data Checklist + Action Links */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-8 bg-[#FAF8F4] border border-[#DFC9A6] p-6 space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#6E5229]">
                <FileWarning className="w-4 h-4 text-[#A8834F] shrink-0" />
                <span>{c.pendingTitle}</span>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-[#5C554B] list-disc pl-5">
                {c.pendingItems.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-3">
              <button
                type="button"
                onClick={() => onNavigate('tracking')}
                className="w-full py-3.5 px-5 bg-[#1A1816] hover:bg-[#A8834F] text-[#FAF8F5] text-xs font-medium tracking-[0.18em] uppercase transition-colors flex items-center justify-between cursor-pointer"
              >
                <span>
                  {currentLang === 'es'
                    ? 'Ir al Seguimiento'
                    : currentLang === 'en'
                    ? 'Open Shipment Tracking'
                    : 'Anar al Seguiment'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('returns')}
                className="w-full py-3.5 px-5 bg-white border border-[#DED7CB] hover:border-[#A8834F] text-[#1A1816] text-xs font-medium tracking-[0.18em] uppercase transition-colors flex items-center justify-between cursor-pointer"
              >
                <span>
                  {currentLang === 'es'
                    ? 'Ver Política de Devoluciones'
                    : currentLang === 'en'
                    ? 'View Return Policy'
                    : 'Veure Política de Devolucions'}
                </span>
                <ArrowRight className="w-4 h-4 text-[#A8834F]" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

interface ReturnsPolicyPageProps {
  currentLang: Language;
  onNavigate: (tab: PageTab) => void;
}

export const ReturnsPolicyPage: React.FC<ReturnsPolicyPageProps> = ({
  currentLang,
  onNavigate,
}) => {
  const c = returnsPolicyContent[currentLang];

  return (
    <div className="bg-[#FAFAF7]">
      <PolicySubNav
        currentLang={currentLang}
        activePage="returns"
        onNavigate={onNavigate}
      />

      <section className="py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {/* Header */}
          <div className="max-w-3xl space-y-4">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.25em] text-[#8C7355] uppercase">
              <RotateCcw className="w-3.5 h-3.5 text-[#A8834F]" />
              <span>{c.eyebrow}</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#1A1816] font-normal tracking-tight text-balance">
              {c.title}
            </h1>
            <p className="text-base sm:text-lg text-[#5F574E] font-light leading-relaxed">
              {c.subtitle}
            </p>
          </div>

          {/* 30 Days Highlight Banner */}
          <div className="bg-[#1A1816] text-[#FAF8F5] p-6 sm:p-10 border border-[#2D2A26] grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-4 border-b md:border-b-0 md:border-r border-[#332F2A] pb-4 md:pb-0 md:pr-6">
              <span className="font-serif text-4xl sm:text-5xl text-[#EADBCE] font-normal block">
                {c.highlightBanner.days}
              </span>
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#A8834F] block mt-1">
                {c.highlightBanner.label}
              </span>
            </div>
            <div className="md:col-span-8">
              <p className="text-sm sm:text-base text-[#D8CEBE] font-light leading-relaxed">
                {c.highlightBanner.desc}
              </p>
            </div>
          </div>

          {/* Step-by-Step Return Process */}
          <div className="space-y-6">
            <h2 className="font-serif text-2xl sm:text-3xl text-[#1A1816] font-normal">
              {c.stepsTitle}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {c.steps.map((item) => (
                <div
                  key={item.step}
                  className="bg-white border border-[#E5DDD0] p-6 flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <span className="font-serif text-2xl text-[#A8834F] block">
                      {item.step}
                    </span>
                    <h3 className="font-serif text-xl text-[#1A1816] font-medium">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#5C554B] font-light leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Conditions + Notes */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 bg-white border border-[#E5DDD0] p-6 sm:p-8 space-y-5">
              <div className="flex items-center gap-2">
                <PackageCheck className="w-5 h-5 text-[#A8834F]" />
                <h2 className="font-serif text-2xl text-[#1A1816] font-normal">
                  {c.conditionsTitle}
                </h2>
              </div>
              <ul className="space-y-3 text-sm text-[#5C554B] font-light leading-relaxed">
                {c.conditions.map((cond, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#A8834F] shrink-0 mt-0.5" />
                    <span>{cond}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 bg-[#FAF8F4] border border-[#E5DDD0] p-6 sm:p-8 space-y-5 flex flex-col justify-between">
              <div className="space-y-4">
                <h2 className="font-serif text-2xl text-[#1A1816] font-normal">
                  {c.importantNotesTitle}
                </h2>
                <div className="space-y-3">
                  {c.importantNotes.map((note, idx) => (
                    <div
                      key={idx}
                      className={`p-3.5 border text-xs sm:text-sm leading-relaxed ${
                        note.isPending
                          ? 'bg-[#F5EFE6] border-[#DFC9A6] text-[#6E5229]'
                          : 'bg-white border-[#E5DDD0] text-[#5C554B]'
                      }`}
                    >
                      <span className="font-semibold block text-[#1A1816] mb-1">
                        {note.label}
                      </span>
                      <span>{note.text}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="w-full py-3.5 px-5 bg-[#1A1816] hover:bg-[#A8834F] text-[#FAF8F5] text-xs font-medium tracking-[0.18em] uppercase transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>{c.ctaContact}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Pending Business Confirmation Box */}
          <div className="bg-[#FAF8F4] border border-[#DFC9A6] p-6 space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#6E5229]">
              <FileWarning className="w-4 h-4 text-[#A8834F] shrink-0" />
              <span>{c.pendingTitle}</span>
            </div>
            <ul className="space-y-2 text-xs sm:text-sm text-[#5C554B] list-disc pl-5">
              {c.pendingItems.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
};
