import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { 
  Phone, 
  Clock, 
  MapPin, 
  AlertCircle, 
  Calendar, 
  Globe, 
  Menu, 
  X,
  Stethoscope,
  ExternalLink
} from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import { Logo } from './Logo';

interface HeaderProps {
  onOpenBooking: () => void;
  onOpenSymptomGuide: () => void;
  onOpenReferral: () => void;
  activeSection: string;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenBooking,
  onOpenSymptomGuide,
  onOpenReferral,
  activeSection
}) => {
  const { language, setLanguage, t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { id: 'home', label: t('Hem', 'Home'), href: '#home' },
    { id: 'services', label: t('Tjänster & Priser', 'Services & Prices'), href: '#services' },
    { id: 'specialties', label: t('Specialistvård', 'Specialist Care'), href: '#specialties' },
    { id: 'team', label: t('Vårt Team', 'Our Team'), href: '#team' },
    { id: 'contact', label: t('Kontakt & Hitta hit', 'Contact & Location'), href: '#contact' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-brand-100 shadow-sm">
      {/* Top information banner */}
      <div className="bg-gradient-to-r from-brand-800 via-brand-700 to-brand-600 text-white text-xs sm:text-sm py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-4 flex-wrap">
            <a 
              href="tel:031894090" 
              className="flex items-center gap-1.5 font-semibold text-brand-50 hover:text-white transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-white" />
              <span>{t('Telefon:', 'Phone:')} {CLINIC_INFO.phone}</span>
            </a>
            <div className="hidden md:flex items-center gap-1.5 text-brand-50/90">
              <Clock className="w-3.5 h-3.5 text-brand-200" />
              <span>{t('Mån–Fre 08:00–18:00', 'Mon–Fri 08:00–18:00')}</span>
            </div>
            <div className="hidden lg:flex items-center gap-1.5 text-brand-50/90">
              <MapPin className="w-3.5 h-3.5 text-brand-200" />
              <span>{CLINIC_INFO.address}</span>
            </div>
          </div>

          <div className="flex items-center gap-3 ml-auto">
            <button
              onClick={onOpenSymptomGuide}
              className="flex items-center gap-1.5 bg-white/95 hover:bg-white text-brand-800 px-2.5 py-0.5 rounded-full font-bold text-xs shadow-sm transition-all transform hover:scale-105"
            >
              <AlertCircle className="w-3.5 h-3.5" />
              <span>{t('Symtomguide', 'Symptom Guide')}</span>
            </button>
            
            <button
              onClick={onOpenReferral}
              className="hidden sm:inline-flex items-center gap-1 text-brand-50 hover:text-white text-xs underline underline-offset-2"
            >
              <Stethoscope className="w-3.5 h-3.5" />
              <span>{t('För veterinärer (Remiss)', 'For Referring Vets')}</span>
            </button>

            <div className="flex items-center gap-1 bg-brand-900/60 rounded-full px-2 py-0.5 text-xs font-medium border border-brand-500/50">
              <Globe className="w-3.5 h-3.5 text-brand-200" />
              <button
                onClick={() => setLanguage('sv')}
                className={`px-1 rounded ${language === 'sv' ? 'bg-white text-brand-800 font-bold' : 'text-brand-100 hover:text-white'}`}
              >
                SV
              </button>
              <span className="text-brand-400">|</span>
              <button
                onClick={() => setLanguage('en')}
                className={`px-1 rounded ${language === 'en' ? 'bg-white text-brand-800 font-bold' : 'text-brand-100 hover:text-white'}`}
              >
                EN
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main navigation bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <a href="#home" className="flex items-center group">
            <Logo variant="dark" showTagline={true} />
          </a>

          <nav className="hidden xl:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                className={`text-sm font-semibold transition-colors py-1 ${
                  activeSection === link.id
                    ? 'text-brand-700 border-b-2 border-brand-600'
                    : 'text-slate-600 hover:text-brand-600'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <a
              href="tel:031894090"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-semibold text-slate-700 hover:text-brand-700 border border-slate-200 hover:border-brand-300 transition-colors"
            >
              <Phone className="w-4 h-4 text-brand-600" />
              <span>031-89 40 90</span>
            </a>

            <button
              onClick={onOpenBooking}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-brand-600 to-brand-700 hover:from-brand-700 hover:to-brand-800 text-white px-5 py-2.5 rounded-xl font-bold text-sm shadow-md shadow-brand-600/25 transition-all transform hover:-translate-y-0.5"
            >
              <Calendar className="w-4 h-4" />
              <span>{t('Boka tid online', 'Book Appointment')}</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-80" />
            </button>
          </div>

          <div className="flex xl:hidden items-center gap-2">
            <button
              onClick={onOpenBooking}
              className="md:hidden bg-brand-600 text-white px-3 py-1.5 rounded-lg font-bold text-xs shadow-sm inline-flex items-center gap-1"
            >
              <Calendar className="w-3 h-3" />
              {t('Boka', 'Book')}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-600 hover:text-brand-600 hover:bg-slate-100"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="xl:hidden bg-white border-t border-slate-100 shadow-xl px-4 pt-3 pb-6 space-y-3">
          <nav className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg text-base font-semibold text-slate-700 hover:bg-brand-50 hover:text-brand-700"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="pt-3 border-t border-slate-100 grid grid-cols-1 gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenSymptomGuide();
              }}
              className="w-full flex items-center justify-center gap-2 bg-cream-100 text-brand-800 py-2.5 rounded-lg font-bold text-sm border border-brand-200"
            >
              <AlertCircle className="w-4 h-4" />
              <span>{t('Symtomguide', 'Symptom Checker')}</span>
            </button>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBooking();
              }}
              className="w-full flex items-center justify-center gap-2 bg-brand-600 text-white py-2.5 rounded-lg font-bold text-sm shadow-md"
            >
              <Calendar className="w-4 h-4" />
              <span>{t('Boka tid online nu', 'Book Online Appointment Now')}</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-80" />
            </button>

            <a
              href="tel:031894090"
              className="w-full flex items-center justify-center gap-2 border border-slate-200 py-2.5 rounded-lg font-bold text-sm text-slate-700"
            >
              <Phone className="w-4 h-4 text-brand-600" />
              <span>Ring 031-89 40 90</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
