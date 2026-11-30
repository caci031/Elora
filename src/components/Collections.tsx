import React from 'react';
import { ArrowUpRight, ShoppingBag } from 'lucide-react';
import { Language } from '../types';
import { products } from '../data/products';

interface CollectionsProps {
  currentLang: Language;
  onSelectCategory: (category: 'rings' | 'necklaces' | 'earrings' | 'bracelets') => void;
}

export const Collections: React.FC<CollectionsProps> = ({
  currentLang,
  onSelectCategory,
}) => {
  const ringsCount = products.filter((p) => p.category === 'rings').length;
  const necklacesCount = products.filter((p) => p.category === 'necklaces').length;
  const earringsCount = products.filter((p) => p.category === 'earrings').length;
  const braceletsCount = products.filter((p) => p.category === 'bracelets').length;

  const collectionItems = [
    {
      id: 'rings' as const,
      name: 'Anells',
      subtitle: 'Toi et Moi oberts, onades líquides, anells amb cadena i aliances amb pavé',
      image: '/src/assets/images/elora_ring_toi_et_moi_1794253129748.jpg',
      count: `${ringsCount} peces exclusives en línia`,
      metal: 'Or Groc & Blanc 18k · Diamants i Gemmes',
      priceFrom: 'Des de €360,00',
    },
    {
      id: 'necklaces' as const,
      name: 'Colliers & Collars',
      subtitle: 'Colliers de maragda octogonal, pendants solitaris flotants i torques',
      image: '/src/assets/images/elora_necklace_emerald_1793816183304.jpg',
      count: `${necklacesCount} peces exclusives en línia`,
      metal: 'Or 18k · Maragda & Perles del Sud',
      priceFrom: 'Des de €450,00',
    },
    {
      id: 'earrings' as const,
      name: 'Arracades',
      subtitle: 'Huggies amb pavé de diamants, cèrcols gruixuts i perles Akoya penjants',
      image: '/src/assets/images/elora_earrings_hoops_gold_1793816185116.jpg',
      count: `${earringsCount} peces exclusives en línia`,
      metal: 'Or Groc 18k · Perles Akoya & Pavé de Brillants',
      priceFrom: 'Des de €340,00',
    },
    {
      id: 'bracelets' as const,
      name: 'Polseres',
      subtitle: 'Polseres tennis de brillants, bangles rígids amb pavé i baula italiana',
      image: '/src/assets/images/elora_bracelet_tennis_1793816185509.jpg',
      count: `${braceletsCount} peces exclusives en línia`,
      metal: 'Or Blanc & Groc 18k · Rivière de Brillants',
      priceFrom: 'Des de €820,00',
    },
  ];

  return (
    <section id="collections" className="py-16 lg:py-24 bg-[#FAFAF7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.25em] text-[#8C7355] uppercase mb-2">
              <span className="w-5 h-[1px] bg-[#A8834F]"></span>
              <span>Catàleg de Tendència</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#1A1816] font-normal tracking-tight text-balance">
              Les Quatre Col·leccions d’ELORA
            </h2>
            <p className="mt-3 text-[#665E54] text-base font-light leading-relaxed">
              Dissenys contemporanis inspirats en les darreres tendències de joieria: línies ondulades, anells oberts i peces esculturals.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs text-[#8C7355] uppercase tracking-wider bg-[#F4EFE6] px-4 py-2 border border-[#E5DDD0]">
            <ShoppingBag className="w-4 h-4 text-[#A8834F]" />
            <span>Totes les peces disponibles per a compra en línia</span>
          </div>
        </div>

        {/* 4 Collections Visual Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {collectionItems.map((col, index) => (
            <div
              key={col.id}
              onClick={() => onSelectCategory(col.id)}
              className="group relative cursor-pointer flex flex-col bg-white border border-[#E8E0D5] hover:border-[#C4B5A0] hover:shadow-[0_12px_28px_rgba(26,24,22,0.06)] transition-all duration-500 overflow-hidden"
            >
              {/* Image Frame */}
              <div className="relative aspect-[4/5] overflow-hidden bg-[#FAFAF8] flex items-center justify-center p-4">
                <img
                  src={col.image}
                  alt={col.name}
                  className="w-full h-full object-contain object-center transform group-hover:scale-108 transition-transform duration-700 ease-out"
                  referrerPolicy="no-referrer"
                />

                {/* Roman Numeral Kicker */}
                <span className="absolute top-3 left-3 text-[10px] font-serif tracking-[0.2em] text-[#1A1816] uppercase bg-white/90 backdrop-blur-sm px-2 py-0.5 border border-[#E5DDD0]">
                  0{index + 1}
                </span>

                {/* Price tag */}
                <span className="absolute top-3 right-3 text-[10px] tracking-[0.15em] text-[#1A1816] font-medium uppercase bg-white/90 backdrop-blur-sm px-2 py-0.5 border border-[#E5DDD0]">
                  {col.priceFrom}
                </span>

                {/* Category Action Pill on Hover */}
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between bg-white/95 backdrop-blur-md p-3 border border-[#E8E0D5] shadow-sm">
                  <div>
                    <span className="text-[10px] tracking-[0.15em] uppercase text-[#8C7355] block">
                      {col.count}
                    </span>
                    <h3 className="font-serif text-lg font-medium tracking-wide text-[#1A1816]">
                      {col.name}
                    </h3>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-[#1A1816] text-white flex items-center justify-center transform group-hover:bg-[#A8834F] transition-all duration-300">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>
              </div>

              {/* Sub-text information */}
              <div className="p-4 bg-[#FAF8F5] flex flex-col justify-between flex-grow border-t border-[#EAE3D8]">
                <p className="text-xs text-[#6B6358] font-light leading-relaxed">
                  {col.subtitle}
                </p>
                <div className="mt-3 pt-2 border-t border-[#F0EAE1] flex items-center justify-between text-[11px] text-[#8C8276]">
                  <span className="truncate pr-2">{col.metal}</span>
                  <span className="text-[#A8834F] font-semibold group-hover:translate-x-1 transition-transform whitespace-nowrap">
                    Veure peces →
                  </span>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
