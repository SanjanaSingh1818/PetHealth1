import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { SYMPTOM_RULES } from '../data/clinicData';
import { 
  X, 
  AlertTriangle, 
  Phone, 
  Calendar, 
  CheckCircle, 
  Dog, 
  Cat, 
  Bird, 
  HelpCircle,
  ArrowRight,
  ExternalLink
} from 'lucide-react';
import { SymptomRule } from '../types/clinic';

interface SymptomCheckerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectServiceToBook: (serviceId: string) => void;
}

export const SymptomCheckerModal: React.FC<SymptomCheckerModalProps> = ({
  isOpen,
  onClose,
  onSelectServiceToBook
}) => {
  const { language, t } = useLanguage();
  const [selectedSpecies, setSelectedSpecies] = useState<'all' | 'dog' | 'cat' | 'exotic'>('all');
  const [selectedRule, setSelectedRule] = useState<SymptomRule | null>(null);

  if (!isOpen) return null;

  const filteredRules = selectedSpecies === 'all'
    ? SYMPTOM_RULES
    : SYMPTOM_RULES.filter((r) => r.animal === selectedSpecies);

  const handleUrgencyBadge = (urgency: SymptomRule['urgency']) => {
    switch (urgency) {
      case 'emergency':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-red-100 text-red-800 border border-red-200">
            <AlertTriangle className="w-3.5 h-3.5 text-red-600" />
            {t('AKUT - Omedelbar vård', 'EMERGENCY - Immediate Care')}
          </span>
        );
      case 'urgent':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800 border border-amber-200">
            <HelpCircle className="w-3.5 h-3.5 text-amber-600" />
            {t('BRÅDSKANDE - Boka tid snart', 'URGENT - Book Same/Next Day')}
          </span>
        );
      case 'routine':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-brand-100 text-brand-800 border border-brand-200">
            <CheckCircle className="w-3.5 h-3.5 text-brand-600" />
            {t('RUTINKONTROLL', 'ROUTINE CHECK')}
          </span>
        );
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-3xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-hidden flex flex-col border border-brand-100">
        <div className="bg-gradient-to-r from-brand-800 to-brand-700 text-white p-6 flex items-center justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/20 text-white text-xs font-bold uppercase mb-1">
              {t('Interaktiv Triageguide', 'Interactive Triage Guide')}
            </div>
            <h2 className="text-2xl font-black font-serif">
              {t('Behöver ditt djur vård? Symtomguide', 'Does Your Pet Need Care? Symptom Guide')}
            </h2>
            <p className="text-xs sm:text-sm text-brand-50/90 mt-1">
              {t(
                'Välj djurslag och symtom nedan för veterinärmedicinsk bedömning och råd om akut/tidsbokning.',
                'Select pet species and symptom below for veterinary triage and appointment guidance.'
              )}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-brand-900/50 hover:bg-brand-900 text-white transition-colors"
            aria-label="Close modal"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="px-6 py-4 bg-cream-50 border-b border-slate-200 flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold text-slate-500 uppercase mr-2">
            {t('Djurslag:', 'Pet Species:')}
          </span>
          {(['all', 'dog', 'cat', 'exotic'] as const).map((species) => {
            const IconMap = { all: null, dog: Dog, cat: Cat, exotic: Bird };
            const Icon = IconMap[species];
            const labels = {
              all: t('Alla djur', 'All Pets'),
              dog: t('Hund', 'Dog'),
              cat: t('Katt', 'Cat'),
              exotic: t('Kanin & Exotiskt', 'Rabbit & Exotic')
            };
            return (
              <button
                key={species}
                onClick={() => {
                  setSelectedSpecies(species);
                  setSelectedRule(null);
                }}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                  selectedSpecies === species
                    ? 'bg-brand-600 text-white shadow-sm'
                    : 'bg-white text-slate-600 hover:bg-brand-50 border border-slate-200'
                }`}
              >
                {Icon && <Icon className="w-4 h-4" />}
                <span>{labels[species]}</span>
              </button>
            );
          })}
        </div>

        <div className="flex-1 overflow-y-auto p-6 grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-6 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
              {t('Vanliga symtom att kontrollera', 'Common Symptoms to Check')}
            </h3>

            {filteredRules.map((rule) => (
              <button
                key={rule.id}
                onClick={() => setSelectedRule(rule)}
                className={`w-full text-left p-4 rounded-2xl border transition-all ${
                  selectedRule?.id === rule.id
                    ? 'bg-brand-50 border-brand-500 shadow-sm ring-2 ring-brand-500/20'
                    : 'bg-white hover:bg-cream-50 border-slate-200'
                }`}
              >
                <div className="flex items-start justify-between gap-2 mb-2">
                  <span className="font-bold text-slate-800 text-sm">
                    {rule.symptom[language]}
                  </span>
                </div>
                <div>{handleUrgencyBadge(rule.urgency)}</div>
              </button>
            ))}
          </div>

          <div className="md:col-span-6">
            {selectedRule ? (
              <div className="bg-cream-50 border border-cream-200 rounded-2xl p-5 space-y-4 h-full flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    {handleUrgencyBadge(selectedRule.urgency)}
                    <span className="text-xs font-semibold text-slate-400 uppercase">
                      {selectedRule.animal === 'dog' && t('Hund', 'Dog')}
                      {selectedRule.animal === 'cat' && t('Katt', 'Cat')}
                      {selectedRule.animal === 'exotic' && t('Kanin & Exotiskt', 'Rabbit & Exotic')}
                    </span>
                  </div>

                  <h4 className="text-lg font-bold text-slate-900 font-serif">
                    {selectedRule.title[language]}
                  </h4>

                  <p className="text-sm text-slate-600 leading-relaxed bg-white p-4 rounded-xl border border-slate-200/80">
                    {selectedRule.advice[language]}
                  </p>
                </div>

                <div className="pt-4 border-t border-cream-200 space-y-3">
                  {selectedRule.urgency === 'emergency' ? (
                    <a
                      href="tel:031894090"
                      className="w-full flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold py-3.5 px-4 rounded-xl shadow-md transition-colors"
                    >
                      <Phone className="w-5 h-5 animate-bounce" />
                      <span>{t('Ring akut: 031-89 40 90', 'Call Emergency: 031-89 40 90')}</span>
                    </a>
                  ) : (
                    <button
                      onClick={() => {
                        onClose();
                        onSelectServiceToBook(selectedRule.urgency === 'routine' ? 'preventive' : 'diagnostics');
                      }}
                      className="w-full flex items-center justify-center gap-2 bg-brand-600 hover:bg-brand-700 text-white font-bold py-3.5 px-4 rounded-xl shadow-md transition-colors"
                    >
                      <Calendar className="w-5 h-5" />
                      <span>{t('Boka undersökning online', 'Book Online Examination')}</span>
                      <ExternalLink className="w-4 h-4 opacity-80" />
                      <ArrowRight className="w-4 h-4 ml-1" />
                    </button>
                  )}

                  <p className="text-[11px] text-center text-slate-500">
                    {t(
                      'Osäker? Ring vår reception på 031-89 40 90 så hjälper en djursjukskötare dig med bedömningen.',
                      'Unsure? Call our reception at +46 31 89 40 90 and a veterinary nurse will assist you.'
                    )}
                  </p>
                </div>
              </div>
            ) : (
              <div className="bg-cream-50/80 border border-dashed border-brand-300 rounded-2xl p-8 text-center h-full flex flex-col items-center justify-center text-slate-500 space-y-3">
                <HelpCircle className="w-10 h-10 text-brand-500/60" />
                <h4 className="font-bold text-slate-700">
                  {t('Välj ett symtom i listan', 'Select a symptom from the list')}
                </h4>
                <p className="text-xs max-w-xs">
                  {t(
                    'Klicka på symtomet till vänster för att se omedelbar veterinärmedicinsk triage och bokningsråd.',
                    'Click a symptom on the left to view immediate veterinary triage advice and booking guidance.'
                  )}
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="bg-cream-100 px-6 py-4 border-t border-cream-200 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600">
          <div className="flex items-center gap-2">
            <Phone className="w-4 h-4 text-brand-600" />
            <span>
              {t('Reception & Rådgivning:', 'Reception & Advice:')}{' '}
              <strong className="text-slate-800">031-89 40 90</strong> (Mån-Fre 08:00–18:00)
            </span>
          </div>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-white hover:bg-slate-100 text-slate-700 font-semibold rounded-lg border border-slate-300 transition-colors"
          >
            {t('Stäng fönster', 'Close')}
          </button>
        </div>
      </div>
    </div>
  );
};
