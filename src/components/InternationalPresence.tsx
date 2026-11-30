import React from 'react';
import { Globe, MapPin, ShieldCheck, Plane, CheckCircle2 } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../data/translations';

interface InternationalPresenceProps {
  currentLang: Language;
}

export const InternationalPresence: React.FC<InternationalPresenceProps> = ({
  currentLang,
}) => {
  const t = translations[currentLang];

  const hubs = [
    {
      city: t.international.barcelona.city,
      country: 'Catalunya / Espanya',
      role: t.international.barcelona.role,
      desc: t.international.barcelona.desc,
      flag: 'ES',
      type: 'Flagship & Central Atelier',
    },
    {
      city: t.international.antwerp.city,
      country: 'Bèlgica',
      role: t.international.antwerp.role,
      desc: t.international.antwerp.desc,
      flag: 'BE',
      type: 'Tall & Gemmologia GIA/HRD',
    },
    {
      city: t.international.paris.city,
      country: 'França',
      role: t.international.paris.role,
      desc: t.international.paris.desc,
      flag: 'FR',
      type: 'Saló Privat & Alta Joieria',
    },
    {
      city: t.international.milan.city,
      country: 'Itàlia',
      role: t.international.milan.role,
      desc: t.international.milan.desc,
      flag: 'IT',
      type: 'Orfebreria & Micro-Engastat',
    },
  ];

  const activeCountries = [
    'Espanya / Catalunya',
    'França',
    'Itàlia',
    'Suïssa (Ginebra & Zúric)',
    'Bèlgica',
    'Alemanya',
    'Regne Unit',
    'Àustria',
  ];

  return (
    <section id="international" className="py-20 lg:py-28 bg-[#F4EFE6] border-t border-b border-[#E2D8C9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.25em] text-[#8C7355] uppercase mb-3">
            <Globe className="w-3.5 h-3.5 text-[#A8834F]" />
            <span>{t.international.eyebrow}</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#1A1816] font-normal tracking-tight text-balance">
            {t.international.title}
          </h2>
          <p className="mt-4 text-[#5F574E] text-base sm:text-lg font-light leading-relaxed">
            {t.international.subtitle}
          </p>
        </div>

        {/* Narrative Split */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16 text-[#574F45] font-light leading-relaxed">
          <div className="p-6 sm:p-8 bg-[#FAF8F5] border border-[#E8E2D9] shadow-sm">
            <h3 className="font-serif text-xl text-[#1A1816] font-medium mb-3">
              Aliança d'Artesans Europeus
            </h3>
            <p className="text-sm sm:text-base">
              {t.international.p1}
            </p>
          </div>
          <div className="p-6 sm:p-8 bg-[#FAF8F5] border border-[#E8E2D9] shadow-sm">
            <h3 className="font-serif text-xl text-[#1A1816] font-medium mb-3">
              Comercialització & Projecció Global
            </h3>
            <p className="text-sm sm:text-base">
              {t.international.p2}
            </p>
          </div>
        </div>

        {/* 4 European Capitals Hub Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
          {hubs.map((hub) => (
            <div
              key={hub.city}
              className="p-6 bg-[#FAF8F5] border border-[#E5DDD0] hover:border-[#A8834F] hover:shadow-md transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] tracking-[0.2em] uppercase font-semibold text-[#8C7355]">
                    {hub.type}
                  </span>
                  <MapPin className="w-4 h-4 text-[#A8834F]" />
                </div>
                <h4 className="font-serif text-2xl font-medium text-[#1A1816] mb-1">
                  {hub.city}
                </h4>
                <p className="text-xs font-semibold text-[#8C7355] uppercase tracking-wider mb-3">
                  {hub.role}
                </p>
                <p className="text-xs text-[#6B6358] font-light leading-relaxed">
                  {hub.desc}
                </p>
              </div>
              <div className="mt-6 pt-3 border-t border-[#EFEAE2] flex items-center justify-between text-[11px] text-[#8C8276]">
                <span>Eix Europeu ELORA</span>
                <span className="font-medium text-[#1A1816]">Venda Web & Salons</span>
              </div>
            </div>
          ))}
        </div>

        {/* Global Distribution & White Glove Transport Banner */}
        <div className="bg-[#1A1816] text-[#FAF8F5] p-8 lg:p-10 border border-[#2D2A26] flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-medium tracking-[0.2em] uppercase text-[#EADBCE]">
              <ShieldCheck className="w-4 h-4 text-[#A8834F]" />
              <span>{t.international.whiteGloveShipping}</span>
            </div>
            <p className="font-serif text-xl sm:text-2xl font-light text-[#F4EFE6]">
              {t.international.expansionNotice}
            </p>
            <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#A89F94] pt-1">
              {activeCountries.map((c, i) => (
                <span key={c} className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3 h-3 text-[#A8834F]" />
                  <span>{c}</span>
                </span>
              ))}
            </div>
          </div>

          <div className="shrink-0 text-center lg:text-right border-t lg:border-t-0 lg:border-l border-[#332F2A] pt-4 lg:pt-0 lg:pl-8">
            <span className="text-[11px] uppercase tracking-widest text-[#A89F94] block">
              Clients Internacionals
            </span>
            <span className="font-serif text-2xl sm:text-3xl text-[#EADBCE] font-light block mt-1">
              24 Països
            </span>
            <span className="text-xs text-[#8C8276] mt-0.5 block">
              Servei de Consergeria Multilingüe
            </span>
          </div>
        </div>

      </div>
    </section>
  );
};
