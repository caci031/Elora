import React, { useState } from 'react';
import { ArrowRight, Check, ShieldCheck, Truck, RotateCcw } from 'lucide-react';
import { Language, PageTab } from '../types';
import { SITE_LAST_UPDATED, SITE_VERSION } from '../config/siteMeta';
import { submitToFormspree } from '../services/formspree';

interface FooterProps {
  currentLang: Language;
  activeTab: PageTab;
  onTabChange: (tab: PageTab, subSection?: 'story' | 'international') => void;
}

const footerCopy: Record<
  Language,
  {
    shippingStripTitle: string;
    shippingStripSub: string;
    authStripTitle: string;
    authStripSub: string;
    returnsStripTitle: string;
    returnsStripSub: string;
    brandSub: string;
    brandDesc: string;
    conciergeLabel: string;
    navTitle: string;
    navLinks: {
      home: string;
      catalog: string;
      about: string;
      international: string;
      tracking: string;
      blog: string;
      contact: string;
    };
    servicesTitle: string;
    serviceLinks: {
      shipping: string;
      returns: string;
      tracking: string;
      appointment: string;
      goldGuide: string;
      certs: string;
    };
    newsletterTitle: string;
    newsletterSub: string;
    newsletterPlaceholder: string;
    newsletterSuccess: string;
    newsletterError: string;
    newsletterDisclaimer: string;
    rights: string;
    updatedLabel: string;
    termsLabel: string;
    privacyLabel: string;
    shippingBottomLabel: string;
    returnsBottomLabel: string;
    fairminedLabel: string;
    academicNotice: string;
  }
> = {
  ca: {
    shippingStripTitle: 'Enviament Web Assegurat',
    shippingStripSub: 'Gratuït a la UE (24-48h) · Enviament internacional assegurat',
    authStripTitle: 'Autenticitat Certificada',
    authStripSub: 'Certificats gemmològics GIA & HRD inclosos',
    returnsStripTitle: 'Garantia de Devolució',
    returnsStripSub: '30 dies de devolució i ajust de talla gratuït',
    brandSub: 'Haute Joaillerie · Boutique en Línia',
    brandDesc:
      'Maison de joieria fina internacional B2C que ofereix venda directa per web i atenció personalitzada en salons privats europeus.',
    conciergeLabel: 'Consergeria web:',
    navTitle: 'Pestanyes',
    navLinks: {
      home: 'Inici',
      catalog: 'Catàleg & Compra Online',
      about: 'Qui Som',
      international: 'Presència Internacional',
      tracking: "Seguiment d'Enviaments",
      blog: "Blog d'Alta Joieria",
      contact: 'Contacte & Salons',
    },
    servicesTitle: 'Atenció al Client & Serveis',
    serviceLinks: {
      shipping: 'Enviaments Internacionals i Duanes',
      returns: 'Política de Devolucions (30 dies)',
      tracking: 'Seguiment en Temps Real',
      appointment: 'Cita Presencial al Saló',
      goldGuide: "Guia d'Or 18K i Diamants",
      certs: 'Certificats GIA & HRD',
    },
    newsletterTitle: 'Club Privat ELORA',
    newsletterSub:
      'Subscriu-te per rebre llançaments exclusius de la boutique en línia i accés a vendes privades.',
    newsletterPlaceholder: 'El teu correu electrònic',
    newsletterSuccess: 'Benvinguda al Club Privat ELORA. Subscripció confirmada.',
    newsletterError: 'No s’ha pogut completar la subscripció. Torna-ho a provar.',
    newsletterDisclaimer: 'Confidencialitat garantida. Enviament de novetats seleccionades.',
    rights: 'ELORA Haute Joaillerie. Tots els drets reservats. Venda oficial per internet.',
    updatedLabel: "Data d'actualització:",
    termsLabel: 'Condicions de Venda Online',
    privacyLabel: 'Privacitat & Cookies',
    shippingBottomLabel: 'Enviaments Internacionals',
    returnsBottomLabel: 'Devolucions',
    fairminedLabel: 'Certificat Fairmined 18K',
    academicNotice:
      'Avís acadèmic: Aquesta pàgina web ha estat dissenyada i publicada únicament amb finalitat educativa i formativa. La marca, el catàleg, els preus i el procés de compra formen part d’un projecte demostratiu d’aprenentatge sense activitat comercial real.',
  },
  es: {
    shippingStripTitle: 'Envío Web Asegurado',
    shippingStripSub: 'Gratuito en la UE (24-48h) · Envío internacional asegurado',
    authStripTitle: 'Autenticidad Certificada',
    authStripSub: 'Certificados gemológicos GIA & HRD incluidos',
    returnsStripTitle: 'Garantía de Devolución',
    returnsStripSub: '30 días de devolución y ajuste de talla gratuito',
    brandSub: 'Haute Joaillerie · Boutique Online',
    brandDesc:
      'Maison de joyería fina internacional B2C que ofrece venta directa al consumidor por web y atención personalizada en salones privados europeos.',
    conciergeLabel: 'Conserjería web:',
    navTitle: 'Pestañas',
    navLinks: {
      home: 'Inicio',
      catalog: 'Catálogo & Compra Online',
      about: 'Quiénes Somos',
      international: 'Presencia Internacional',
      tracking: 'Seguimiento de Envíos',
      blog: 'Blog de Alta Joyería',
      contact: 'Contacto & Salones',
    },
    servicesTitle: 'Atención al Cliente & Servicios',
    serviceLinks: {
      shipping: 'Envíos Internacionales y Aduanas',
      returns: 'Política de Devoluciones (30 días)',
      tracking: 'Seguimiento en Tiempo Real',
      appointment: 'Cita Presencial en Salón',
      goldGuide: 'Guía de Oro 18K y Diamantes',
      certs: 'Certificados GIA & HRD',
    },
    newsletterTitle: 'Club Privado ELORA',
    newsletterSub:
      'Suscríbete para recibir lanzamientos exclusivos de la boutique online y acceso a ventas privadas.',
    newsletterPlaceholder: 'Tu correo electrónico',
    newsletterSuccess: 'Bienvenida al Club Privado ELORA. Suscripción confirmada.',
    newsletterError: 'No se ha podido completar la suscripción. Inténtalo de nuevo.',
    newsletterDisclaimer: 'Confidencialidad garantizada. Envío de novedades seleccionadas.',
    rights: 'ELORA Haute Joaillerie. Todos los derechos reservados. Venta oficial por internet.',
    updatedLabel: 'Fecha de actualización:',
    termsLabel: 'Condiciones de Venta Online',
    privacyLabel: 'Privacidad & Cookies',
    shippingBottomLabel: 'Envíos Internacionales',
    returnsBottomLabel: 'Devoluciones',
    fairminedLabel: 'Certificado Fairmined 18K',
    academicNotice:
      'Aviso académico: Esta página web ha sido diseñada y publicada únicamente con finalidad educativa y formativa. La marca, el catálogo, los precios y las funcionalidades de compra forman parte de un proyecto demostrativo de aprendizaje sin actividad comercial real.',
  },
  en: {
    shippingStripTitle: 'Insured Web Delivery',
    shippingStripSub: 'Free EU shipping (24-48h) · Insured worldwide courier',
    authStripTitle: 'Certified Authenticity',
    authStripSub: 'Official GIA & HRD gemological certificates included',
    returnsStripTitle: 'Return Guarantee',
    returnsStripSub: '30-day return policy & complimentary resizing',
    brandSub: 'Haute Joaillerie · Online Boutique',
    brandDesc:
      'International direct-to-consumer (B2C) fine jewelry house offering official online ordering and private European salon consultations.',
    conciergeLabel: 'Web concierge:',
    navTitle: 'Sections',
    navLinks: {
      home: 'Home',
      catalog: 'Catalog & Online Shop',
      about: 'About Us',
      international: 'International Presence',
      tracking: 'Shipment Tracking',
      blog: 'High Jewelry Journal',
      contact: 'Contact & Salons',
    },
    servicesTitle: 'Client Care & Services',
    serviceLinks: {
      shipping: 'International Shipping & Customs',
      returns: 'Return Policy (30 Days)',
      tracking: 'Real-Time Tracking',
      appointment: 'Private Salon Appointment',
      goldGuide: '18K Gold & Diamond Guide',
      certs: 'GIA & HRD Certificates',
    },
    newsletterTitle: 'The ELORA Private Club',
    newsletterSub:
      'Subscribe to receive exclusive online boutique previews and private sale invitations.',
    newsletterPlaceholder: 'Your email address',
    newsletterSuccess: 'Welcome to the ELORA Private Club. Subscription confirmed.',
    newsletterError: 'Unable to complete your subscription right now. Please try again.',
    newsletterDisclaimer: 'Privacy guaranteed. Curated collection updates only.',
    rights: 'ELORA Haute Joaillerie. All rights reserved. Official online store.',
    updatedLabel: 'Last updated:',
    termsLabel: 'Online Terms of Sale',
    privacyLabel: 'Privacy & Cookies',
    shippingBottomLabel: 'International Shipping',
    returnsBottomLabel: 'Return Policy',
    fairminedLabel: 'Fairmined 18K Certified',
    academicNotice:
      'Academic notice: This website has been designed and published solely for educational and learning purposes. The brand, catalog, pricing, and purchasing flows are part of a non-commercial academic demonstration project.',
  },
};

export const Footer: React.FC<FooterProps> = ({ currentLang, activeTab, onTabChange }) => {
  const c = footerCopy[currentLang];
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
      setSubscribeError(c.newsletterError);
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
          <button
            type="button"
            onClick={() => onTabChange('shipping')}
            className="flex items-center justify-center sm:justify-start gap-3 text-left group cursor-pointer"
          >
            <Truck className="w-5 h-5 text-[#A8834F] shrink-0" />
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#FAF8F5] group-hover:text-[#A8834F] transition-colors block">
                {c.shippingStripTitle}
              </span>
              <span className="text-[11px] text-[#8C8276]">
                {c.shippingStripSub}
              </span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onTabChange('about', 'story')}
            className="flex items-center justify-center sm:justify-start gap-3 text-left group cursor-pointer"
          >
            <ShieldCheck className="w-5 h-5 text-[#A8834F] shrink-0" />
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#FAF8F5] group-hover:text-[#A8834F] transition-colors block">
                {c.authStripTitle}
              </span>
              <span className="text-[11px] text-[#8C8276]">
                {c.authStripSub}
              </span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onTabChange('returns')}
            className="flex items-center justify-center sm:justify-start gap-3 text-left group cursor-pointer"
          >
            <RotateCcw className="w-5 h-5 text-[#A8834F] shrink-0" />
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#FAF8F5] group-hover:text-[#A8834F] transition-colors block">
                {c.returnsStripTitle}
              </span>
              <span className="text-[11px] text-[#8C8276]">
                {c.returnsStripSub}
              </span>
            </div>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-16">
          
          {/* Brand & Atelier Column */}
          <div className="lg:col-span-4 space-y-5">
            <div>
              <span className="font-serif text-3xl tracking-[0.25em] text-[#FAF8F5] block font-normal">
                ELORA
              </span>
              <span className="text-[10px] tracking-[0.35em] text-[#A8834F] uppercase block mt-0.5">
                {c.brandSub}
              </span>
            </div>
            <p className="text-sm text-[#998F82] font-light leading-relaxed max-w-sm">
              {c.brandDesc}
            </p>
            <div className="text-xs tracking-wider uppercase text-[#EADBCE] pt-2">
              <span className="text-[#A8834F]">Ateliers & Salons:</span> Barcelona · París · Anvers · Milà
            </div>
            <div className="text-xs text-[#8C8276]">
              {c.conciergeLabel}{' '}
              <a
                href="mailto:concierge@elorajewelry.com"
                className="text-[#EADBCE] underline hover:text-[#A8834F]"
              >
                concierge@elorajewelry.com
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-semibold tracking-[0.2em] uppercase text-[#FAF8F5]">
              {c.navTitle}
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
                  {c.navLinks.home}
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
                  {c.navLinks.catalog}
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
                  {c.navLinks.about}
                </a>
              </li>
              <li>
                <a
                  href="#qui-som-internacional"
                  onClick={(e) => handleLinkClick(e, 'about', 'international')}
                  className="hover:text-[#A8834F] transition-colors"
                >
                  {c.navLinks.international}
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
                  {c.navLinks.tracking}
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
                  {c.navLinks.blog}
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
                  {c.navLinks.contact}
                </a>
              </li>
            </ul>
          </div>

          {/* Client Care & Services */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-semibold tracking-[0.2em] uppercase text-[#FAF8F5]">
              {c.servicesTitle}
            </h4>
            <ul className="space-y-2.5 text-xs text-[#998F82] tracking-wider">
              <li>
                <a
                  href="#enviaments"
                  onClick={(e) => handleLinkClick(e, 'shipping')}
                  className={`transition-colors hover:text-[#A8834F] ${
                    activeTab === 'shipping' ? 'text-[#A8834F] font-semibold' : ''
                  }`}
                >
                  {c.serviceLinks.shipping}
                </a>
              </li>
              <li>
                <a
                  href="#devolucions"
                  onClick={(e) => handleLinkClick(e, 'returns')}
                  className={`transition-colors hover:text-[#A8834F] ${
                    activeTab === 'returns' ? 'text-[#A8834F] font-semibold' : ''
                  }`}
                >
                  {c.serviceLinks.returns}
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onTabChange('tracking')}
                  className="hover:text-[#A8834F] transition-colors cursor-pointer text-left"
                >
                  {c.serviceLinks.tracking}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onTabChange('contact')}
                  className="hover:text-[#A8834F] transition-colors cursor-pointer text-left"
                >
                  {c.serviceLinks.appointment}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onTabChange('blog')}
                  className="hover:text-[#A8834F] transition-colors cursor-pointer text-left"
                >
                  {c.serviceLinks.goldGuide}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onTabChange('about', 'international')}
                  className="hover:text-[#A8834F] transition-colors cursor-pointer text-left"
                >
                  {c.serviceLinks.certs}
                </button>
              </li>
            </ul>
          </div>

          {/* Newsletter Column */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-xs font-semibold tracking-[0.2em] uppercase text-[#FAF8F5]">
              {c.newsletterTitle}
            </h4>
            <p className="text-xs text-[#998F82] leading-relaxed">
              {c.newsletterSub}
            </p>

            {subscribed ? (
              <div className="p-3 bg-[#262320] text-xs text-[#A8834F] flex items-center gap-2">
                <Check className="w-4 h-4 shrink-0" />
                <span>{c.newsletterSuccess}</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <div className="flex">
                  <input
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder={c.newsletterPlaceholder}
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
                  {c.newsletterDisclaimer}
                </span>
              </form>
            )}
          </div>

        </div>

        {/* Bottom Bar with Functional Legal & Policy Links */}
        <div className="pt-8 border-t border-[#262320] flex flex-col lg:flex-row items-center justify-between text-[11px] text-[#736B61] gap-4 text-center lg:text-left">
          <div className="space-y-1">
            <p>© {new Date().getFullYear()} {c.rights}</p>
            <p className="text-[#A89F93] tracking-wider uppercase text-[10px]">
              {c.updatedLabel}{' '}
              <span className="text-[#EADBCE] font-medium">{SITE_LAST_UPDATED}</span> ·{' '}
              <span className="text-[#A8834F] font-semibold">{SITE_VERSION}</span>
            </p>
          </div>
          <nav
            aria-label="Enllaços legals i atenció al client"
            className="flex flex-wrap items-center justify-center gap-4 sm:gap-6"
          >
            <a
              href="#enviaments"
              onClick={(e) => handleLinkClick(e, 'shipping')}
              className={`hover:text-[#A8834F] transition-colors ${
                activeTab === 'shipping' ? 'text-[#A8834F] font-semibold underline' : ''
              }`}
            >
              {c.shippingBottomLabel}
            </a>
            <a
              href="#devolucions"
              onClick={(e) => handleLinkClick(e, 'returns')}
              className={`hover:text-[#A8834F] transition-colors ${
                activeTab === 'returns' ? 'text-[#A8834F] font-semibold underline' : ''
              }`}
            >
              {c.returnsBottomLabel}
            </a>
            <a
              href="#condicions-venda"
              onClick={(e) => handleLinkClick(e, 'terms')}
              className={`hover:text-[#A8834F] transition-colors ${
                activeTab === 'terms' ? 'text-[#A8834F] font-semibold underline' : ''
              }`}
            >
              {c.termsLabel}
            </a>
            <a
              href="#privacitat-cookies"
              onClick={(e) => handleLinkClick(e, 'privacy')}
              className={`hover:text-[#A8834F] transition-colors ${
                activeTab === 'privacy' ? 'text-[#A8834F] font-semibold underline' : ''
              }`}
            >
              {c.privacyLabel}
            </a>
            <a
              href="#qui-som"
              onClick={(e) => handleLinkClick(e, 'about', 'story')}
              className="hover:text-[#A8834F] transition-colors"
            >
              {c.fairminedLabel}
            </a>
          </nav>
        </div>

        {/* Educational Purpose Notice */}
        <div className="mt-6 pt-5 border-t border-[#1F1D1A] text-center">
          <p className="text-[11px] leading-relaxed text-[#A89F93] font-light max-w-3xl mx-auto">
            {c.academicNotice}
          </p>
        </div>
      </div>
    </footer>
  );
};
