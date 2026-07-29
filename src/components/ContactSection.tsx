import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { CLINIC_INFO, FAQS_DATA } from '../data/clinicData';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Car, 
  HelpCircle, 
  ChevronDown, 
  ChevronUp, 
  ExternalLink,
  ShieldCheck,
  Calendar
} from 'lucide-react';

interface ContactSectionProps {
  onOpenBooking: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onOpenBooking }) => {
  const { language, t } = useLanguage();
  const [openFaq, setOpenFaq] = useState<string | null>('faq1');

  const toggleFaq = (id: string) => {
    setOpenFaq(openFaq === id ? null : id);
  };

  return (
    <section id="contact" className="py-16 lg:py-24 bg-cream-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-100 text-brand-800 text-xs font-bold uppercase tracking-wider">
            <span>{t('Hitta till oss i Högsbo', 'Visit Us in Högsbo, Gothenburg')}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-serif text-slate-900 tracking-tight">
            {t('Öppettider, adress &', 'Opening Hours, Address &')}{' '}
            <span className="text-brand-700">{t('vanliga frågor', 'Frequently Asked Questions')}</span>
          </h2>

          <p className="text-base sm:text-lg text-slate-600">
            {t(
              'Du hittar oss på J A Wettergrens gata 6 i Högsbo, Göteborg. Gratis gästparkering finns precis utanför entrén till kliniken.',
              'Find us at J A Wettergrens gata 6 in Högsbo, Gothenburg. Free guest parking is available right outside the clinic entrance.'
            )}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-3xl p-7 border border-slate-200/90 shadow-sm space-y-6">
              <h3 className="text-xl font-bold font-serif text-slate-900 border-b border-slate-100 pb-4">
                {t('Kontakt & Besöksadress', 'Contact & Visitor Address')}
              </h3>

              <div className="space-y-4">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase text-slate-500">
                      {t('Besöksadress', 'Address')}
                    </h4>
                    <p className="text-sm font-bold text-slate-900 mt-0.5">
                      {CLINIC_INFO.address}
                    </p>
                    <p className="text-xs text-slate-500 mt-1">
                      {t('Högsbo / Västra Frölunda, Göteborg', 'Högsbo / Västra Frölunda, Gothenburg')}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase text-slate-500">
                      {t('Telefon (Reception & Akut)', 'Phone (Reception & Emergency)')}
                    </h4>
                    <a
                      href="tel:031894090"
                      className="text-base font-black text-brand-700 hover:text-brand-800 transition-colors block mt-0.5"
                    >
                      {CLINIC_INFO.phone}
                    </a>
                    <p className="text-xs text-slate-500">
                      {t('Telefontid vardagar 08:00–18:00', 'Phone lines open weekdays 08:00–18:00')}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase text-slate-500">
                      {t('E-post', 'Email')}
                    </h4>
                    <a
                      href="mailto:info@husdjurshalsan.se"
                      className="text-sm font-semibold text-slate-800 hover:text-brand-700 transition-colors block mt-0.5"
                    >
                      {CLINIC_INFO.email}
                    </a>
                    <p className="text-xs text-slate-500">
                      {t('För allmänna frågor & tidsbokning', 'For general inquiries & bookings')}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase text-slate-500">
                      {t('Öppettider', 'Opening Hours')}
                    </h4>
                    <div className="text-sm font-bold text-slate-900 mt-0.5 space-y-1">
                      <div className="flex justify-between gap-4">
                        <span>{t('Måndag – Fredag:', 'Monday – Friday:')}</span>
                        <span className="text-brand-700 font-bold">08:00 – 18:00</span>
                      </div>
                      <div className="flex justify-between gap-4 text-slate-500 text-xs">
                        <span>{t('Lördag – Söndag:', 'Saturday – Sunday:')}</span>
                        <span>{t('Stängt', 'Closed')}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pt-2 border-t border-slate-100">
                  <div className="w-10 h-10 rounded-xl bg-cream-100 text-brand-700 flex items-center justify-center flex-shrink-0">
                    <Car className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase text-slate-500">
                      {t('Gratis parkering', 'Free Guest Parking')}
                    </h4>
                    <p className="text-xs text-slate-700 mt-0.5">
                      {t(
                        'Gratis parkeringsplatser finns precis utanför entrén. Med kollektivtrafik åker du enklast till Marklandsgatan eller J A Wettergrens gata.',
                        'Free parking directly outside the entrance. Easily accessible by public transit via Marklandsgatan or J A Wettergrens gata.'
                      )}
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100">
                <button
                  onClick={onOpenBooking}
                  className="w-full flex items-center justify-center gap-2 bg-brand-600 hover:bg-brand-700 text-white font-bold py-3.5 px-4 rounded-xl text-sm shadow-md transition-colors"
                >
                  <Calendar className="w-4 h-4" />
                  <span>{t('Boka tid online dygnet runt', 'Book Online Appointment 24/7')}</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                </button>
              </div>
            </div>

            <a
              href="https://www.google.com/maps/search/?api=1&query=Husdjurshälsan+J+A+Wettergrens+gata+6+421+30+Västra+Frölunda+Göteborg"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-brand-900 to-brand-700 rounded-3xl p-6 text-white flex items-center justify-between group shadow-md hover:shadow-xl transition-all"
            >
              <div className="space-y-1">
                <span className="text-xs text-cream-100 font-bold uppercase tracking-wider">
                  {t('Vägbeskrivning i GPS', 'GPS Directions')}
                </span>
                <h4 className="font-bold font-serif text-lg">
                  {t('Öppna i Google Maps', 'Open in Google Maps')}
                </h4>
                <p className="text-xs text-brand-50/90">
                  J A Wettergrens gata 6, 421 30 Göteborg
                </p>
              </div>
              <div className="w-10 h-10 rounded-full bg-white/10 group-hover:bg-white/20 flex items-center justify-center transition-colors">
                <ExternalLink className="w-5 h-5" />
              </div>
            </a>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-2 mb-2">
              <HelpCircle className="w-5 h-5 text-brand-600" />
              <h3 className="text-xl font-bold font-serif text-slate-900">
                {t('Vanliga frågor & svar (FAQ)', 'Frequently Asked Questions (FAQ)')}
              </h3>
            </div>

            <div className="space-y-3">
              {FAQS_DATA.map((faq) => {
                const isOpen = openFaq === faq.id;
                return (
                  <div
                    key={faq.id}
                    className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-sm transition-colors"
                  >
                    <button
                      onClick={() => toggleFaq(faq.id)}
                      className="w-full p-5 text-left flex items-center justify-between gap-4 font-bold text-slate-900 hover:text-brand-700 transition-colors"
                    >
                      <span className="text-sm sm:text-base">{faq.question[language]}</span>
                      {isOpen ? (
                        <ChevronUp className="w-5 h-5 text-brand-600 flex-shrink-0" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-slate-400 flex-shrink-0" />
                      )}
                    </button>

                    {isOpen && (
                      <div className="px-5 pb-5 pt-1 text-sm text-slate-600 leading-relaxed border-t border-slate-100 bg-cream-50/60 animate-fadeIn">
                        {faq.answer[language]}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="p-5 bg-brand-100/60 rounded-2xl border border-brand-200/80 flex items-start gap-3 mt-6">
              <ShieldCheck className="w-5 h-5 text-brand-700 flex-shrink-0 mt-0.5" />
              <div className="text-xs text-brand-900">
                <span className="font-bold block mb-0.5">
                  {t('Svenska Kennelklubben Partner', 'Swedish Kennel Club Partner')}
                </span>
                {t(
                  'Alla resultat från HD/ED-röntgen, patellaundersökning och officiell ögonlysning registreras direkt hos SKK i samband med besöket.',
                  'All results from HD/ED X-rays, patella checkups, and official eye examinations are registered directly with SKK during your visit.'
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
