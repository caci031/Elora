import React from 'react';
import { X, Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { Product, Language } from '../types';

interface WishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: Product[];
  onRemoveFromWishlist: (productId: string) => void;
  onAddToCart: (product: Product) => void;
  currentLang: Language;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onRemoveFromWishlist,
  onAddToCart,
  currentLang,
}) => {
  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex justify-end animate-fadeIn"
      onClick={onClose}
    >
      <div 
        className="w-full sm:w-[440px] max-w-full h-full h-[100dvh] max-h-[100dvh] bg-[#FAFAF7] border-l border-[#DDD3C2] shadow-2xl flex flex-col min-h-0 relative z-50 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-[#E8E2D9] flex items-center justify-between shrink-0 bg-[#FAF8F5]">
          <div className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-[#A8834F] fill-current" />
            <h2 className="font-serif text-lg sm:text-xl text-[#1A1816] tracking-wide font-medium">
              Peces Desades ({items.length})
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-[#3A3530] hover:text-[#1A1816] hover:bg-[#EFEAE2] transition-colors cursor-pointer"
            aria-label="Tancar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3.5 min-h-0 overscroll-contain">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-12">
              <div className="w-16 h-16 rounded-full bg-[#EFEAE2] flex items-center justify-center text-[#8C8276]">
                <Heart className="w-8 h-8 stroke-[1.2]" />
              </div>
              <h3 className="font-serif text-xl text-[#1A1816]">
                No tens cap joia guardada
              </h3>
              <p className="text-xs text-[#736B61] max-w-xs leading-relaxed">
                Clica la icona de cor de qualsevol peça per guardar-la als teus favorits i comprar-la més endavant.
              </p>
            </div>
          ) : (
            items.map((product) => (
              <div
                key={product.id}
                className="flex gap-3.5 p-3 bg-white border border-[#EAE3D8] hover:border-[#C4B5A0] transition-colors"
              >
                <img
                  src={product.image}
                  alt={product.name[currentLang]}
                  className="w-20 h-20 object-cover bg-[#EFEAE2] shrink-0"
                  referrerPolicy="no-referrer"
                />
                <div className="flex-1 flex flex-col justify-between min-w-0">
                  <div>
                    <div className="flex items-start justify-between gap-1">
                      <h4 className="font-serif text-sm font-medium text-[#1A1816] line-clamp-1">
                        {product.name[currentLang]}
                      </h4>
                      <button
                        onClick={() => onRemoveFromWishlist(product.id)}
                        className="text-[#998F83] hover:text-[#B91C1C] transition-colors p-1 shrink-0"
                        aria-label="Eliminar de favorits"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <span className="text-xs text-[#8C7355] block">
                      {product.categoryLabel[currentLang]}
                    </span>
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <span className="font-serif text-sm font-semibold text-[#1A1816] tabular-nums">
                      €{product.price.toLocaleString('es-ES')}
                    </span>
                    <button
                      onClick={() => {
                        onAddToCart(product);
                        onRemoveFromWishlist(product.id);
                      }}
                      className="py-1.5 px-3 bg-[#1A1816] text-[#FAF8F5] text-xs uppercase tracking-wider hover:bg-[#A8834F] transition-colors flex items-center gap-1.5 cursor-pointer shrink-0"
                    >
                      <ShoppingBag className="w-3 h-3 text-[#EADBCE]" />
                      <span>Afegir</span>
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="p-4 sm:p-5 bg-[#FAF8F5] border-t border-[#E8E2D9] shrink-0">
          <button
            onClick={onClose}
            className="w-full py-3 bg-[#1A1816] text-[#FAF8F5] text-xs font-medium tracking-[0.2em] uppercase hover:bg-[#A8834F] transition-colors cursor-pointer"
          >
            Continuar a la Boutique
          </button>
        </div>

      </div>
    </div>
  );
};
