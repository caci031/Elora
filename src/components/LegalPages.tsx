import React from 'react';
import { Cookie, FileText, FileWarning, Scale } from 'lucide-react';
import { Language, PageTab } from '../types';
import { SITE_LAST_UPDATED } from '../config/siteMeta';
import {
  LegalPageLocale,
  privacyPolicyContent,
  termsOfSaleContent,
} from '../data/policiesContent';
import { PolicySubNav } from './CustomerCarePages';

interface LegalDocumentViewProps {
  currentLang: Language;
  activePage: 'terms' | 'privacy';
  content: LegalPageLocale;
  icon: React.ReactNode;
  onNavigate: (tab: PageTab) => void;
}

const LegalDocumentView: React.FC<LegalDocumentViewProps> = ({
  currentLang,
  activePage,
  content,
  icon,
  onNavigate,
}) => {
  return (
    <div className="bg-[#FAFAF7]">
      <PolicySubNav
        currentLang={currentLang}
        activePage={activePage}
        onNavigate={onNavigate}
      />

      <section className="py-14 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Header */}
          <header className="space-y-4 pb-8 border-b border-[#E5DDD0]">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.25em] text-[#8C7355] uppercase">
              {icon}
              <span>{content.eyebrow}</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#1A1816] font-normal tracking-tight text-balance">
              {content.title}
            </h1>
            <p className="text-base text-[#5F574E] font-light leading-relaxed">
              {content.subtitle}
            </p>
            <p className="text-xs uppercase tracking-[0.18em] text-[#8C8276]">
              {content.lastUpdatedLabel}: {SITE_LAST_UPDATED}
            </p>
          </header>

          {/* Legal Sections */}
          <div className="space-y-6">
            {content.sections.map((section, idx) => (
              <article
                key={idx}
                className="bg-white border border-[#E5DDD0] p-6 sm:p-8 space-y-3"
              >
                <h2 className="font-serif text-xl sm:text-2xl text-[#1A1816] font-medium">
                  {section.title}
                </h2>
                {section.body.map((paragraph, pIdx) => (
                  <p
                    key={pIdx}
                    className="text-sm sm:text-base text-[#5C554B] font-light leading-relaxed"
                  >
                    {paragraph}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="space-y-2 pt-1 text-sm text-[#5C554B] font-light list-disc pl-5 leading-relaxed">
                    {section.bullets.map((bullet, bIdx) => (
                      <li key={bIdx}>{bullet}</li>
                    ))}
                  </ul>
                )}
                {section.pendingNote && (
                  <div className="mt-3 p-3.5 bg-[#F5EFE6] border border-[#DFC9A6] text-xs sm:text-sm text-[#6E5229] leading-relaxed">
                    {section.pendingNote}
                  </div>
                )}
              </article>
            ))}
          </div>

          {/* Pending Legal Info Summary */}
          <div className="bg-[#FAF8F4] border border-[#DFC9A6] p-6 space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#6E5229]">
              <FileWarning className="w-4 h-4 text-[#A8834F] shrink-0" />
              <span>{content.pendingTitle}</span>
            </div>
            <ul className="space-y-2 text-xs sm:text-sm text-[#5C554B] list-disc pl-5">
              {content.pendingItems.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
};

interface LegalPageProps {
  currentLang: Language;
  onNavigate: (tab: PageTab) => void;
}

export const TermsSalePage: React.FC<LegalPageProps> = ({
  currentLang,
  onNavigate,
}) => (
  <LegalDocumentView
    currentLang={currentLang}
    activePage="terms"
    content={termsOfSaleContent[currentLang]}
    icon={<Scale className="w-3.5 h-3.5 text-[#A8834F]" />}
    onNavigate={onNavigate}
  />
);

export const PrivacyCookiesPage: React.FC<LegalPageProps> = ({
  currentLang,
  onNavigate,
}) => (
  <LegalDocumentView
    currentLang={currentLang}
    activePage="privacy"
    content={privacyPolicyContent[currentLang]}
    icon={<Cookie className="w-3.5 h-3.5 text-[#A8834F]" />}
    onNavigate={onNavigate}
  />
);

export const LegalPageIcon = FileText;
