import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle, Instagram, AlertCircle } from 'lucide-react';
import { Language, ContactFormData } from '../types';
import { translations } from '../data/translations';
import { submitToFormspree } from '../services/formspree';

interface ContactSectionProps {
  currentLang: Language;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ currentLang }) => {
  const t = translations[currentLang];
  const [formData, setFormData] = useState<ContactFormData>({
    fullName: '',
    email: '',
    phone: '',
    inquiryType: 'appointment',
    city: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.email || !formData.message || isSubmitting) return;

    setIsSubmitting(true);
    setSubmitError(null);
    try {
      await submitToFormspree({
        formType: 'Formulari de Contacte ELORA',
        _subject: `ELORA Contacte (${formData.inquiryType}) · ${formData.fullName}`,
        fullName: formData.fullName,
        email: formData.email,
        phone: formData.phone || '-',
        city: formData.city || '-',
        inquiryType: formData.inquiryType,
        message: formData.message,
        language: currentLang,
      });

      setIsSuccess(true);
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        inquiryType: 'appointment',
        city: '',
        message: '',
      });
      setTimeout(() => setIsSuccess(false), 7000);
    } catch {
      setSubmitError(
        'No s’ha pogut enviar el missatge ara mateix. Revisa les dades o torna-ho a intentar en uns segons.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-[#FAFAF7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.25em] text-[#8C7355] uppercase mb-3">
            <span className="w-5 h-[1px] bg-[#A8834F]"></span>
            <span>{t.contact.eyebrow}</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#1A1816] font-normal tracking-tight text-balance">
            {t.contact.title}
          </h2>
          <p className="mt-4 text-[#5F574E] text-base sm:text-lg font-light leading-relaxed">
            {t.contact.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Left Column: Interactive Contact & Appointment Form */}
          <div className="lg:col-span-7 bg-[#FAF8F5] p-8 sm:p-10 border border-[#E8E2D9] shadow-sm">
            <h3 className="font-serif text-2xl text-[#1A1816] font-medium mb-6">
              {t.contact.formTitle}
            </h3>

            {isSuccess ? (
              <div className="p-8 bg-[#F0EBE1] border border-[#DDD3C2] text-center space-y-4">
                <CheckCircle className="w-10 h-10 text-[#A8834F] mx-auto" />
                <h4 className="font-serif text-2xl text-[#1A1816]">
                  Missatge Rebut
                </h4>
                <p className="text-sm text-[#574F45] leading-relaxed max-w-md mx-auto">
                  {t.contact.sentSuccess}
                </p>
                <button
                  onClick={() => setIsSuccess(false)}
                  className="mt-4 px-6 py-2.5 text-xs uppercase tracking-widest bg-[#1A1816] text-white hover:bg-[#A8834F] transition-colors"
                >
                  Enviar un altre missatge
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Name */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium uppercase tracking-wider text-[#3A3530]">
                      {t.contact.nameLabel} *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={(e) =>
                        setFormData({ ...formData, fullName: e.target.value })
                      }
                      placeholder={t.contact.namePlaceholder}
                      className="w-full px-4 py-3 bg-[#FAF8F5] border border-[#DED7CB] focus:border-[#A8834F] focus:outline-none text-sm text-[#1A1816] rounded-none transition-colors"
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium uppercase tracking-wider text-[#3A3530]">
                      {t.contact.emailLabel} *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      placeholder={t.contact.emailPlaceholder}
                      className="w-full px-4 py-3 bg-[#FAF8F5] border border-[#DED7CB] focus:border-[#A8834F] focus:outline-none text-sm text-[#1A1816] rounded-none transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Phone */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium uppercase tracking-wider text-[#3A3530]">
                      {t.contact.phoneLabel}
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      placeholder={t.contact.phonePlaceholder}
                      className="w-full px-4 py-3 bg-[#FAF8F5] border border-[#DED7CB] focus:border-[#A8834F] focus:outline-none text-sm text-[#1A1816] rounded-none transition-colors"
                    />
                  </div>

                  {/* City */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium uppercase tracking-wider text-[#3A3530]">
                      {t.contact.cityLabel}
                    </label>
                    <input
                      type="text"
                      value={formData.city}
                      onChange={(e) =>
                        setFormData({ ...formData, city: e.target.value })
                      }
                      placeholder="Barcelona, París, Ginebra..."
                      className="w-full px-4 py-3 bg-[#FAF8F5] border border-[#DED7CB] focus:border-[#A8834F] focus:outline-none text-sm text-[#1A1816] rounded-none transition-colors"
                    />
                  </div>
                </div>

                {/* Inquiry Type */}
                <div className="space-y-1.5">
                  <label className="text-xs font-medium uppercase tracking-wider text-[#3A3530]">
                    {t.contact.typeLabel}
                  </label>
                  <select
                    value={formData.inquiryType}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        inquiryType: e.target.value as ContactFormData['inquiryType'],
                      })
                    }
                    className="w-full px-4 py-3 bg-[#FAF8F5] border border-[#DED7CB] focus:border-[#A8834F] focus:outline-none text-sm text-[#1A1816] rounded-none transition-colors"
                  >
                    <option value="appointment">{t.contact.typeOptions.appointment}</option>
                    <option value="bespoke">{t.contact.typeOptions.bespoke}</option>
                    <option value="order">{t.contact.typeOptions.order}</option>
                    <option value="press">{t.contact.typeOptions.press}</option>
                  </select>
                </div>

                {/* Message */}
                <div className="space-y-1.5">
                  <label className="text-xs font-medium uppercase tracking-wider text-[#3A3530]">
                    {t.contact.messageLabel} *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    placeholder={t.contact.messagePlaceholder}
                    className="w-full px-4 py-3 bg-[#FAF8F5] border border-[#DED7CB] focus:border-[#A8834F] focus:outline-none text-sm text-[#1A1816] rounded-none transition-colors resize-none"
                  />
                </div>

                {submitError && (
                  <div className="p-3.5 bg-[#FAF2F0] border border-[#D8B4AC] text-[#7A352A] flex items-center gap-2.5 text-xs">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{submitError}</span>
                  </div>
                )}

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 px-8 bg-[#1A1816] text-[#FAF8F5] hover:bg-[#A8834F] text-xs font-medium tracking-[0.2em] uppercase transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{isSubmitting ? t.contact.sending : t.contact.sendBtn}</span>
                </button>
              </form>
            )}
          </div>

          {/* Right Column: Concierge Info, Brand Email, Boutique Address & Socials */}
          <div className="lg:col-span-5 space-y-8 flex flex-col justify-between">
            <div className="space-y-6">
              <div>
                <span className="text-[11px] font-semibold tracking-[0.2em] text-[#8C7355] uppercase block mb-1">
                  {t.contact.directContact}
                </span>
                <h3 className="font-serif text-2xl text-[#1A1816]">
                  Saló Privat & Consergeria ELORA
                </h3>
              </div>

              {/* Fictive Brand Domain Email (Prompt Requirement) */}
              <div className="p-5 bg-[#F5EFE6] border border-[#E5DDD0] space-y-1">
                <span className="text-[10px] tracking-wider uppercase text-[#8C8276] block">
                  Correu Oficial de la Marca
                </span>
                <a
                  href={`mailto:${t.contact.emailDomain}`}
                  className="font-serif text-lg sm:text-2xl text-[#1A1816] hover:text-[#A8834F] transition-colors block font-medium break-all"
                >
                  {t.contact.emailDomain}
                </a>
                <span className="text-xs text-[#736B61] block pt-1">
                  Atenció confidencial per a clientes i encàrrecs privats
                </span>
              </div>

              {/* Contact List */}
              <div className="space-y-4 text-sm text-[#574F45]">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-[#A8834F] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-[#1A1816] block">
                      Atelier Insígnia
                    </span>
                    <span>{t.contact.salonAddress}</span>
                    <span className="block text-xs text-[#8C8276]">
                      Accés amb cita prèvia confirmada
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="w-5 h-5 text-[#A8834F] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-[#1A1816] block">
                      Línia de Consergeria
                    </span>
                    <span>+34 932 150 880 (Barcelona)</span>
                    <span className="block text-xs text-[#8C8276]">
                      +33 1 42 68 00 12 (París - Saló Place Vendôme)
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="w-5 h-5 text-[#A8834F] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-[#1A1816] block">
                      Horari d'Atenció
                    </span>
                    <span>{t.contact.conciergeHours}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Links (Prompt requirement) */}
            <div className="pt-6 border-t border-[#E8E2D9]">
              <span className="text-[11px] font-semibold tracking-[0.2em] text-[#8C7355] uppercase block mb-3">
                Xarxes Socials & Editorials
              </span>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 py-2 px-4 bg-[#F2ECE3] hover:bg-[#1A1816] hover:text-white text-xs tracking-wider uppercase text-[#3A3530] transition-colors"
                >
                  <Instagram className="w-4 h-4 shrink-0" />
                  <span>@elorajewelry</span>
                </a>

                <a
                  href="https://pinterest.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 py-2 px-4 bg-[#F2ECE3] hover:bg-[#1A1816] hover:text-white text-xs tracking-wider uppercase text-[#3A3530] transition-colors"
                >
                  <span>Pinterest Moodboard</span>
                </a>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
