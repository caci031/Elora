import React from 'react';
import { X, ArrowRight, BookOpen, ShoppingBag, Share2, Check } from 'lucide-react';
import { BlogPost, Language, Product } from '../types';

interface BlogArticleModalProps {
  post: BlogPost | null;
  isOpen: boolean;
  onClose: () => void;
  currentLang: Language;
  products: Product[];
  onSelectProduct: (product: Product) => void;
}

const uiLabels: Record<
  Language,
  {
    close: string;
    by: string;
    goldsmithNoteLabel: string;
    topicsLabel: string;
    featuredPiecesTitle: string;
    featuredPiecesSub: string;
    viewPiece: string;
    shareArticle: string;
    copiedLink: string;
  }
> = {
  ca: {
    close: 'Tancar article',
    by: 'Per',
    goldsmithNoteLabel: 'Nota de l’Atelier ELORA',
    topicsLabel: 'Paraules clau i temàtiques',
    featuredPiecesTitle: 'Joies destacades en aquest article',
    featuredPiecesSub: 'Peces d’or de 18 quirats disponibles ara per a compra en línia.',
    viewPiece: 'Veure peça',
    shareArticle: 'Compartir article',
    copiedLink: 'Enllaç copiat',
  },
  es: {
    close: 'Cerrar artículo',
    by: 'Por',
    goldsmithNoteLabel: 'Nota del Atelier ELORA',
    topicsLabel: 'Temáticas y conceptos clave',
    featuredPiecesTitle: 'Joyas destacadas en este artículo',
    featuredPiecesSub: 'Piezas de oro de 18 quilates disponibles ahora para compra online.',
    viewPiece: 'Ver pieza',
    shareArticle: 'Compartir artículo',
    copiedLink: 'Enlace copiado',
  },
  en: {
    close: 'Close article',
    by: 'By',
    goldsmithNoteLabel: 'ELORA Atelier Note',
    topicsLabel: 'Key Topics & Expertise',
    featuredPiecesTitle: 'Featured Pieces in This Guide',
    featuredPiecesSub: 'Solid 18k gold creations available now for direct online ordering.',
    viewPiece: 'View piece',
    shareArticle: 'Share article',
    copiedLink: 'Link copied',
  },
};

export const BlogArticleModal: React.FC<BlogArticleModalProps> = ({
  post,
  isOpen,
  onClose,
  currentLang,
  products,
  onSelectProduct,
}) => {
  const [copied, setCopied] = React.useState(false);

  if (!isOpen || !post) return null;

  const labels = uiLabels[currentLang];
  const relatedProducts = products.filter((p) => post.relatedProductIds.includes(p.id));

  const handleShare = () => {
    const shareUrl = `${window.location.origin}${window.location.pathname}#blog-${post.slug}`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(shareUrl).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2400);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-6 bg-black/65 backdrop-blur-sm animate-fadeIn"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="blog-modal-title"
    >
      <article
        className="relative w-full max-w-3xl bg-[#FAFAF7] border border-[#DDD3C2] shadow-2xl overflow-hidden max-h-[96dvh] sm:max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="px-4 sm:px-8 py-4 border-b border-[#E8E2D9] bg-[#FAF8F5] flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-2 text-xs text-[#736B61] min-w-0">
            <BookOpen className="w-4 h-4 text-[#A8834F] shrink-0" />
            <span className="truncate font-medium text-[#1A1816]">
              Blog ELORA · {post.categoryLabel[currentLang]}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={handleShare}
              className="px-3 py-1.5 border border-[#DED7CB] hover:border-[#A8834F] text-xs text-[#3A3530] hover:text-[#1A1816] transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#386641]" /> : <Share2 className="w-3.5 h-3.5" />}
              <span>{copied ? labels.copiedLink : labels.shareArticle}</span>
            </button>
            <button
              onClick={onClose}
              className="p-2 text-[#3A3530] hover:text-[#1A1816] hover:bg-[#EFEAE2] transition-colors cursor-pointer"
              aria-label={labels.close}
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Editorial Body */}
        <div className="overflow-y-auto flex-1 min-h-0 overscroll-contain">
          {/* Hero Photo */}
          <div className="relative aspect-[16/10] bg-[#EAE3D8] overflow-hidden">
            <img
              src={post.image}
              alt={post.imageAlt[currentLang]}
              className="w-full h-full object-cover object-center"
              referrerPolicy="no-referrer"
            />
          </div>

          <div className="p-6 sm:p-10 space-y-8">
            {/* Unboxed Metadata Line (Zero-Pill Rule) */}
            <header className="space-y-4 pb-6 border-b border-[#E8E2D9]">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#8C7355] tracking-wider uppercase">
                <span>{post.categoryLabel[currentLang]}</span>
                <span aria-hidden="true">·</span>
                <time dateTime={post.isoDate}>{post.publishedDate[currentLang]}</time>
                <span aria-hidden="true">·</span>
                <span>{post.readTime[currentLang]}</span>
              </div>

              <h1
                id="blog-modal-title"
                className="font-serif text-2xl sm:text-3xl lg:text-4xl text-[#1A1816] font-normal leading-tight text-balance"
              >
                {post.title[currentLang]}
              </h1>

              <p className="text-base sm:text-lg text-[#5C554B] font-light leading-relaxed">
                {post.subtitle[currentLang]}
              </p>

              <div className="text-xs text-[#736B61] pt-1">
                <span>{labels.by} </span>
                <span className="font-medium text-[#1A1816]">{post.author}</span>
                <span aria-hidden="true"> — </span>
                <span>{post.authorRole[currentLang]}</span>
              </div>
            </header>

            {/* Article Sections */}
            <div className="space-y-8">
              {post.sections[currentLang].map((section, idx) => (
                <section key={idx} className="space-y-3">
                  <h2 className="font-serif text-xl sm:text-2xl text-[#1A1816] font-medium leading-snug">
                    {section.heading}
                  </h2>
                  {section.paragraphs.map((p, pIdx) => (
                    <p
                      key={pIdx}
                      className="text-sm sm:text-base text-[#4A433B] leading-relaxed font-light"
                    >
                      {p}
                    </p>
                  ))}
                  {section.goldsmithNote && (
                    <aside className="p-5 bg-[#F5EFE6] border border-[#E2D8C8] space-y-1.5 my-4">
                      <span className="text-[11px] uppercase tracking-[0.2em] text-[#8C7355] font-semibold block">
                        {labels.goldsmithNoteLabel}
                      </span>
                      <p className="font-serif italic text-base text-[#1A1816] leading-relaxed">
                        {section.goldsmithNote}
                      </p>
                    </aside>
                  )}
                </section>
              ))}
            </div>

            {/* Semantic Keyword Index (Plain Typographic List - No Pills) */}
            <div className="pt-6 border-t border-[#E8E2D9] space-y-2">
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#8C8276] block">
                {labels.topicsLabel}
              </span>
              <p className="text-xs text-[#5C554B] leading-relaxed">
                {post.seoKeywords[currentLang].join('  ·  ')}
              </p>
            </div>

            {/* Related Products Bridge */}
            {relatedProducts.length > 0 && (
              <div className="pt-8 border-t border-[#E8E2D9] space-y-4">
                <div>
                  <h3 className="font-serif text-xl text-[#1A1816]">
                    {labels.featuredPiecesTitle}
                  </h3>
                  <p className="text-xs text-[#736B61] mt-0.5">
                    {labels.featuredPiecesSub}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {relatedProducts.map((product) => (
                    <div
                      key={product.id}
                      onClick={() => {
                        onClose();
                        onSelectProduct(product);
                      }}
                      className="flex items-center gap-3.5 p-3 bg-white border border-[#E8E2D9] hover:border-[#A8834F] transition-colors cursor-pointer group"
                    >
                      <img
                        src={product.image}
                        alt={product.name[currentLang]}
                        className="w-18 h-18 object-cover bg-[#EFEAE2] shrink-0"
                        referrerPolicy="no-referrer"
                      />
                      <div className="min-w-0 flex-1 space-y-1">
                        <span className="text-[10px] uppercase tracking-wider text-[#8C7355] block">
                          {product.categoryLabel[currentLang]}
                        </span>
                        <h4 className="font-serif text-sm text-[#1A1816] group-hover:text-[#A8834F] transition-colors line-clamp-1">
                          {product.name[currentLang]}
                        </h4>
                        <div className="flex items-center justify-between pt-0.5">
                          <span className="text-xs font-semibold text-[#1A1816] tabular-nums">
                            €{product.price.toFixed(2).replace('.', ',')}
                          </span>
                          <span className="text-[11px] text-[#8C7355] flex items-center gap-1 group-hover:text-[#1A1816]">
                            <ShoppingBag className="w-3 h-3" />
                            <span>{labels.viewPiece}</span>
                            <ArrowRight className="w-3 h-3" />
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </article>
    </div>
  );
};
