import React, { useState } from 'react';
import { ArrowRight, BookOpen, ChevronDown, ChevronUp } from 'lucide-react';
import { BlogCategory, BlogPost, Language } from '../types';
import { blogPosts } from '../data/blogPosts';

interface BlogSectionProps {
  currentLang: Language;
  onOpenArticle: (post: BlogPost) => void;
}

const sectionCopy: Record<
  Language,
  {
    eyebrow: string;
    title: string;
    subtitle: string;
    readArticle: string;
    featuredLabel: string;
    filters: { id: BlogCategory; label: string }[];
    faqEyebrow: string;
    faqTitle: string;
    faqs: { q: string; a: string }[];
  }
> = {
  ca: {
    eyebrow: 'Journal & Cultura Joiera',
    title: 'El Blog d’ELORA',
    subtitle:
      'Guies d’expertesa sobre or de 18 quirats, selecció de diamants certificats, conservació de joies i tendències d’alta joieria contemporània.',
    readArticle: 'Llegir l’article complet',
    featuredLabel: 'Article Destacat',
    filters: [
      { id: 'all', label: 'Tots els Articles' },
      { id: 'gold', label: 'Or de 18k' },
      { id: 'gemology', label: 'Gemmologia' },
      { id: 'care', label: 'Cura de Joies' },
      { id: 'styling', label: 'Estilisme' },
    ],
    faqEyebrow: 'Guia Ràpida de Coneixement',
    faqTitle: 'Preguntes Freqüents sobre Or 18K i Diamants',
    faqs: [
      {
        q: 'Per què l’alta joieria fa servir or de 18 quirats (750) i no or de 24 quirats?',
        a: 'L’or de 24 quirats és massa tou per subjectar amb seguretat diamants i pedres precioses. L’aliatge de 18 quirats (75% or pur + 25% metalls nobles) ofereix la duresa exacta per mantenir la forma durant generacions sense perdre el color ni la puresa.',
      },
      {
        q: 'Com puc comprovar l’autenticitat dels diamants i de l’or d’ELORA?',
        a: 'Totes les peces porten el punxó oficial de contrast 750 i s’acompanyen d’un certificat d’origen i gemmologia (estàndards GIA / HRD i compliment del Procés Kimberley).',
      },
      {
        q: 'Es poden mullar les joies d’or groc i blanc de 18 quirats?',
        a: 'Sí, l’or massís de 18 quirats i els diamants resisteixen l’aigua sense oxidar-se. Només recomanem retirar-les abans de banyar-se en piscines amb clor o aplicar perfums, i mantenir lluny de l’aigua tèbia les perles naturals i les maragdes.',
      },
    ],
  },
  es: {
    eyebrow: 'Journal & Cultura Joyera',
    title: 'El Blog de ELORA',
    subtitle:
      'Guías de experto sobre oro de 18 quilates, selección de diamantes certificados, cuidado de piezas nobles y tendencias de alta joyería.',
    readArticle: 'Leer artículo completo',
    featuredLabel: 'Artículo Destacado',
    filters: [
      { id: 'all', label: 'Todos los Artículos' },
      { id: 'gold', label: 'Oro de 18k' },
      { id: 'gemology', label: 'Gemología' },
      { id: 'care', label: 'Cuidado de Joyas' },
      { id: 'styling', label: 'Estilismo' },
    ],
    faqEyebrow: 'Guía Rápida de Conocimiento',
    faqTitle: 'Preguntas Frecuentes sobre Oro 18K y Diamantes',
    faqs: [
      {
        q: '¿Por qué la alta joyería utiliza oro de 18 quilates (750) en lugar de 24 quilates?',
        a: 'El oro puro de 24 quilates es demasiado maleable para sujetar garras de diamantes con seguridad. El oro de 18 quilates (75 % de oro puro y 25 % de metales nobles) garantiza dureza estructural, brillo inalterable y resistencia de por vida.',
      },
      {
        q: '¿Cómo se certifica la autenticidad del oro y las piedras preciosas?',
        a: 'Cada pieza lleva el contraste oficial europeo 750 e incluye certificado de autenticidad gemológica con trazabilidad ética y cumplimiento del Proceso Kimberley.',
      },
      {
        q: '¿Cómo limpiar joyas de oro 18k y perlas sin dañarlas?',
        a: 'El oro macizo y los diamantes pueden limpiarse con agua tibia, jabón neutro y un cepillo suave. Para perlas y esmeraldas se recomienda únicamente un paño de seda ligeramente humedecido.',
      },
    ],
  },
  en: {
    eyebrow: 'Journal & Craftsmanship',
    title: 'The ELORA Journal',
    subtitle:
      'Expert guides on 18-karat solid gold, certified diamond grading, fine jewelry care, and understated styling.',
    readArticle: 'Read full article',
    featuredLabel: 'Featured Essay',
    filters: [
      { id: 'all', label: 'All Articles' },
      { id: 'gold', label: '18k Gold' },
      { id: 'gemology', label: 'Gemology' },
      { id: 'care', label: 'Jewelry Care' },
      { id: 'styling', label: 'Styling' },
    ],
    faqEyebrow: 'Atelier Reference',
    faqTitle: 'Frequently Asked Questions on 18K Gold & Diamonds',
    faqs: [
      {
        q: 'Why does fine jewelry use 18-karat (750) gold instead of 24-karat pure gold?',
        a: '24-karat gold is naturally soft and bends too easily to secure precious stones. Alloying 75% pure gold with 25% fine silver, copper, or palladium yields heirloom strength without compromising luster.',
      },
      {
        q: 'How are ELORA diamonds and gemstones certified?',
        a: 'Every piece bears the European 750 hallmark and arrives with gemological documentation adhering to GIA/HRD grading standards and Kimberley Process conflict-free sourcing.',
      },
      {
        q: 'Can I clean solid 18k gold rings and pearl earrings the same way?',
        a: 'Solid 18k gold and diamonds respond beautifully to lukewarm water and mild soap, whereas organic pearls and porous emeralds should only be wiped gently with a damp silk cloth.',
      },
    ],
  },
};

export const BlogSection: React.FC<BlogSectionProps> = ({ currentLang, onOpenArticle }) => {
  const [activeCategory, setActiveCategory] = useState<BlogCategory>('all');
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const copy = sectionCopy[currentLang];

  const filteredPosts =
    activeCategory === 'all'
      ? blogPosts
      : blogPosts.filter((post) => post.category === activeCategory);

  const featuredPost = activeCategory === 'all' ? filteredPosts[0] : null;
  const gridPosts = activeCategory === 'all' ? filteredPosts.slice(1) : filteredPosts;

  return (
    <section
      id="blog"
      className="py-20 lg:py-28 bg-[#FAF8F4] border-t border-b border-[#E8E2D9]"
      aria-labelledby="blog-section-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.25em] text-[#8C7355] uppercase mb-3">
              <span className="w-5 h-[1px] bg-[#A8834F]"></span>
              <span>{copy.eyebrow}</span>
            </div>
            <h2
              id="blog-section-heading"
              className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#1A1816] font-normal tracking-tight text-balance"
            >
              {copy.title}
            </h2>
            <p className="mt-3 text-[#5F574E] text-base sm:text-lg font-light leading-relaxed">
              {copy.subtitle}
            </p>
          </div>

          {/* Interactive Category Filter Segmented Control */}
          <div
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#EBE5DB] border border-[#DDD5C7] self-start lg:self-auto"
            role="tablist"
            aria-label={copy.title}
          >
            {copy.filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setActiveCategory(filter.id)}
                className={`px-3.5 py-2 text-xs font-medium tracking-wider uppercase transition-all duration-200 cursor-pointer whitespace-nowrap ${
                  activeCategory === filter.id
                    ? 'bg-[#1A1816] text-[#FAF8F5] shadow-sm'
                    : 'text-[#5C554B] hover:text-[#1A1816] hover:bg-[#E2DACD]'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        {/* Featured Editorial Lead Article (Only when 'all' is selected) */}
        {featuredPost && (
          <article
            id={`blog-${featuredPost.slug}`}
            onClick={() => onOpenArticle(featuredPost)}
            className="mb-10 bg-white border border-[#E5DDD0] hover:border-[#BFAF9B] hover:shadow-[0_12px_32px_rgba(26,24,22,0.06)] transition-all duration-300 grid grid-cols-1 lg:grid-cols-12 items-stretch cursor-pointer group"
          >
            <div className="lg:col-span-6 relative aspect-[4/3] lg:aspect-auto overflow-hidden bg-[#EAE3D8]">
              <img
                src={featuredPost.image}
                alt={featuredPost.imageAlt[currentLang]}
                className="w-full h-full object-cover object-center transform group-hover:scale-103 transition-transform duration-700 ease-out"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#8C7355] tracking-wider uppercase">
                  <span className="font-semibold text-[#A8834F]">{copy.featuredLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{featuredPost.categoryLabel[currentLang]}</span>
                  <span aria-hidden="true">·</span>
                  <time dateTime={featuredPost.isoDate}>{featuredPost.publishedDate[currentLang]}</time>
                  <span aria-hidden="true">·</span>
                  <span>{featuredPost.readTime[currentLang]}</span>
                </div>

                <h3 className="font-serif text-2xl sm:text-3xl text-[#1A1816] font-normal leading-snug group-hover:text-[#A8834F] transition-colors text-balance">
                  {featuredPost.title[currentLang]}
                </h3>

                <p className="text-sm sm:text-base text-[#5C554B] font-light leading-relaxed">
                  {featuredPost.excerpt[currentLang]}
                </p>
              </div>

              <div className="pt-4 border-t border-[#EFEAE2] flex items-center justify-between gap-4">
                <span className="text-xs text-[#736B61]">
                  {featuredPost.author} · {featuredPost.authorRole[currentLang]}
                </span>
                <span className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.18em] uppercase text-[#1A1816] group-hover:text-[#A8834F] transition-colors whitespace-nowrap shrink-0">
                  <span>{copy.readArticle}</span>
                  <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </div>
          </article>
        )}

        {/* Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {gridPosts.map((post) => (
            <article
              key={post.id}
              id={`blog-${post.slug}`}
              onClick={() => onOpenArticle(post)}
              className="bg-white border border-[#EBE6DE] hover:border-[#BFAF9B] hover:shadow-[0_8px_24px_rgba(26,24,22,0.06)] transition-all duration-300 flex flex-col cursor-pointer group"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#EFEAE2]">
                <img
                  src={post.image}
                  alt={post.imageAlt[currentLang]}
                  className="w-full h-full object-cover object-center transform group-hover:scale-105 transition-transform duration-700 ease-out"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="p-6 flex flex-col flex-1 justify-between space-y-4">
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2 text-[11px] text-[#8C7355] tracking-wider uppercase">
                    <span>{post.categoryLabel[currentLang]}</span>
                    <span aria-hidden="true">·</span>
                    <time dateTime={post.isoDate}>{post.publishedDate[currentLang]}</time>
                    <span aria-hidden="true">·</span>
                    <span>{post.readTime[currentLang]}</span>
                  </div>

                  <h3 className="font-serif text-xl text-[#1A1816] font-normal leading-snug group-hover:text-[#A8834F] transition-colors">
                    {post.title[currentLang]}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#5C554B] font-light leading-relaxed line-clamp-3">
                    {post.excerpt[currentLang]}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#F0EAE1] flex items-center justify-between text-xs">
                  <span className="text-[#736B61] truncate">{post.author}</span>
                  <span className="inline-flex items-center gap-1.5 font-medium tracking-[0.15em] uppercase text-[#1A1816] group-hover:text-[#A8834F] transition-colors shrink-0">
                    <span>{copy.readArticle}</span>
                    <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* SEO Knowledge & FAQ Accordion */}
        <div className="mt-16 pt-14 border-t border-[#E5DDD0] grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4 space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.22em] text-[#8C7355] uppercase">
              <BookOpen className="w-4 h-4 text-[#A8834F]" />
              <span>{copy.faqEyebrow}</span>
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl text-[#1A1816] font-normal leading-snug text-balance">
              {copy.faqTitle}
            </h3>
          </div>

          <div className="lg:col-span-8 divide-y divide-[#E5DDD0] border-t border-b border-[#E5DDD0] bg-white">
            {copy.faqs.map((item, idx) => {
              const isExpanded = openFaqIdx === idx;
              return (
                <div key={idx} className="px-5 py-4 sm:px-6">
                  <button
                    onClick={() => setOpenFaqIdx(isExpanded ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 text-left cursor-pointer py-1"
                    aria-expanded={isExpanded}
                  >
                    <span className="font-serif text-base sm:text-lg text-[#1A1816] font-medium">
                      {item.q}
                    </span>
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4 text-[#A8834F] shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-[#8C8276] shrink-0" />
                    )}
                  </button>
                  {isExpanded && (
                    <p className="mt-2.5 text-sm text-[#5C554B] font-light leading-relaxed pr-6">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
