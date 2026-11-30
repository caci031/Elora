import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, ShieldCheck, Gift, ArrowRight, Truck } from 'lucide-react';
import { CartItem, Language } from '../types';
import { translations } from '../data/translations';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number, metal: string, size?: string) => void;
  onRemoveItem: (productId: string, metal: string, size?: string) => void;
  onOpenCheckout: (discountPercent: number, giftWrap: boolean) => void;
  currentLang: Language;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onOpenCheckout,
  currentLang,
}) => {
  if (!isOpen) return null;

  const t = translations[currentLang];
  const [promoCode, setPromoCode] = useState('');
  const [discount, setDiscount] = useState(0);
  const [giftWrap, setGiftWrap] = useState(true);
  const [promoMessage, setPromoMessage] = useState<string | null>(null);

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const discountAmount = (subtotal * discount) / 100;
  const finalTotal = subtotal - discountAmount;

  const handleApplyPromo = () => {
    const code = promoCode.trim().toUpperCase();
    if (code === '3PER2' || code === '3FOR2') {
      setDiscount(33.33);
      setPromoMessage('Promoció 3PER2 aplicada: 1 peça gratuïta de regal!');
    } else if (code === 'ELORA10') {
      setDiscount(10);
      setPromoMessage('Descompte de benvinguda del 10% aplicat correctament');
    } else {
      setPromoMessage('Codi no vàlid (prova els codis: 3PER2 o ELORA10)');
    }
  };

  const totalItemCount = items.reduce((acc, i) => acc + i.quantity, 0);

  return (
    <div 
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex justify-end animate-fadeIn"
      onClick={onClose}
    >
      <div 
        className="w-full sm:w-[460px] max-w-full h-full h-[100dvh] max-h-[100dvh] bg-[#FAFAF7] border-l border-[#DDD3C2] shadow-2xl flex flex-col min-h-0 relative z-50 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header (shrink-0 stays visible always) */}
        <div className="p-3.5 sm:p-4 border-b border-[#E8E2D9] flex items-center justify-between shrink-0 bg-[#FAF8F5]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-[#EFEAE2] flex items-center justify-center text-[#A8834F] shrink-0">
              <ShoppingBag className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-serif text-base sm:text-lg text-[#1A1816] tracking-wide font-medium leading-tight">
                La Teva Cistella
              </h2>
              <span className="text-[11px] text-[#8C7355] block">
                {totalItemCount} {totalItemCount === 1 ? 'article seleccionat' : 'articles seleccionats'}
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-[#3A3530] hover:text-[#1A1816] hover:bg-[#EFEAE2] transition-colors rounded-none cursor-pointer shrink-0"
            aria-label="Tancar cistella"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cart Item List (Scrollable middle container with min-h-0) */}
        <div className="flex-1 overflow-y-auto p-3.5 sm:p-4 space-y-3 min-h-0 overscroll-contain">
            {items.length === 0 ? (
              <div className="h-full min-h-[280px] flex flex-col items-center justify-center text-center space-y-4 py-8">
                <div className="w-16 h-16 rounded-full bg-[#EFEAE2] flex items-center justify-center text-[#8C8276]">
                  <ShoppingBag className="w-8 h-8 stroke-[1.2]" />
                </div>
                <h3 className="font-serif text-xl text-[#1A1816]">
                  La teva cistella és buida
                </h3>
                <p className="text-xs text-[#736B61] max-w-xs leading-relaxed">
                  Explora les nostres col·leccions d’alta joieria i afegeix la teva peça atemporal per a compra en línia.
                </p>
                <button
                  onClick={onClose}
                  className="px-6 py-3 bg-[#1A1816] text-[#FAF8F5] text-xs uppercase tracking-widest hover:bg-[#A8834F] transition-colors cursor-pointer"
                >
                  Descobrir Col·leccions
                </button>
              </div>
            ) : (
              <div className="space-y-3.5">
                {items.map((item, idx) => (
                  <div
                    key={`${item.product.id}-${item.selectedMetal}-${item.selectedSize || ''}-${idx}`}
                    className="flex gap-3 sm:gap-4 p-3 bg-white border border-[#EAE3D8] shadow-xs"
                  >
                    {/* Thumbnail */}
                    <div className="w-20 h-20 sm:w-22 sm:h-22 bg-[#EFEAE2] shrink-0 overflow-hidden relative">
                      <img
                        src={item.product.image}
                        alt={item.product.name[currentLang]}
                        className="w-full h-full object-cover object-center"
                        referrerPolicy="no-referrer"
                      />
                    </div>

                    {/* Details */}
                    <div className="flex-1 flex flex-col justify-between min-w-0">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="font-serif text-sm font-medium text-[#1A1816] line-clamp-1 leading-snug">
                            {item.product.name[currentLang]}
                          </h4>
                          <button
                            onClick={() =>
                              onRemoveItem(
                                item.product.id,
                                item.selectedMetal,
                                item.selectedSize
                              )
                            }
                            className="text-[#998F83] hover:text-[#B91C1C] transition-colors p-1 shrink-0"
                            aria-label="Eliminar article"
                            title="Eliminar de la cistella"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <span className="text-[11px] text-[#8C7355] block truncate mt-0.5">
                          {item.selectedMetal} {item.selectedSize ? `· Talla ${item.selectedSize}` : ''}
                        </span>
                      </div>

                      <div className="flex items-center justify-between pt-2">
                        {/* Quantity Counter */}
                        <div className="flex items-center border border-[#DED7CB] bg-[#FAF8F5]">
                          <button
                            onClick={() =>
                              onUpdateQuantity(
                                item.product.id,
                                item.quantity - 1,
                                item.selectedMetal,
                                item.selectedSize
                              )
                            }
                            className="p-1 sm:p-1.5 text-[#554F47] hover:bg-[#EFEAE2] transition-colors cursor-pointer"
                            aria-label="Disminuir quantitat"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-2.5 text-xs font-semibold tabular-nums text-[#1A1816]">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              onUpdateQuantity(
                                item.product.id,
                                item.quantity + 1,
                                item.selectedMetal,
                                item.selectedSize
                              )
                            }
                            className="p-1 sm:p-1.5 text-[#554F47] hover:bg-[#EFEAE2] transition-colors cursor-pointer"
                            aria-label="Augmentar quantitat"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        {/* Price */}
                        <div className="text-right">
                          <span className="font-serif text-sm sm:text-base font-semibold text-[#1A1816] tabular-nums">
                            €{(item.product.price * item.quantity).toFixed(2).replace('.', ',')}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}

                {/* Gift Wrap Toggle */}
                <div className="p-3 bg-[#F5EFE6] border border-[#E5DDD0] flex items-start gap-2.5">
                  <input
                    type="checkbox"
                    id="giftWrap"
                    checked={giftWrap}
                    onChange={(e) => setGiftWrap(e.target.checked)}
                    className="mt-0.5 accent-[#A8834F] w-4 h-4"
                  />
                  <label htmlFor="giftWrap" className="cursor-pointer text-xs text-[#554F47]">
                    <span className="font-medium text-[#1A1816] flex items-center gap-1.5">
                      <Gift className="w-3.5 h-3.5 text-[#A8834F]" />
                      Estoig artesanal de regal de cortesia (Gratuït)
                    </span>
                    <span className="block text-[11px] text-[#736B61] mt-0.5 leading-tight">
                      Inclou caixa rígida lacada ELORA, cinta de seda i certificat d'origen.
                    </span>
                  </label>
                </div>

                {/* Privilege Code Voucher */}
                <div className="pt-1">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Codi: 3PER2 o ELORA10"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      className="flex-1 px-3 py-2 bg-white border border-[#DED7CB] text-xs uppercase tracking-wider text-[#1A1816] focus:border-[#A8834F] focus:outline-none"
                    />
                    <button
                      onClick={handleApplyPromo}
                      className="px-3.5 py-2 bg-[#1A1816] text-[#FAF8F5] text-xs tracking-wider uppercase hover:bg-[#A8834F] transition-colors cursor-pointer shrink-0"
                    >
                      Aplicar
                    </button>
                  </div>
                  {promoMessage && (
                    <span className="block text-[11px] text-[#A8834F] mt-1 font-medium">
                      {promoMessage}
                    </span>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Footer & Checkout Call (shrink-0 pinned at bottom) */}
          {items.length > 0 && (
            <div className="p-3.5 sm:p-4 bg-[#FAF8F5] border-t border-[#E8E2D9] space-y-2.5 shrink-0 shadow-[0_-4px_16px_rgba(0,0,0,0.04)]">
              <div className="space-y-1 text-xs text-[#5C554B]">
                <div className="flex justify-between items-center">
                  <span>Subtotal</span>
                  <span className="tabular-nums font-medium text-[#1A1816]">
                    €{subtotal.toFixed(2).replace('.', ',')}
                  </span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between items-center text-[#A8834F]">
                    <span>Descompte promocional</span>
                    <span className="tabular-nums font-semibold">
                      -€{discountAmount.toFixed(2).replace('.', ',')}
                    </span>
                  </div>
                )}
                <div className="flex justify-between items-center">
                  <span className="flex items-center gap-1 text-[11px] sm:text-xs">
                    <Truck className="w-3.5 h-3.5 text-[#386641] shrink-0" />
                    Enviament blindat a domicili
                  </span>
                  <span className="text-[#386641] font-semibold text-xs">
                    Gratuït (Assegurat)
                  </span>
                </div>
                <div className="flex justify-between items-center pt-1.5 border-t border-[#EAE3D8] text-sm text-[#1A1816] font-semibold">
                  <span className="font-serif text-sm sm:text-base">Total (IVA inclòs)</span>
                  <span className="font-serif text-base sm:text-lg tabular-nums">
                    €{finalTotal.toFixed(2).replace('.', ',')}
                  </span>
                </div>
              </div>

              <button
                onClick={() => onOpenCheckout(discount, giftWrap)}
                className="w-full py-3 sm:py-3.5 px-4 bg-[#1A1816] text-[#FAF8F5] hover:bg-[#A8834F] text-xs font-medium tracking-[0.18em] uppercase transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-md active:scale-[0.99]"
              >
                <span>Tramitar Comanda Segura per Web</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>

              <div className="flex items-center justify-center gap-1.5 text-[10px] text-[#8C8276] uppercase tracking-wider text-center">
                <ShieldCheck className="w-3.5 h-3.5 text-[#A8834F] shrink-0" />
                <span className="truncate">Compra protegida amb xifratge bancari SSL 256 bits</span>
              </div>
            </div>
          )}

        </div>
      </div>
  );
};
