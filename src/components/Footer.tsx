import React, { useState } from 'react';
import { ArrowRight, Check, ShieldCheck, Truck, RotateCcw } from 'lucide-react';
import { Language, PageTab } from '../types';
import { translations } from '../data/translations';
import { SITE_LAST_UPDATED, SITE_VERSION } from '../config/siteMeta';
import { submitToFormspree } from '../services/formspree';

interface FooterProps {
  currentLang: Language;
  activeTab: PageTab;
  onTabChange: (tab: PageTab, subSection?: 'story' | 'international') => void;
}

export const Footer: React.FC<FooterProps> = ({ currentLang, activeTab, onTabChange }) => {
  const _t = translations[currentLang];
  void _t;
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [isSubscribing, setIsSubscribing] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [subscribeError, setSubscribeError] = useState<string | null>(null);

  const catalanQuotes = [
    'Joies que expliquen la teva història.',
    'Elegància en cada detall.',
    'Creades per ser un tresor etern.',
    'Descobreix la teva peça atemporal.',
  ];

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail || isSubscribing) return;

    setIsSubscribing(true);
    setSubscribeError(null);
    try {
      await submitToFormspree({
        formType: 'Subscripció Club Privat ELORA',
        _subject: 'ELORA Newsletter · Nova subscripció',
        email: newsletterEmail,
        language: currentLang,
      });
      setSubscribed(true);
      setNewsletterEmail('');
      setTimeout(() => setSubscribed(false), 6000);
    } catch {
      setSubscribeError('No s’ha pogut completar la subscripció. Torna-ho a provar.');
    } finally {
      setIsSubscribing(false);
    }
  };

  const handleLinkClick = (
    e: React.MouseEvent,
    tab: PageTab,
    subSection?: 'story' | 'international'
  ) => {
    e.preventDefault();
    onTabChange(tab, subSection);
  };

  return (
    <footer className="bg-[#121110] text-[#D8CEBE] border-t border-[#262320]">
      {/* Editorial Quotes Ribbon */}
      <div className="border-b border-[#262320] py-6 px-4 bg-[#181615]">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-around gap-6 text-center text-xs tracking-[0.2em] uppercase font-light text-[#A89F93]">
          {catalanQuotes.map((q, idx) => (
            <span key={idx} className="flex items-center gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#A8834F]"></span>
              <span className="font-serif italic text-sm text-[#EAE2D5]">"{q}"</span>
            </span>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        
        {/* Web sale confidence strip in footer */}
        <div className="mb-14 pb-10 border-b border-[#262320] grid grid-cols-1 sm:grid-cols-3 gap-6 text-center sm:text-left">
          <div className="flex items-center justify-center sm:justify-start gap-3">
            <Truck className="w-5 h-5 text-[#A8834F]" />
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#FAF8F5] block">
                Enviament Web Assegurat
              </span>
              <span className="text-[11px] text-[#8C8276]">
                Gratuït a tota la Unió Europea en 24-48h
              </span>
            </div>
          </div>
          <div className="flex items-center justify-center sm:justify-start gap-3">
            <ShieldCheck className="w-5 h-5 text-[#A8834F]" />
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#FAF8F5] block">
                Autenticitat Certificada
              </span>
              <span className="text-[11px] text-[#8C8276]">
                Certificats gemmològics GIA & HRD inclosos
              </span>
            </div>
          </div>
          <div className="flex items-center justify-center sm:justify-start gap-3">
            <RotateCcw className="w-5 h-5 text-[#A8834F]" />
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#FAF8F5] block">
                Garantia de Devolució
              </span>
              <span className="text-[11px] text-[#8C8276]">
                30 dies de devolució i ajust de talla gratuït
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-16">
          
          {/* Brand & Atelier Column */}
          <div className="lg:col-span-4 space-y-5">
            <div>
              <span className="font-serif text-3xl tracking-[0.25em] text-[#FAF8F5] block font-normal">
                ELORA
              </span>
              <span className="text-[10px] tracking-[0.35em] text-[#A8834F] uppercase block mt-0.5">
                Haute Joaillerie · Boutique en Línia
              </span>
            </div>
            <p className="text-sm text-[#998F82] font-light leading-relaxed max-w-sm">
              Maison de joieria fina internacional que ofereix venda oficial per web i atenció personalitzada en salons privats europeus.
            </p>
            <div className="text-xs tracking-wider uppercase text-[#EADBCE] pt-2">
              <span className="text-[#A8834F]">Ateliers & Salons:</span> Barcelona · París · Anvers · Milà
            </div>
            <div className="text-xs text-[#8C8276]">
              Consergeria web: <a href="mailto:concierge@elorajewelry.com" className="text-[#EADBCE] underline hover:text-[#A8834F]">concierge@elorajewelry.com</a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-semibold tracking-[0.2em] uppercase text-[#FAF8F5]">
              Pestanyes
            </h4>
            <ul className="space-y-2.5 text-xs text-[#998F82] tracking-wider">
              <li>
                <a
                  href="#inici"
                  onClick={(e) => handleLinkClick(e, 'home')}
                  className={`transition-colors hover:text-[#A8834F] ${
                    activeTab === 'home' ? 'text-[#A8834F] font-semibold' : ''
                  }`}
                >
                  Inici
                </a>
              </li>
              <li>
                <a
                  href="#cataleg"
                  onClick={(e) => handleLinkClick(e, 'catalog')}
                  className={`transition-colors hover:text-[#A8834F] ${
                    activeTab === 'catalog' ? 'text-[#A8834F] font-semibold' : ''
                  }`}
                >
                  Catàleg & Compra Online
                </a>
              </li>
              <li>
                <a
                  href="#qui-som"
                  onClick={(e) => handleLinkClick(e, 'about', 'story')}
                  className={`transition-colors hover:text-[#A8834F] ${
                    activeTab === 'about' ? 'text-[#A8834F] font-semibold' : ''
                  }`}
                >
                  Qui Som
                </a>
              </li>
              <li>
                <a
                  href="#qui-som-internacional"
                  onClick={(e) => handleLinkClick(e, 'about', 'international')}
                  className="hover:text-[#A8834F] transition-colors"
                >
                  Presència Internacional
                </a>
              </li>
              <li>
                <a
                  href="#seguiment"
                  onClick={(e) => handleLinkClick(e, 'tracking')}
                  className={`transition-colors hover:text-[#A8834F] ${
                    activeTab === 'tracking' ? 'text-[#A8834F] font-semibold' : ''
                  }`}
                >
                  Seguiment d'Enviaments
                </a>
              </li>
              <li>
                <a
                  href="#blog"
                  onClick={(e) => handleLinkClick(e, 'blog')}
                  className={`transition-colors hover:text-[#A8834F] ${
                    activeTab === 'blog' ? 'text-[#A8834F] font-semibold' : ''
                  }`}
                >
                  Blog d'Alta Joieria
                </a>
              </li>
              <li>
                <a
                  href="#contacte"
                  onClick={(e) => handleLinkClick(e, 'contact')}
                  className={`transition-colors hover:text-[#A8834F] ${
                    activeTab === 'contact' ? 'text-[#A8834F] font-semibold' : ''
                  }`}
                >
                  Contacte & Salons
                </a>
              </li>
            </ul>
          </div>

          {/* Luxury Services */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-semibold tracking-[0.2em] uppercase text-[#FAF8F5]">
              Serveis de la Boutique
            </h4>
            <ul className="space-y-2.5 text-xs text-[#998F82] tracking-wider">
              <li>
                <button
                  onClick={() => onTabChange('catalog')}
                  className="hover:text-[#A8834F] transition-colors cursor-pointer text-left"
                >
                  Catàleg & Venda Online
                </button>
              </li>
              <li>
                <button
                  onClick={() => onTabChange('tracking')}
                  className="hover:text-[#A8834F] transition-colors cursor-pointer text-left"
                >
                  Seguiment en Temps Real
                </button>
              </li>
              <li>
                <button
                  onClick={() => onTabChange('contact')}
                  className="hover:text-[#A8834F] transition-colors cursor-pointer text-left"
                >
                  Cita Presencial al Saló
                </button>
              </li>
              <li>
                <button
                  onClick={() => onTabChange('blog')}
                  className="hover:text-[#A8834F] transition-colors cursor-pointer text-left"
                >
                  Guia d'Or 18K i Diamants
                </button>
              </li>
              <li>
                <button
                  onClick={() => onTabChange('about', 'international')}
                  className="hover:text-[#A8834F] transition-colors cursor-pointer text-left"
                >
                  Certificats GIA & HRD
                </button>
              </li>
              <li>
                <button
                  onClick={() => onTabChange('blog')}
                  className="hover:text-[#A8834F] transition-colors cursor-pointer text-left"
                >
                  Manteniment & Cura
                </button>
              </li>
            </ul>
          </div>

          {/* Newsletter Column */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-xs font-semibold tracking-[0.2em] uppercase text-[#FAF8F5]">
              Club Privat ELORA
            </h4>
            <p className="text-xs text-[#998F82] leading-relaxed">
              Subscriu-te per rebre llançaments exclusius de la boutique en línia i accés a vendes privades.
            </p>

            {subscribed ? (
              <div className="p-3 bg-[#262320] text-xs text-[#A8834F] flex items-center gap-2">
                <Check className="w-4 h-4" />
                <span>Benvinguda al Club Privat ELORA. Subscripció confirmada.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <div className="flex">
                  <input
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="El teu correu electrònic"
                    className="flex-1 px-4 py-2.5 bg-[#1F1C1A] border border-[#3A3530] text-xs text-[#FAF8F5] focus:outline-none focus:border-[#A8834F]"
                  />
                  <button
                    type="submit"
                    disabled={isSubscribing}
                    className="px-4 py-2.5 bg-[#A8834F] hover:bg-[#8F6C3E] text-white text-xs uppercase tracking-wider transition-colors cursor-pointer flex items-center justify-center disabled:opacity-60"
                    aria-label="Subscriure's"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
                {subscribeError && (
                  <span className="text-[11px] text-[#E07A6B] block">
                    {subscribeError}
                  </span>
                )}
                <span className="text-[10px] text-[#736B61] block">
                  Confidencialitat garantida. Enviament de novetats seleccionades.
                </span>
              </form>
            )}
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#262320] flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#736B61] gap-4 text-center sm:text-left">
          <div className="space-y-1">
            <p>© {new Date().getFullYear()} ELORA Haute Joaillerie. Tots els drets reservats. Venda oficial per internet.</p>
            <p className="text-[#A89F93] tracking-wider uppercase text-[10px]">
              Data d'actualització: <span className="text-[#EADBCE] font-medium">{SITE_LAST_UPDATED}</span> · <span className="text-[#A8834F] font-semibold">{SITE_VERSION}</span>
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <span className="hover:text-[#A8834F] cursor-pointer">Condicions de Venda Online</span>
            <span className="hover:text-[#A8834F] cursor-pointer">Privacitat & Cookies</span>
            <span className="hover:text-[#A8834F] cursor-pointer">Certificat Fairmined 18K</span>
          </div>
        </div>

        {/* Educational Purpose Notice */}
        <div className="mt-6 pt-5 border-t border-[#1F1D1A] text-center">
          <p className="text-[11px] leading-relaxed text-[#A89F93] font-light max-w-3xl mx-auto">
            {currentLang === 'es'
              ? 'Aviso académico: Esta página web ha sido diseñada y publicada únicamente con finalidad educativa y formativa. La marca, el catálogo, los precios y las funcionalidades de compra forman parte de un proyecto demostrativo de aprendizaje sin actividad comercial real.'
              : currentLang === 'en'
              ? 'Academic notice: This website has been designed and published solely for educational and learning purposes. The brand, catalog, pricing, and purchasing flows are part of a non-commercial academic demonstration project.'
              : 'Avís acadèmic: Aquesta pàgina web ha estat dissenyada i publicada únicament amb finalitat educativa i formativa. La marca, el catàleg, els preus i el procés de compra formen part d’un projecte demostratiu d’aprenentatge sense activitat comercial real.'}
          </p>
        </div>
      </div>
    </footer>
  );
};
