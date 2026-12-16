import React from 'react';
import { Globe, MapPin, ShieldCheck, Plane, CheckCircle2, ArrowRight, RotateCcw } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../data/translations';

interface InternationalPresenceProps {
  currentLang: Language;
  onOpenShipping?: () => void;
  onOpenReturns?: () => void;
}

const shippingBoxCopy: Record<
  Language,
  {
    allianceTitle: string;
    globalTitle: string;
    intlClients: string;
    countriesCount: string;
    conciergeLabel: string;
    shippingEyebrow: string;
    shippingTitle: string;
    euTitle: string;
    euText: string;
    nonEuTitle: string;
    nonEuText: string;
    customsNote: string;
    viewShippingBtn: string;
    viewReturnsBtn: string;
  }
> = {
  ca: {
    allianceTitle: "Aliança d'Artesans Europeus",
    globalTitle: 'Comercialització & Projecció Global',
    intlClients: 'Clients Internacionals',
    countriesCount: '24 Països',
    conciergeLabel: 'Servei de Consergeria Multilingüe',
    shippingEyebrow: 'Logística B2C · Dins i Fora de la UE',
    shippingTitle: 'Enviaments Assegurats, Terminis i Duanes',
    euTitle: 'Unió Europea (UE)',
    euText: 'Enviament blindat gratuït en 24–48 hores (peces en estoc), 100% assegurat i sense aranzels duaners.',
    nonEuTitle: 'Fora de la Unió Europea',
    nonEuText:
      'Transport internacional 100% assegurat. Termini i tarifa fora UE [pendent de completar]; poden aplicar-se aranzels i impostos locals en destinació.',
    customsNote:
      'Totes les joies inclouen assegurança integral fins al lliurament amb signatura.',
    viewShippingBtn: 'Detall d’Enviaments i Duanes',
    viewReturnsBtn: 'Devolucions (30 dies)',
  },
  es: {
    allianceTitle: 'Alianza de Artesanos Europeos',
    globalTitle: 'Comercialización & Proyección Global',
    intlClients: 'Clientes Internacionales',
    countriesCount: '24 Países',
    conciergeLabel: 'Servicio de Conserjería Multilingüe',
    shippingEyebrow: 'Logística B2C · Dentro y Fuera de la UE',
    shippingTitle: 'Envíos Asegurados, Plazos y Aduanas',
    euTitle: 'Unión Europea (UE)',
    euText: 'Envío blindado gratuito en 24–48 horas (piezas en stock), 100% asegurado y sin aranceles aduaneros.',
    nonEuTitle: 'Fuera de la Unión Europea',
    nonEuText:
      'Transporte internacional 100% asegurado. Plazo y tarifa fuera UE [pendiente de completar]; pueden aplicarse aranceles e impuestos locales en destino.',
    customsNote:
      'Todas las joyas incluyen seguro integral hasta la entrega con firma.',
    viewShippingBtn: 'Detalle de Envíos y Aduanas',
    viewReturnsBtn: 'Devoluciones (30 días)',
  },
  en: {
    allianceTitle: 'European Artisan Alliance',
    globalTitle: 'Global B2C Reach & Logistics',
    intlClients: 'International Clients',
    countriesCount: '24 Countries',
    conciergeLabel: 'Multilingual Concierge Service',
    shippingEyebrow: 'B2C Logistics · EU & Worldwide',
    shippingTitle: 'Insured Shipping, Timeframes & Customs',
    euTitle: 'European Union (EU)',
    euText: 'Complimentary 100% insured armored delivery in 24–48 hours (in-stock pieces), with no customs duties.',
    nonEuTitle: 'Outside the European Union',
    nonEuText:
      '100% insured international courier. Non-EU lead time & fee [to be completed]; local import duties and taxes may apply at destination.',
    customsNote:
      'Every parcel is fully insured until signed hand delivery.',
    viewShippingBtn: 'Full Shipping & Customs Info',
    viewReturnsBtn: 'Returns (30 Days)',
  },
};

export const InternationalPresence: React.FC<InternationalPresenceProps> = ({
  currentLang,
  onOpenShipping,
  onOpenReturns,
}) => {
  const t = translations[currentLang];
  const sc = shippingBoxCopy[currentLang];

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
              {sc.allianceTitle}
            </h3>
            <p className="text-sm sm:text-base">
              {t.international.p1}
            </p>
          </div>
          <div className="p-6 sm:p-8 bg-[#FAF8F5] border border-[#E8E2D9] shadow-sm">
            <h3 className="font-serif text-xl text-[#1A1816] font-medium mb-3">
              {sc.globalTitle}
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

        {/* EU & Non-EU Shipping Overview Panel */}
        <div className="bg-[#FAF8F5] border border-[#DFD5C5] p-6 sm:p-8 lg:p-10 mb-8 space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-[#EAE3D8] pb-5">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.22em] text-[#8C7355] uppercase mb-2">
                <Plane className="w-3.5 h-3.5 text-[#A8834F]" />
                <span>{sc.shippingEyebrow}</span>
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#1A1816] font-normal">
                {sc.shippingTitle}
              </h3>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              {onOpenShipping && (
                <button
                  type="button"
                  onClick={onOpenShipping}
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#1A1816] hover:bg-[#A8834F] text-[#FAF8F5] text-xs font-medium tracking-[0.16em] uppercase transition-colors cursor-pointer"
                >
                  <span>{sc.viewShippingBtn}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
              {onOpenReturns && (
                <button
                  type="button"
                  onClick={onOpenReturns}
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-white border border-[#DED7CB] hover:border-[#A8834F] text-[#1A1816] text-xs font-medium tracking-[0.16em] uppercase transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5 text-[#A8834F]" />
                  <span>{sc.viewReturnsBtn}</span>
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-5 bg-white border border-[#EAE3D8] space-y-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#1A1816] block">
                {sc.euTitle}
              </span>
              <p className="text-sm text-[#5C554B] font-light leading-relaxed">
                {sc.euText}
              </p>
            </div>
            <div className="p-5 bg-white border border-[#EAE3D8] space-y-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#1A1816] block">
                {sc.nonEuTitle}
              </span>
              <p className="text-sm text-[#5C554B] font-light leading-relaxed">
                {sc.nonEuText}
              </p>
            </div>
          </div>

          <p className="text-xs text-[#736B61] flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#A8834F] shrink-0" />
            <span>{sc.customsNote}</span>
          </p>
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
              {activeCountries.map((c) => (
                <span key={c} className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3 h-3 text-[#A8834F]" />
                  <span>{c}</span>
                </span>
              ))}
            </div>
          </div>

          <div className="shrink-0 text-center lg:text-right border-t lg:border-t-0 lg:border-l border-[#332F2A] pt-4 lg:pt-0 lg:pl-8">
            <span className="text-[11px] uppercase tracking-widest text-[#A89F94] block">
              {sc.intlClients}
            </span>
            <span className="font-serif text-2xl sm:text-3xl text-[#EADBCE] font-light block mt-1">
              {sc.countriesCount}
            </span>
            <span className="text-xs text-[#8C8276] mt-0.5 block">
              {sc.conciergeLabel}
            </span>
          </div>
        </div>

      </div>
    </section>
  );
};
