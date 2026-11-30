import React, { useState } from 'react';
import { X, Heart, ShoppingBag, ShieldCheck, Check, Sparkles, Ruler, Truck, Gift } from 'lucide-react';
import { Product, Language } from '../types';
import { translations } from '../data/translations';

interface ProductDetailModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  currentLang: Language;
  onAddToCart: (product: Product, metal: string, size?: string) => void;
  onToggleWishlist: (product: Product) => void;
  isInWishlist: (productId: string) => boolean;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  isOpen,
  onClose,
  currentLang,
  onAddToCart,
  onToggleWishlist,
  isInWishlist,
}) => {
  if (!isOpen || !product) return null;

  const _t = translations[currentLang];
  void _t;
  const [selectedSize, setSelectedSize] = useState<string>('12 (52 mm)');
  const [showSizeGuide, setShowSizeGuide] = useState<boolean>(false);
  const [justAdded, setJustAdded] = useState<boolean>(false);

  const ringSizes = ['10 (50 mm)', '12 (52 mm)', '14 (54 mm)', '16 (56 mm)', '18 (58 mm)'];

  const handleAdd = () => {
    onAddToCart(
      product,
      product.specs.metal,
      product.category === 'rings' ? selectedSize : undefined
    );
    setJustAdded(true);
    setTimeout(() => {
      setJustAdded(false);
      onClose();
    }, 1200);
  };

  const isWish = isInWishlist(product.id);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-6 lg:p-8 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div
        className="relative w-full max-w-4xl bg-[#FAFAF7] border border-[#DDD3C2] shadow-2xl overflow-hidden max-h-[96dvh] sm:max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 bg-white/80 hover:bg-[#1A1816] hover:text-white transition-colors cursor-pointer"
          aria-label="Tancar"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="overflow-y-auto grid grid-cols-1 md:grid-cols-2">
          {/* Left Column: Big Product Photography */}
          <div className="relative bg-[#ECE4D8] min-h-[340px] md:min-h-full">
            <img
              src={product.image}
              alt={product.name[currentLang]}
              className="w-full h-full object-cover object-center max-h-[500px] md:max-h-[640px]"
              referrerPolicy="no-referrer"
            />
            {product.isBestSeller && (
              <span className="absolute top-4 left-4 text-[10px] font-semibold tracking-widest uppercase bg-[#1A1816] text-[#FAF8F5] px-3 py-1">
                Peca Més Venuda
              </span>
            )}
            <span className="absolute bottom-4 left-4 text-[10px] tracking-wider uppercase bg-white/90 text-[#1A1816] px-2.5 py-1 font-medium shadow-sm">
              Disponible per a compra web
            </span>
          </div>

          {/* Right Column: Details & Specifications */}
          <div className="p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              {/* Category & Name */}
              <div>
                <span className="text-[11px] tracking-[0.25em] uppercase text-[#8C7355] block font-light mb-1">
                  {product.categoryLabel[currentLang]} · Alta Joieria Fina
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl text-[#1A1816] font-normal">
                  {product.name[currentLang]}
                </h2>
                <div className="mt-2 text-2xl font-serif text-[#1A1816] tabular-nums font-semibold flex items-baseline gap-2">
                  <span>€{product.price.toLocaleString('es-ES')}</span>
                  <span className="text-xs text-[#8C8276] font-sans font-normal uppercase">IVA inclòs</span>
                </div>
              </div>

              {/* Description */}
              <p className="text-sm text-[#5C554B] leading-relaxed font-light">
                {product.description[currentLang]}
              </p>

              {/* Original Piece Finish */}
              <div className="pt-2 border-t border-[#EAE3D8]">
                <span className="text-xs font-medium uppercase tracking-wider text-[#3A3530] block">
                  Metall Original de la Peça:
                </span>
                <span className="text-sm text-[#8C7355] font-medium block mt-0.5">
                  {product.specs.metal}
                </span>
              </div>

              {/* Ring Size (If ring) */}
              {product.category === 'rings' && (
                <div className="space-y-2 pt-2 border-t border-[#EAE3D8]">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium uppercase tracking-wider text-[#3A3530]">
                      Talla de l'Anell:
                    </span>
                    <button
                      onClick={() => setShowSizeGuide(!showSizeGuide)}
                      className="text-[11px] text-[#8C7355] underline hover:text-[#1A1816] cursor-pointer flex items-center gap-1"
                    >
                      <Ruler className="w-3 h-3" />
                      <span>Guia de talles</span>
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {ringSizes.map((sz) => (
                      <button
                        key={sz}
                        onClick={() => setSelectedSize(sz)}
                        className={`px-3 py-1.5 text-xs border transition-colors cursor-pointer ${
                          selectedSize === sz
                            ? 'border-[#1A1816] bg-[#1A1816] text-white font-medium'
                            : 'border-[#DED7CB] text-[#3A3530] hover:border-[#8C7355]'
                        }`}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>

                  {showSizeGuide && (
                    <div className="p-3 bg-[#EFEAE2] text-[11px] text-[#5C554B] border border-[#DDD5C7] mt-2 leading-relaxed">
                      La talla 12 equival a 16.5 mm de diàmetre interior (52 mm de contorn). Si dubtes entre dues talles, escull la més gran o sol·licita l'ajustament de talla gratuït posterior.
                    </div>
                  )}
                </div>
              )}

              {/* Technical Specifications */}
              <div className="space-y-1.5 pt-2 border-t border-[#EAE3D8] text-xs text-[#5C554B]">
                <span className="text-[10px] font-semibold tracking-wider uppercase text-[#8C7355] block">
                  Especificacions Artesanals & Puresa
                </span>
                <div className="grid grid-cols-2 gap-2 text-[11px]">
                  <div>
                    <span className="text-[#8C8276]">Metall: </span>
                    <span className="text-[#1A1816] font-medium">{product.specs.metal}</span>
                  </div>
                  <div>
                    <span className="text-[#8C8276]">Pedres: </span>
                    <span className="text-[#1A1816] font-medium">{product.specs.stones}</span>
                  </div>
                  <div>
                    <span className="text-[#8C8276]">Puresa: </span>
                    <span className="text-[#1A1816] font-medium">{product.specs.purity}</span>
                  </div>
                  <div>
                    <span className="text-[#8C8276]">Certificat: </span>
                    <span className="text-[#1A1816] font-medium">{product.specs.certification}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3 pt-4 border-t border-[#EAE3D8]">
              <div className="flex gap-3">
                <button
                  onClick={handleAdd}
                  disabled={justAdded}
                  className={`flex-1 py-4 px-6 text-xs font-medium tracking-[0.2em] uppercase transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer ${
                    justAdded
                      ? 'bg-[#386641] text-white'
                      : 'bg-[#1A1816] text-[#FAF8F5] hover:bg-[#A8834F]'
                  }`}
                >
                  {justAdded ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Afegit a la teva Cistella!</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4 text-[#EADBCE]" />
                      <span>Afegir a la Cistella per Comprar</span>
                    </>
                  )}
                </button>

                <button
                  onClick={() => onToggleWishlist(product)}
                  className={`p-4 border transition-colors cursor-pointer ${
                    isWish
                      ? 'border-[#A8834F] bg-[#F5EFE6] text-[#A8834F]'
                      : 'border-[#DED7CB] text-[#3A3530] hover:text-[#A8834F]'
                  }`}
                  aria-label="Llista de Desitjos"
                >
                  <Heart className={`w-5 h-5 ${isWish ? 'fill-current' : ''}`} />
                </button>
              </div>

              {/* Guarantees */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between text-[11px] text-[#736B61] gap-2 pt-1">
                <span className="flex items-center gap-1.5 text-[#386641] font-medium">
                  <Truck className="w-3.5 h-3.5" />
                  <span>Enviament blindat gratuït a domicili</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <Gift className="w-3.5 h-3.5 text-[#A8834F]" />
                  <span>Estoig de regal & certificat oficial</span>
                </span>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};
