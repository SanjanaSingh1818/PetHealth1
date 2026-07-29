import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { CLINIC_INFO } from '../data/clinicData';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  ShieldCheck, 
  Tag, 
  AlertTriangle,
  ExternalLink,
  ArrowUp
} from 'lucide-react';
import { Logo } from './Logo';

interface FooterProps {
  onOpenBooking: () => void;
  onOpenSymptomGuide: () => void;
  onOpenReferral: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenBooking,
  onOpenSymptomGuide,
  onOpenReferral
}) => {
  const { language, setLanguage, t } = useLanguage();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-12 border-t border-brand-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
          <div className="lg:col-span-4 space-y-4">
            <Logo variant="light" showTagline={true} />

            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              {t(
                'Specialiserad smådjursklinik i Högsbo, Göteborg med sju veterinärer, europeiska specialister inom hjärtutredning och ögonlysning samt separata väntrum för hund, katt och exotiska djur.',
                'Specialized small animal veterinary clinic in Högsbo, Gothenburg with seven veterinarians, European specialists in cardiology and ophthalmology, and separate waiting rooms.'
              )}
            </p>

            <div className="flex flex-wrap gap-2 pt-1">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 text-brand-300 text-xs font-bold border border-slate-800">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>SKK Partner</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 text-cream-100 text-xs font-bold border border-slate-800">
                <Tag className="w-3.5 h-3.5" />
                <span>Mecenat 10% rabatt</span>
              </span>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              {t('Snabblänkar', 'Quick Links')}
            </h4>
            <ul className="space-y-2 text-sm font-medium">
              <li><a href="#home" className="hover:text-brand-400 transition-colors">{t('Hem', 'Home')}</a></li>
              <li><a href="#services" className="hover:text-brand-400 transition-colors">{t('Tjänster & Priser', 'Services & Prices')}</a></li>
              <li><a href="#specialties" className="hover:text-brand-400 transition-colors">{t('Specialistmottagning', 'Specialties & Referrals')}</a></li>
              <li><a href="#team" className="hover:text-brand-400 transition-colors">{t('Vårt Team', 'Our Team')}</a></li>
              <li><a href="#contact" className="hover:text-brand-400 transition-colors">{t('Kontakt & FAQ', 'Contact & FAQ')}</a></li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              {t('Specialistvård i Högsbo', 'Our Specialties')}
            </h4>
            <ul className="space-y-2 text-sm text-slate-400 font-medium">
              <li>
                <button onClick={onOpenBooking} className="hover:text-brand-400 transition-colors text-left inline-flex items-center gap-1">
                  {t('Hjärtutredning (EKG / Ultraljud)', 'Cardiology (ECG / Ultrasound)')}
                  <ExternalLink className="w-2.5 h-2.5 opacity-60" />
                </button>
              </li>
              <li>
                <button onClick={onOpenBooking} className="hover:text-brand-400 transition-colors text-left inline-flex items-center gap-1">
                  {t('Tandvård & Tandkirurgi', 'Dental Surgery & Scaling')}
                  <ExternalLink className="w-2.5 h-2.5 opacity-60" />
                </button>
              </li>
              <li>
                <button onClick={onOpenBooking} className="hover:text-brand-400 transition-colors text-left inline-flex items-center gap-1">
                  {t('Officiell SKK Ögonlysning', 'Official SKK Eye Exam')}
                  <ExternalLink className="w-2.5 h-2.5 opacity-60" />
                </button>
              </li>
              <li>
                <button onClick={onOpenBooking} className="hover:text-brand-400 transition-colors text-left inline-flex items-center gap-1">
                  {t('Exotiska djur, Kanin & Fågel', 'Exotic Pets, Rabbits & Avian')}
                  <ExternalLink className="w-2.5 h-2.5 opacity-60" />
                </button>
              </li>
              <li>
                <button onClick={onOpenBooking} className="hover:text-brand-400 transition-colors text-left inline-flex items-center gap-1">
                  {t('Vaccination (10% studentrabatt)', 'Vaccination (10% student disc.)')}
                  <ExternalLink className="w-2.5 h-2.5 opacity-60" />
                </button>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              {t('Kontakt & Akut', 'Contact & Emergency')}
            </h4>

            <div className="space-y-2.5 text-sm text-slate-400">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-brand-400 flex-shrink-0 mt-1" />
                <span>{CLINIC_INFO.address}</span>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-brand-400 flex-shrink-0" />
                <a href="tel:031894090" className="text-white font-bold hover:text-brand-400">
                  {CLINIC_INFO.phone}
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-brand-400 flex-shrink-0" />
                <a href="mailto:info@husdjurshalsan.se" className="hover:text-brand-400">
                  {CLINIC_INFO.email}
                </a>
              </div>

              <div className="flex items-start gap-2.5 pt-1">
                <Clock className="w-4 h-4 text-brand-400 flex-shrink-0 mt-0.5" />
                <span className="text-xs">{t('Mån-Fre 08:00–18:00', 'Mon-Fri 08:00–18:00')}</span>
              </div>
            </div>

            <div className="pt-3 flex flex-wrap gap-2">
              <button
                onClick={onOpenSymptomGuide}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-brand-600 hover:bg-brand-500 text-white text-xs font-bold shadow-sm"
              >
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>{t('Symtomguide', 'Symptom Triage')}</span>
              </button>

              <button
                onClick={onOpenReferral}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium border border-slate-700"
              >
                <span>{t('Remissportal', 'Referral Portal')}</span>
              </button>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} Husdjurshälsan i Högsbo AB. {t('Alla rättigheter förbehållna.', 'All rights reserved.')}
          </div>

          <div className="flex items-center gap-4 flex-wrap justify-center">
            <button
              onClick={() => setLanguage(language === 'sv' ? 'en' : 'sv')}
              className="text-brand-400 hover:text-brand-300 font-bold underline underline-offset-2"
            >
              {language === 'sv' ? 'Switch to English' : 'Byt till Svenska'}
            </button>

            <a
              href="https://www.instagram.com/husdjurshalsan/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white flex items-center gap-1"
            >
              <span>Instagram @husdjurshalsan</span>
              <ExternalLink className="w-3 h-3" />
            </a>

            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-slate-900 hover:bg-slate-800 text-slate-300"
              aria-label="Back to top"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span>{t('Toppen', 'Top')}</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
