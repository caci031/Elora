import React, { useState } from 'react';
import { Eye, ShoppingBag, Heart, Check, Sparkles, Tag, Gift } from 'lucide-react';
import { Product, Language, Category } from '../types';
import { translations } from '../data/translations';

interface BestSellersProps {
  products: Product[];
  currentLang: Language;
  onAddToCart: (product: Product, metal?: string) => void;
  onQuickView: (product: Product) => void;
  onToggleWishlist: (product: Product) => void;
  isInWishlist: (productId: string) => boolean;
  selectedCategoryFilter: Category;
  onSelectCategoryFilter: (category: Category) => void;
  onDirectBuyNow?: (product: Product) => void;
}

export const BestSellers: React.FC<BestSellersProps> = ({
  products,
  currentLang,
  onAddToCart,
  onQuickView,
  onToggleWishlist,
  isInWishlist,
  selectedCategoryFilter,
  onSelectCategoryFilter,
}) => {
  const [addedId, setAddedId] = useState<string | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);

  const _t = translations[currentLang];
  void _t;

  const filteredProducts =
    selectedCategoryFilter === 'all'
      ? products
      : products.filter((p) => p.category === selectedCategoryFilter);

  const handleAddToCart = (product: Product) => {
    onAddToCart(product, product.specs.metal);
    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 1800);
  };

  const categories: { id: Category; label: string }[] = [
    { id: 'all', label: `Tots (${products.length})` },
    { id: 'rings', label: `Anells de Tendència (${products.filter((p) => p.category === 'rings').length})` },
    { id: 'necklaces', label: `Colliers (${products.filter((p) => p.category === 'necklaces').length})` },
    { id: 'earrings', label: `Arracades (${products.filter((p) => p.category === 'earrings').length})` },
    { id: 'bracelets', label: `Polseres (${products.filter((p) => p.category === 'bracelets').length})` },
  ];

  const handleCopyCode = () => {
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2500);
  };

  return (
    <section id="bestsellers" className="py-16 lg:py-24 bg-[#FAFAF8] border-t border-b border-[#E8E2D9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-6">
          <div className="max-w-xl">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.25em] text-[#8C7355] uppercase mb-2">
              <span className="w-5 h-[1px] bg-[#A8834F]"></span>
              <span>Tendències d'Alta Joieria</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#1A1816] font-normal tracking-tight">
              {selectedCategoryFilter === 'all'
                ? 'El que es porta ara · Joies Virals'
                : selectedCategoryFilter === 'rings'
                ? 'Anells en Tendència: Toi et Moi, Onades & Molten'
                : selectedCategoryFilter === 'necklaces'
                ? 'Colliers & Gargantilles de Moda'
                : selectedCategoryFilter === 'earrings'
                ? 'Arracades Huggies & Perles'
                : 'Polseres & Bangles Esculturals'}
            </h2>
            <p className="mt-2 text-[#665E54] text-sm sm:text-base font-light">
              Dissenys contemporanis en or massís de 18 quirats (750/1000) i gemmes naturals certificades. Venda directa en línia amb lliurament ràpid i assegurat.
            </p>
          </div>

          {/* Interactive Category Filter Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#EBE5DB] rounded-none border border-[#DDD5C7]">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => onSelectCategoryFilter(cat.id)}
                className={`px-3.5 py-2 text-xs font-medium tracking-wider uppercase transition-all duration-200 cursor-pointer whitespace-nowrap ${
                  selectedCategoryFilter === cat.id
                    ? 'bg-[#1A1816] text-[#FAF8F5] shadow-sm'
                    : 'text-[#5C554B] hover:text-[#1A1816]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid replicating the exact 4-column aesthetic with Promo Card */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          
          {filteredProducts.map((product, index) => {
            const isWish = isInWishlist(product.id);
            const isJustAdded = addedId === product.id;

            // Insert promo card after 8th item (similar to row 3 col 1 in the reference photo)
            const showPromoBefore = index === 8 && selectedCategoryFilter === 'all';

            return (
              <React.Fragment key={product.id}>
                {showPromoBefore && (
                  <div className="col-span-1 bg-[#A16D75] text-white p-4 sm:p-6 lg:p-8 flex flex-col justify-between items-center text-center shadow-sm relative overflow-hidden group">
                    <div className="space-y-2.5 sm:space-y-3 my-auto">
                      <span className="text-[9px] sm:text-[10px] tracking-[0.2em] sm:tracking-[0.25em] uppercase text-white/80 block">
                        Promoció Exclusiva Web
                      </span>
                      <h3 className="font-serif text-lg sm:text-2xl lg:text-3xl font-light uppercase tracking-wide leading-tight">
                        COMPRA 2 I ENDÚT-NE 1 DE REGAL
                      </h3>
                      <p className="text-[11px] sm:text-xs text-white/90 font-light max-w-xs mx-auto leading-relaxed">
                        Afegeix 3 joies de la col·lecció a la teva cistella i aplica el codi de descompte.
                      </p>
                      <div className="py-1 sm:py-2">
                        <span className="inline-block px-3 sm:px-4 py-1 sm:py-1.5 bg-white/20 backdrop-blur-sm border border-white/40 text-xs sm:text-sm font-mono tracking-widest uppercase font-semibold">
                          3PER2
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={handleCopyCode}
                      className="mt-3 sm:mt-4 w-full py-2 sm:py-2.5 px-3 sm:px-4 bg-white text-[#1A1816] hover:bg-[#1A1816] hover:text-white text-[11px] sm:text-xs uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      {copiedCode ? '✓ Codi Copiat!' : 'Copiar Codi'}
                    </button>
                  </div>
                )}

                <div className="group flex flex-col bg-white border border-[#EBE6DE] hover:border-[#BFAF9B] hover:shadow-[0_8px_24px_rgba(26,24,22,0.06)] transition-all duration-300">
                  {/* Visual Image Showcase - High-resolution luxury presentation */}
                  <div
                    onClick={() => onQuickView(product)}
                    className="relative aspect-square overflow-hidden bg-[#EFEAE2] cursor-pointer"
                  >
                    <img
                      src={product.image}
                      alt={product.name[currentLang]}
                      className="w-full h-full object-cover object-center transform group-hover:scale-105 transition-transform duration-700 ease-out"
                      referrerPolicy="no-referrer"
                    />

                    {/* Badge */}
                    <div className="absolute top-2 left-2 sm:top-2.5 sm:left-2.5 flex flex-col gap-1">
                      {product.isTrending && (
                        <span className="text-[9px] font-semibold tracking-wider uppercase bg-[#1A1816] text-[#FAF8F5] px-1.5 sm:px-2 py-0.5">
                          Tendència
                        </span>
                      )}
                      {product.isNew && (
                        <span className="text-[9px] font-semibold tracking-wider uppercase bg-[#A8834F] text-[#FAF8F5] px-1.5 sm:px-2 py-0.5">
                          Novetat
                        </span>
                      )}
                    </div>

                    {/* Wishlist Button Top Right */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleWishlist(product);
                      }}
                      className={`absolute top-2 right-2 sm:top-2.5 sm:right-2.5 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 cursor-pointer ${
                        isWish
                          ? 'bg-[#A8834F] text-white shadow-md'
                          : 'bg-white/80 backdrop-blur-sm text-[#3A3530] hover:bg-white hover:text-[#A8834F]'
                      }`}
                      aria-label="Guardar a preferits"
                    >
                      <Heart className={`w-3.5 h-3.5 ${isWish ? 'fill-current' : ''}`} />
                    </button>

                    {/* Quick View Button on Hover */}
                    <div className="hidden sm:flex absolute inset-x-2.5 bottom-2.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200 gap-1.5">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onQuickView(product);
                        }}
                        className="flex-1 py-2 px-2 bg-white/95 backdrop-blur-md text-[#1A1816] hover:bg-[#1A1816] hover:text-white text-[10px] font-medium tracking-widest uppercase flex items-center justify-center gap-1 shadow-sm transition-colors cursor-pointer"
                      >
                        <Eye className="w-3 h-3" />
                        <span>Vista Ràpida</span>
                      </button>
                    </div>
                  </div>

                  {/* Information Area matching reference layout */}
                  <div className="p-3 sm:p-4 flex flex-col flex-grow justify-between text-center space-y-2">
                    <div className="space-y-1">
                      <h3
                        onClick={() => onQuickView(product)}
                        className="text-xs sm:text-sm font-medium text-[#1A1816] group-hover:text-[#A8834F] transition-colors cursor-pointer line-clamp-1"
                      >
                        {product.name[currentLang]}
                      </h3>

                      {/* Pricing: Strikethrough Original + Current Web Price EUR */}
                      <div className="flex items-center justify-center gap-2 text-xs sm:text-sm">
                        {product.originalPrice && (
                          <span className="text-[#9C9488] line-through tabular-nums text-xs">
                            €{product.originalPrice.toFixed(2).replace('.', ',')}
                          </span>
                        )}
                        <span className="font-semibold text-[#1A1816] tabular-nums">
                          €{product.price.toFixed(2).replace('.', ',')} EUR
                        </span>
                      </div>

                      {/* Original Piece Metal Label */}
                      <p className="text-[11px] text-[#8C8276] line-clamp-1 pt-0.5">
                        {product.specs.metal}
                      </p>
                    </div>

                    {/* Quick Add To Bag Button */}
                    <div className="pt-2">
                      <button
                        onClick={() => handleAddToCart(product)}
                        className={`w-full py-2 px-2 text-[11px] font-medium tracking-wider uppercase flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                          isJustAdded
                            ? 'bg-[#386641] text-white'
                            : 'bg-[#1A1816] text-[#FAF8F5] hover:bg-[#A8834F]'
                        }`}
                      >
                        {isJustAdded ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            <span>Afegit a la cistella</span>
                          </>
                        ) : (
                          <>
                            <ShoppingBag className="w-3 h-3 text-[#EADBCE]" />
                            <span>Comprar ara</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                </div>
              </React.Fragment>
            );
          })}
        </div>

        {/* Editorial Quote Banner */}
        <div className="mt-16 py-10 px-6 bg-[#FAF8F5] border border-[#E8E2D9] text-center max-w-2xl mx-auto shadow-sm">
          <Sparkles className="w-5 h-5 text-[#A8834F] mx-auto mb-2" />
          <p className="font-serif text-2xl text-[#1A1816] italic font-normal tracking-wide">
            "Joies que expliquen la teva història."
          </p>
          <p className="mt-1 text-xs tracking-[0.25em] text-[#8C7355] uppercase font-light">
            Elegància en cada detall · Fetes per ser un tresor
          </p>
        </div>

      </div>
    </section>
  );
};
