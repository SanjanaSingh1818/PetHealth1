import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Calendar, AlertCircle, Phone, ExternalLink } from 'lucide-react';

interface FloatingActionBarProps {
  onOpenBooking: () => void;
  onOpenSymptomGuide: () => void;
}

export const FloatingActionBar: React.FC<FloatingActionBarProps> = ({
  onOpenBooking,
  onOpenSymptomGuide
}) => {
  const { t } = useLanguage();

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col sm:flex-row items-end sm:items-center gap-2.5">
      <button
        onClick={onOpenSymptomGuide}
        className="flex items-center gap-2 bg-white hover:bg-cream-50 text-brand-800 border border-brand-200 px-4 py-3 rounded-full font-bold text-xs sm:text-sm shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
        title={t('Akut & Symtomguide', 'Emergency & Symptom Checker')}
      >
        <AlertCircle className="w-4 h-4 text-brand-600 animate-pulse" />
        <span>{t('Symtomguide / Triage', 'Symptom Triage')}</span>
      </button>

      <button
        onClick={onOpenBooking}
        className="flex items-center gap-2 bg-gradient-to-r from-brand-600 to-brand-700 hover:from-brand-700 hover:to-brand-800 text-white px-5 py-3 rounded-full font-bold text-xs sm:text-sm shadow-xl shadow-brand-600/40 transition-all transform hover:scale-105"
        title={t('Boka tid online dygnet runt', 'Book appointment online')}
      >
        <Calendar className="w-4 h-4" />
        <span>{t('Boka tid online', 'Book Appointment')}</span>
        <ExternalLink className="w-3.5 h-3.5 opacity-80" />
      </button>

      <a
        href="tel:031894090"
        className="sm:hidden flex items-center justify-center w-12 h-12 rounded-full bg-brand-700 text-white shadow-xl hover:bg-brand-800 transition-transform hover:scale-110"
        title="031-89 40 90"
      >
        <Phone className="w-5 h-5" />
      </a>
    </div>
  );
};
