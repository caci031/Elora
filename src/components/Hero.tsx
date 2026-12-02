import React from 'react';
import { ArrowRight, Gem, ShoppingBag, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../data/translations';
import { heroJewelryImg } from '../assets/images';

interface HeroProps {
  currentLang: Language;
  onDiscoverClick: () => void;
  onExploreBestSellers: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  currentLang,
  onDiscoverClick,
  onExploreBestSellers,
}) => {
  const t = translations[currentLang];

  return (
    <section className="relative overflow-hidden bg-[#F7F5F0] border-b border-[#E8E2D9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Brand Statement & Typography */}
          <div className="lg:col-span-6 flex flex-col justify-center space-y-6 lg:pr-6 z-10">
            {/* Subtle Eyebrow */}
            <div className="flex items-center gap-2.5 text-xs font-semibold tracking-[0.25em] text-[#8C7355] uppercase">
              <span className="w-6 h-[1px] bg-[#A8834F]"></span>
              <span>Boutique en Línia & Alta Joieria</span>
            </div>

            {/* Main Brand Title & Tagline */}
            <div className="space-y-3">
              <span className="block font-serif text-3xl sm:text-4xl lg:text-5xl tracking-[0.2em] font-light text-[#1A1816] uppercase">
                ELORA
              </span>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#1A1816] font-normal leading-[1.12] tracking-tight text-balance">
                Elegància atemporal, feta per brillar
              </h1>
            </div>

            {/* Description Subtitle */}
            <p className="text-base sm:text-lg text-[#554F47] font-light leading-relaxed max-w-xl">
              Creacions d’alta joieria en or massís de 18 quirats, diamants naturals certificats i pedres precioses. Ara disponibles per a <strong className="font-medium text-[#1A1816]">compra directa a través de la nostra web</strong> amb enviament blindat d’alta seguretat i estoig artesanal de regal.
            </p>

            {/* Quote Touch */}
            <div className="py-2.5 flex flex-wrap items-center gap-2 sm:gap-3 text-xs tracking-wider uppercase text-[#8C8276] border-y border-[#E8E2D9]/80 my-2">
              <Gem className="w-3.5 h-3.5 text-[#A8834F] shrink-0" />
              <span className="italic font-serif text-sm text-[#3A3530]">
                "Joies que expliquen la teva història"
              </span>
              <span className="text-[10px] text-[#A8834F] font-semibold uppercase tracking-widest sm:ml-auto">
                Venda Online Oficial
              </span>
            </div>

            {/* CTAs */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button
                onClick={onExploreBestSellers}
                className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#1A1816] text-[#FAF8F5] text-xs font-medium tracking-[0.2em] uppercase transition-all duration-300 hover:bg-[#A8834F] hover:shadow-lg cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4 text-[#EADBCE]" />
                <span>
                  {currentLang === 'es'
                    ? 'Explorar el Catálogo'
                    : currentLang === 'en'
                    ? 'Explore Catalog'
                    : 'Explorar el Catàleg'}
                </span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>

              <button
                onClick={onDiscoverClick}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-[#B3A899] text-[#1A1816] hover:bg-[#EFEAE2] text-xs font-medium tracking-[0.2em] uppercase transition-colors cursor-pointer"
              >
                <span>
                  {currentLang === 'es'
                    ? 'Conoce la Maison'
                    : currentLang === 'en'
                    ? 'Discover the Maison'
                    : 'Descobrir la Maison'}
                </span>
              </button>
            </div>

            {/* Trust Marks Strip (Adjacency & Web Sale highlights) */}
            <div className="pt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 border-t border-[#E8E2D9] text-[#736B61]">
              <div className="flex flex-col space-y-1">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#1A1816]">
                  Venda Directa Web
                </span>
                <span className="text-[11px] text-[#8C8276]">
                  Garantia Oficial ELORA
                </span>
              </div>
              <div className="flex flex-col space-y-1">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#1A1816]">
                  Or 18K Fairmined
                </span>
                <span className="text-[11px] text-[#8C8276]">
                  Diamants GIA / HRD
                </span>
              </div>
              <div className="flex flex-col space-y-1">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#1A1816]">
                  Lliurament Blindat
                </span>
                <span className="text-[11px] text-[#8C8276]">
                  Gratuït en 24-48h
                </span>
              </div>
            </div>

          </div>

          {/* Right Column: Hero Visual Showcase */}
          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              {/* Subtle Luxury Frame Background */}
              <div className="absolute -inset-4 bg-[#EDE5D8]/60 -rotate-1 rounded-none -z-10 hidden sm:block"></div>
              
              <div className="relative overflow-hidden bg-[#EDE7DD] shadow-[0_20px_50px_rgba(26,24,22,0.12)] border border-[#E0D7C9]">
                <img
                  src={heroJewelryImg}
                  alt="Campanya Editorial ELORA Alta Joieria"
                  className="w-full h-[400px] sm:h-[560px] lg:h-[620px] object-cover object-center transform hover:scale-105 transition-transform duration-1000 ease-out"
                  referrerPolicy="no-referrer"
                />

                {/* Floating Art Badge */}
                <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 bg-[#FAFAF7]/95 backdrop-blur-md p-3.5 sm:p-5 border border-[#E8E2D9] shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4">
                  <div className="min-w-0">
                    <span className="text-[10px] tracking-[0.22em] uppercase text-[#8C7355] block font-medium">
                      Peca Destacada Boutique Web
                    </span>
                    <h3 className="font-serif text-base sm:text-lg text-[#1A1816] font-medium tracking-wide">
                      Collier Soleil Royal & Arracades Étoile
                    </h3>
                    <span className="text-[11px] text-[#386641] font-medium block mt-0.5">
                      ✓ En estoc per a enviament immediat a domicili
                    </span>
                  </div>
                  <div className="sm:text-right shrink-0 sm:pl-4 pt-2 sm:pt-0 border-t sm:border-t-0 sm:border-l border-[#E8E2D9] flex sm:block items-center justify-between">
                    <span className="text-xs font-serif italic text-[#8C8276] block">
                      Or 18K & Diamants
                    </span>
                    <span className="text-sm font-bold text-[#1A1816] tracking-wider tabular-nums">
                      €1.450
                    </span>
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
