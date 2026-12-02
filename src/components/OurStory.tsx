import React from 'react';
import { Award, Feather, Compass, Sparkles } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../data/translations';
import { atelierCraftImg } from '../assets/images';

interface OurStoryProps {
  currentLang: Language;
}

export const OurStory: React.FC<OurStoryProps> = ({ currentLang }) => {
  const t = translations[currentLang];

  return (
    <section id="story" className="py-20 lg:py-28 bg-[#FAFAF7] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Documentary Atelier Photography */}
          <div className="lg:col-span-6 relative">
            <div className="relative">
              {/* Backing paper border */}
              <div className="absolute -inset-2 sm:-inset-4 bg-[#EDE5D8]/70 translate-x-2 sm:translate-x-3 translate-y-2 sm:translate-y-3 -z-10"></div>
              
              <div className="relative overflow-hidden bg-[#E2D9CC] border border-[#D9D0C3] shadow-[0_20px_45px_rgba(26,24,22,0.08)]">
                <img
                  src={atelierCraftImg}
                  alt="Mestre Orfebre a l'Atelier ELORA"
                  className="w-full h-[380px] sm:h-[520px] lg:h-[560px] object-cover object-center transform hover:scale-105 transition-transform duration-700 ease-out"
                  referrerPolicy="no-referrer"
                />

                {/* Atelier Location Plaque */}
                <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 bg-[#1A1816]/90 backdrop-blur-md p-3.5 sm:p-4 text-[#FAF8F5] border border-[#A8834F]/50">
                  <span className="text-[10px] tracking-[0.25em] uppercase text-[#EADBCE] font-light block">
                    Atelier & Haute Joaillerie
                  </span>
                  <p className="font-serif text-sm tracking-wide text-[#F2ECE3]">
                    Barcelona · Paris · Anvers · Milano
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Narrative & Values */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.25em] text-[#8C7355] uppercase">
              <span className="w-5 h-[1px] bg-[#A8834F]"></span>
              <span>{t.story.eyebrow}</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#1A1816] font-normal tracking-tight text-balance">
              {t.story.title}
            </h2>

            <div className="space-y-4 text-base text-[#574F45] font-light leading-relaxed">
              <p>{t.story.p1}</p>
              <p>{t.story.p2}</p>
              <p>{t.story.p3}</p>
            </div>

            {/* Timeless Piece Quote */}
            <div className="p-5 bg-[#F5EFE6] border border-[#E5DDD0] text-center my-6">
              <span className="font-serif italic text-xl sm:text-2xl text-[#1A1816] block">
                "{t.story.quote}"
              </span>
              <span className="text-[11px] tracking-[0.2em] uppercase text-[#8C7355] mt-1 block">
                ELORA Haute Joaillerie
              </span>
            </div>

            {/* 3 Pillars of Excellence */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 border-t border-[#E8E2D9]">
              <div className="space-y-2">
                <div className="w-8 h-8 rounded-full bg-[#EFEAE2] flex items-center justify-center text-[#A8834F]">
                  <Award className="w-4 h-4" />
                </div>
                <h4 className="font-serif text-base font-medium text-[#1A1816]">
                  {t.story.pillar1Title}
                </h4>
                <p className="text-xs text-[#736B61] leading-relaxed">
                  {t.story.pillar1Desc}
                </p>
              </div>

              <div className="space-y-2">
                <div className="w-8 h-8 rounded-full bg-[#EFEAE2] flex items-center justify-center text-[#A8834F]">
                  <Sparkles className="w-4 h-4" />
                </div>
                <h4 className="font-serif text-base font-medium text-[#1A1816]">
                  {t.story.pillar2Title}
                </h4>
                <p className="text-xs text-[#736B61] leading-relaxed">
                  {t.story.pillar2Desc}
                </p>
              </div>

              <div className="space-y-2">
                <div className="w-8 h-8 rounded-full bg-[#EFEAE2] flex items-center justify-center text-[#A8834F]">
                  <Feather className="w-4 h-4" />
                </div>
                <h4 className="font-serif text-base font-medium text-[#1A1816]">
                  {t.story.pillar3Title}
                </h4>
                <p className="text-xs text-[#736B61] leading-relaxed">
                  {t.story.pillar3Desc}
                </p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
