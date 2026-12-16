import React, { useState } from 'react';
import { X, ShieldCheck, CheckCircle, CreditCard, Lock, ArrowRight, Printer, Truck } from 'lucide-react';
import { CartItem, Language, PageTab } from '../types';
import { translations } from '../data/translations';
import { createShipment } from '../services/sheetdb';
import { submitToFormspree } from '../services/formspree';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  discountPercent: number;
  giftWrap: boolean;
  currentLang: Language;
  onClearCart: () => void;
  onTrackOrder?: (trackingCode: string) => void;
  onNavigatePolicy?: (tab: PageTab) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  items,
  discountPercent,
  giftWrap,
  currentLang,
  onClearCart,
  onTrackOrder,
  onNavigatePolicy,
}) => {
  if (!isOpen) return null;

  const t = translations[currentLang];
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderId, setOrderId] = useState<string>('');

  const [shippingData, setShippingData] = useState({
    fullName: 'Clara Martorell i Soler',
    email: 'clara.martorell@example.com',
    address: 'Carrer de Mallorca, 240, 3r 2a',
    city: 'Barcelona',
    postalCode: '08008',
    country: 'Catalunya / Espanya',
    phone: '+34 612 345 678',
  });

  const [paymentMethod, setPaymentMethod] = useState<'card' | 'transfer' | 'salon'>('card');
  const [cardData, setCardData] = useState({
    number: '•••• •••• •••• 4821',
    expiry: '08/28',
    cvc: '742',
  });

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const discountAmount = (subtotal * discountPercent) / 100;
  const finalTotal = subtotal - discountAmount;

  const handleProceedToPayment = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(2);
  };

  const handleConfirmOrder = async () => {
    setIsProcessing(true);
    const generatedCode = `TRK_${Math.floor(100 + Math.random() * 900)}`;

    const etaDate = new Date();
    etaDate.setDate(etaDate.getDate() + 2);
    const formattedEta = `${String(etaDate.getDate()).padStart(2, '0')}/${String(
      etaDate.getMonth() + 1
    ).padStart(2, '0')}/${etaDate.getFullYear()}`;

    await Promise.allSettled([
      createShipment({
        tracking_code: generatedCode,
        client: shippingData.fullName,
        origin: 'barcelona',
        destination: shippingData.city.trim().toLowerCase() || 'barcelona',
        status: 'en magatzem',
        location: 'barcelona',
        eta: formattedEta,
      }),
      submitToFormspree({
        formType: 'Nova Comanda Boutique Web ELORA',
        _subject: `ELORA Nova Comanda ${generatedCode} · ${shippingData.fullName}`,
        tracking_code: generatedCode,
        fullName: shippingData.fullName,
        email: shippingData.email,
        phone: shippingData.phone,
        address: `${shippingData.address}, ${shippingData.postalCode} ${shippingData.city}, ${shippingData.country}`,
        paymentMethod,
        giftWrap: giftWrap ? 'Sí' : 'No',
        items: items
          .map(
            (i) =>
              `${i.product.name[currentLang]} (x${i.quantity} · ${i.selectedMetal}${
                i.selectedSize ? ` · ${i.selectedSize}` : ''
              })`
          )
          .join(' | '),
        totalEur: `€${finalTotal.toFixed(2)}`,
      }),
    ]);

    setOrderId(generatedCode);
    setIsProcessing(false);
    setStep(3);
    onClearCart();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-4 md:p-6 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-[#FAFAF7] border border-[#DDD3C2] shadow-2xl overflow-hidden max-h-[96dvh] sm:max-h-[92vh] flex flex-col">
        
        {/* Header */}
        <div className="p-4 sm:p-6 border-b border-[#E8E2D9] flex items-center justify-between bg-[#FAF8F5] shrink-0">
          <div>
            <span className="text-[10px] tracking-[0.25em] uppercase text-[#8C7355] block font-light">
              Maison ELORA · Passarel·la de Compra en Línia
            </span>
            <h2 className="font-serif text-lg sm:text-2xl text-[#1A1816]">
              {step === 3 ? 'Comanda Confirmada amb Èxit' : 'Tramitació de Comanda Segura per Web'}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 sm:p-2 text-[#3A3530] hover:text-[#1A1816] hover:bg-[#EFEAE2] transition-colors cursor-pointer shrink-0"
            aria-label="Tancar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Steps indicator */}
        {step !== 3 && (
          <div className="px-4 sm:px-6 py-2.5 bg-[#F4EFE6] border-b border-[#E8E2D9] flex items-center justify-between text-[11px] sm:text-xs tracking-wider uppercase text-[#736B61] shrink-0">
            <span className={step === 1 ? 'text-[#1A1816] font-semibold' : ''}>
              1. Dades Lliurament
            </span>
            <span className="text-[#BDB4A8]">→</span>
            <span className={step === 2 ? 'text-[#1A1816] font-semibold' : ''}>
              2. Pagament Segur
            </span>
            <span className="text-[#BDB4A8]">→</span>
            <span className="text-[#736B61]">
              3. Confirmació
            </span>
          </div>
        )}

        {/* Body content */}
        <div className="p-4 sm:p-6 md:p-8 overflow-y-auto flex-1 min-h-0 overscroll-contain">
          {step === 1 && (
            <form onSubmit={handleProceedToPayment} className="space-y-4">
              <h3 className="font-serif text-lg text-[#1A1816] mb-2">
                Adreça de Lliurament Assegurat a Domicili
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs uppercase text-[#3A3530] block mb-1">
                    Nom i Cognoms *
                  </label>
                  <input
                    type="text"
                    required
                    value={shippingData.fullName}
                    onChange={(e) =>
                      setShippingData({ ...shippingData, fullName: e.target.value })
                    }
                    className="w-full px-3 py-2 bg-white border border-[#DED7CB] text-sm text-[#1A1816] focus:border-[#A8834F] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs uppercase text-[#3A3530] block mb-1">
                    Correu de Seguiment *
                  </label>
                  <input
                    type="email"
                    required
                    value={shippingData.email}
                    onChange={(e) =>
                      setShippingData({ ...shippingData, email: e.target.value })
                    }
                    className="w-full px-3 py-2 bg-white border border-[#DED7CB] text-sm text-[#1A1816] focus:border-[#A8834F] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs uppercase text-[#3A3530] block mb-1">
                  Adreça Completa (Carrer, Número, Pis) *
                </label>
                <input
                  type="text"
                  required
                  value={shippingData.address}
                  onChange={(e) =>
                    setShippingData({ ...shippingData, address: e.target.value })
                  }
                  className="w-full px-3 py-2 bg-white border border-[#DED7CB] text-sm text-[#1A1816] focus:border-[#A8834F] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs uppercase text-[#3A3530] block mb-1">
                    Població / Ciutat *
                  </label>
                  <input
                    type="text"
                    required
                    value={shippingData.city}
                    onChange={(e) =>
                      setShippingData({ ...shippingData, city: e.target.value })
                    }
                    className="w-full px-3 py-2 bg-white border border-[#DED7CB] text-sm text-[#1A1816] focus:border-[#A8834F] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs uppercase text-[#3A3530] block mb-1">
                    Codi Postal *
                  </label>
                  <input
                    type="text"
                    required
                    value={shippingData.postalCode}
                    onChange={(e) =>
                      setShippingData({ ...shippingData, postalCode: e.target.value })
                    }
                    className="w-full px-3 py-2 bg-white border border-[#DED7CB] text-sm text-[#1A1816] focus:border-[#A8834F] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs uppercase text-[#3A3530] block mb-1">
                    País o Territori *
                  </label>
                  <input
                    type="text"
                    required
                    value={shippingData.country}
                    onChange={(e) =>
                      setShippingData({ ...shippingData, country: e.target.value })
                    }
                    className="w-full px-3 py-2 bg-white border border-[#DED7CB] text-sm text-[#1A1816] focus:border-[#A8834F] focus:outline-none"
                  />
                </div>
              </div>

              <div className="pt-2">
                <label className="text-xs uppercase text-[#3A3530] block mb-1">
                  Telèfon per al missatger blindat *
                </label>
                <input
                  type="tel"
                  required
                  value={shippingData.phone}
                  onChange={(e) =>
                    setShippingData({ ...shippingData, phone: e.target.value })
                  }
                  className="w-full px-3 py-2 bg-white border border-[#DED7CB] text-sm text-[#1A1816] focus:border-[#A8834F] focus:outline-none"
                />
              </div>

              {/* EU / Non-EU Shipping & Customs Note */}
              <div className="p-3 bg-[#F5EFE6] border border-[#E5DDD0] text-[11px] text-[#5C554B] leading-relaxed space-y-1">
                <p>
                  {currentLang === 'es'
                    ? 'Envío asegurado 24–48 h gratuito dentro de la UE. Fuera de la UE, los plazos y posibles aranceles o impuestos locales dependen del país de destino.'
                    : currentLang === 'en'
                    ? 'Complimentary 24–48h insured delivery within the EU. Outside the EU, transit times and potential customs duties or local taxes depend on the destination country.'
                    : 'Enviament assegurat 24–48 h gratuït dins la UE. Fora de la UE, els terminis i possibles aranzels o impostos locals depenen del país de destinació.'}
                </p>
                {onNavigatePolicy && (
                  <div className="flex flex-wrap gap-x-3 gap-y-1 pt-0.5 text-[#8C7355]">
                    <button
                      type="button"
                      onClick={() => onNavigatePolicy('shipping')}
                      className="underline hover:text-[#1A1816] cursor-pointer"
                    >
                      {currentLang === 'es'
                        ? 'Envíos y Aduanas'
                        : currentLang === 'en'
                        ? 'Shipping & Customs'
                        : 'Enviaments i Duanes'}
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigatePolicy('returns')}
                      className="underline hover:text-[#1A1816] cursor-pointer"
                    >
                      {currentLang === 'es'
                        ? 'Devoluciones (30 días)'
                        : currentLang === 'en'
                        ? '30-Day Returns'
                        : 'Devolucions (30 dies)'}
                    </button>
                  </div>
                )}
              </div>

              <div className="pt-4 flex justify-between items-center border-t border-[#E8E2D9]">
                <button
                  type="button"
                  onClick={onClose}
                  className="text-xs uppercase text-[#8C8276] hover:text-[#1A1816] cursor-pointer"
                >
                  Cancel·lar
                </button>
                <button
                  type="submit"
                  className="py-3 px-6 bg-[#1A1816] text-[#FAF8F5] text-xs uppercase tracking-widest hover:bg-[#A8834F] transition-colors flex items-center gap-2 cursor-pointer"
                >
                  <span>Continuar al Pagament</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div>
                <h3 className="font-serif text-lg text-[#1A1816] mb-3">
                  Tria el Mètode de Pagament Segur
                </h3>
                <div className="space-y-2">
                  <label
                    onClick={() => setPaymentMethod('card')}
                    className={`p-3.5 border flex items-center justify-between cursor-pointer transition-colors ${
                      paymentMethod === 'card'
                        ? 'border-[#1A1816] bg-[#F4EFE6]'
                        : 'border-[#DED7CB] bg-white'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <CreditCard className="w-5 h-5 text-[#A8834F]" />
                      <span className="text-xs font-medium text-[#1A1816]">
                        Targeta de Crèdit / Dèbit (Visa, Mastercard, Amex)
                      </span>
                    </div>
                    <span className="text-[10px] text-[#8C7355] uppercase font-semibold">
                      Xifratge SSL 256-Bit
                    </span>
                  </label>

                  <label
                    onClick={() => setPaymentMethod('transfer')}
                    className={`p-3.5 border flex items-center justify-between cursor-pointer transition-colors ${
                      paymentMethod === 'transfer'
                        ? 'border-[#1A1816] bg-[#F4EFE6]'
                        : 'border-[#DED7CB] bg-white'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Lock className="w-5 h-5 text-[#A8834F]" />
                      <span className="text-xs font-medium text-[#1A1816]">
                        Transferència Bancària Segura (Consergeria Directa)
                      </span>
                    </div>
                  </label>

                  <label
                    onClick={() => setPaymentMethod('salon')}
                    className={`p-3.5 border flex items-center justify-between cursor-pointer transition-colors ${
                      paymentMethod === 'salon'
                        ? 'border-[#1A1816] bg-[#F4EFE6]'
                        : 'border-[#DED7CB] bg-white'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <ShieldCheck className="w-5 h-5 text-[#A8834F]" />
                      <span className="text-xs font-medium text-[#1A1816]">
                        Pagament Presencial al Saló Privat (Barcelona / París)
                      </span>
                    </div>
                  </label>
                </div>
              </div>

              {/* Card Inputs if card selected */}
              {paymentMethod === 'card' && (
                <div className="p-4 bg-white border border-[#EAE3D8] space-y-3">
                  <div>
                    <label className="text-[11px] uppercase text-[#554F47] block mb-1">
                      Número de Targeta
                    </label>
                    <input
                      type="text"
                      value={cardData.number}
                      onChange={(e) =>
                        setCardData({ ...cardData, number: e.target.value })
                      }
                      className="w-full px-3 py-2 border border-[#DED7CB] text-xs tracking-wider"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-[11px] uppercase text-[#554F47] block mb-1">
                        Caducitat (MM/AA)
                      </label>
                      <input
                        type="text"
                        value={cardData.expiry}
                        onChange={(e) =>
                          setCardData({ ...cardData, expiry: e.target.value })
                        }
                        className="w-full px-3 py-2 border border-[#DED7CB] text-xs"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] uppercase text-[#554F47] block mb-1">
                        Codi CVC / CVV
                      </label>
                      <input
                        type="text"
                        value={cardData.cvc}
                        onChange={(e) =>
                          setCardData({ ...cardData, cvc: e.target.value })
                        }
                        className="w-full px-3 py-2 border border-[#DED7CB] text-xs"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Order total recap */}
              <div className="p-4 bg-[#F5EFE6] border border-[#E5DDD0] space-y-1.5 text-xs">
                <div className="flex justify-between text-[#5C554B]">
                  <span>Total comanda ({items.length} peces seleccionades):</span>
                  <span className="font-serif text-base font-semibold text-[#1A1816] tabular-nums">
                    €{finalTotal.toLocaleString('es-ES')}
                  </span>
                </div>
                {giftWrap && (
                  <span className="text-[11px] text-[#A8834F] block">
                    ✓ Inclou estoig artesanal de regal i sobre lacrat de cortesia
                  </span>
                )}
                <span className="text-[11px] text-[#736B61] block">
                  ✓ Lliurament blindat assegurat amb seguiment privat per correu i SMS
                </span>
                {onNavigatePolicy && (
                  <div className="pt-1.5 border-t border-[#E5DDD0] text-[10px] text-[#736B61] flex flex-wrap items-center gap-x-2 gap-y-1">
                    <span>
                      {currentLang === 'es'
                        ? 'Consulta antes de confirmar:'
                        : currentLang === 'en'
                        ? 'Review prior to confirmation:'
                        : 'Consulta abans de confirmar:'}
                    </span>
                    <button
                      type="button"
                      onClick={() => onNavigatePolicy('terms')}
                      className="underline text-[#8C7355] hover:text-[#1A1816] cursor-pointer"
                    >
                      {currentLang === 'es'
                        ? 'Condiciones de Venta Online'
                        : currentLang === 'en'
                        ? 'Online Terms of Sale'
                        : 'Condicions de Venda Online'}
                    </button>
                    <span>·</span>
                    <button
                      type="button"
                      onClick={() => onNavigatePolicy('privacy')}
                      className="underline text-[#8C7355] hover:text-[#1A1816] cursor-pointer"
                    >
                      {currentLang === 'es'
                        ? 'Privacidad & Cookies'
                        : currentLang === 'en'
                        ? 'Privacy & Cookies'
                        : 'Privacitat & Cookies'}
                    </button>
                  </div>
                )}
              </div>

              <div className="pt-2 flex justify-between items-center">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="text-xs uppercase text-[#8C8276] hover:text-[#1A1816] cursor-pointer"
                >
                  ← Tornar a dades
                </button>
                <button
                  type="button"
                  disabled={isProcessing}
                  onClick={handleConfirmOrder}
                  className="py-3.5 px-6 bg-[#1A1816] text-[#FAF8F5] text-xs uppercase tracking-widest hover:bg-[#A8834F] transition-colors flex items-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  <Lock className="w-3.5 h-3.5 text-[#EADBCE]" />
                  <span>{isProcessing ? 'Verificant connexió bancària...' : 'Finalitzar Compra en Línia'}</span>
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="text-center py-6 space-y-6">
              <div className="w-16 h-16 rounded-full bg-[#EAE3D8] text-[#A8834F] flex items-center justify-center mx-auto">
                <CheckCircle className="w-10 h-10" />
              </div>
              <div className="space-y-2">
                <span className="text-xs uppercase tracking-[0.25em] text-[#8C7355] block">
                  Compra Oficial Realitzada
                </span>
                <h3 className="font-serif text-3xl text-[#1A1816]">
                  La teva comanda ha estat confirmada
                </h3>
                <p className="text-sm text-[#574F45] max-w-md mx-auto leading-relaxed">
                  Hem rebut la teva comanda correctament. El nostre equip d'artesans prepara el teu estoig de luxe amb els certificats d'autenticitat corresponents per al lliurament blindat privat.
                </p>
              </div>

              {/* Order Box receipt */}
              <div className="p-6 bg-[#FAF8F5] border border-[#DDD3C2] max-w-md mx-auto text-left space-y-3 shadow-sm">
                <div className="flex justify-between text-xs pb-2 border-b border-[#E8E2D9]">
                  <span className="text-[#8C8276]">Número de referència:</span>
                  <span className="font-mono font-bold text-[#1A1816]">{orderId}</span>
                </div>
                <div className="flex justify-between text-xs pb-2 border-b border-[#E8E2D9]">
                  <span className="text-[#8C8276]">Destinatari:</span>
                  <span className="text-[#1A1816] font-medium">{shippingData.fullName}</span>
                </div>
                <div className="flex justify-between text-xs pb-2 border-b border-[#E8E2D9]">
                  <span className="text-[#8C8276]">Adreça de lliurament:</span>
                  <span className="text-[#1A1816] text-right font-medium">{shippingData.address}, {shippingData.city}</span>
                </div>
                <div className="flex justify-between text-xs pb-2 border-b border-[#E8E2D9]">
                  <span className="text-[#8C8276]">Mètode d'enviament:</span>
                  <span className="text-[#386641] font-medium flex items-center gap-1">
                    <Truck className="w-3.5 h-3.5" />
                    Missatgeria Blindada Assegurada (24-48h)
                  </span>
                </div>
                <div className="flex justify-between text-sm pt-1">
                  <span className="font-serif font-medium text-[#1A1816]">Import total pagat:</span>
                  <span className="font-serif font-bold text-[#1A1816] tabular-nums">
                    €{finalTotal.toLocaleString('es-ES')}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap justify-center gap-3 pt-2">
                {onTrackOrder && (
                  <button
                    onClick={() => onTrackOrder(orderId)}
                    className="py-2.5 px-5 bg-[#A8834F] text-white text-xs uppercase tracking-widest hover:bg-[#8F6C3E] flex items-center gap-1.5 cursor-pointer"
                  >
                    <Truck className="w-3.5 h-3.5" />
                    <span>Seguir Enviament ({orderId})</span>
                  </button>
                )}
                <button
                  onClick={() => window.print()}
                  className="py-2.5 px-5 border border-[#DED7CB] text-xs uppercase tracking-wider text-[#3A3530] hover:bg-[#EFEAE2] flex items-center gap-1.5 cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Imprimir Rebut de Compra</span>
                </button>
                <button
                  onClick={onClose}
                  className="py-2.5 px-6 bg-[#1A1816] text-white text-xs uppercase tracking-widest hover:bg-[#A8834F] cursor-pointer"
                >
                  Tancar Finestra
                </button>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
