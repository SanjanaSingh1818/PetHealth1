import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { 
  X, 
  Stethoscope, 
  CheckCircle2, 
  Send, 
  FileText, 
  HeartPulse,
  Eye,
  Smile,
  Bird
} from 'lucide-react';

interface ReferralModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ReferralModal: React.FC<ReferralModalProps> = ({ isOpen, onClose }) => {
  const { t } = useLanguage();
  const [submitted, setSubmitted] = useState(false);
  const [refType, setRefType] = useState('cardio');
  const [clinicName, setClinicName] = useState('');
  const [vetName, setVetName] = useState('');
  const [email, setEmail] = useState('');
  const [patientInfo, setPatientInfo] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    onClose();
  };

  const specialties = [
    { id: 'cardio', icon: HeartPulse, label: t('Kardiologi (EKG/UL)', 'Cardiology') },
    { id: 'eye', icon: Eye, label: t('Oftalmologi (SKK)', 'Ophthalmology') },
    { id: 'dental', icon: Smile, label: t('Tandkirurgi / FORL', 'Dental Surgery') },
    { id: 'exotic', icon: Bird, label: t('Exotic & Kanin', 'Exotic Pets') }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/75 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col border border-brand-100">
        <div className="bg-gradient-to-r from-brand-800 to-brand-700 text-white p-6 flex items-center justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/20 text-white text-xs font-bold uppercase mb-1">
              <Stethoscope className="w-3.5 h-3.5" />
              <span>{t('Remissmottagning i Högsbo', 'Regional Referral Center')}</span>
            </div>
            <h2 className="text-2xl font-black font-serif">
              {t('Skicka Remiss – Husdjurshälsan', 'Submit Referral – Husdjurshälsan')}
            </h2>
            <p className="text-xs text-brand-50 mt-1">
              {t(
                'För remitterande veterinärer i Västsverige inom kardiologi, oftalmologi, tandkirurgi och exotics.',
                'For referring veterinarians across Western Sweden for cardiology, ophthalmology, dental, and exotics.'
              )}
            </p>
          </div>
          <button
            onClick={resetAndClose}
            className="p-2 rounded-full bg-brand-900/40 hover:bg-brand-900 text-white transition-colors"
            aria-label="Close"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {submitted ? (
            <div className="text-center py-10 space-y-4 animate-fadeIn">
              <div className="w-16 h-16 bg-brand-100 text-brand-600 rounded-full flex items-center justify-center mx-auto shadow-sm">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-black text-slate-900 font-serif">
                {t('Remiss inskickad och mottagen!', 'Referral Successfully Received!')}
              </h3>
              <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                {t(
                  'Tack för ert förtroende. Vår remissansvarige kontaktar djurägaren inom 24 timmar för att boka in utredningen och vi återkommer därefter med komplett utlåtande och labsvar till er.',
                  'Thank you for your referral. Our coordinator will contact the pet owner within 24 hours to schedule the examination, and we will share our report and laboratory findings with you.'
                )}
              </p>
              <button
                onClick={resetAndClose}
                className="mt-4 px-6 py-2.5 bg-brand-600 hover:bg-brand-700 text-white font-bold rounded-xl text-sm shadow-md"
              >
                {t('Stäng fönster', 'Close')}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-2">
                  {t('Välj remisskategori', 'Select Referral Specialty')}
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {specialties.map((spec) => {
                    const Icon = spec.icon;
                    return (
                      <button
                        key={spec.id}
                        type="button"
                        onClick={() => setRefType(spec.id)}
                        className={`p-3 rounded-xl border text-left transition-all flex flex-col items-center justify-center text-center ${
                          refType === spec.id
                            ? 'border-brand-600 bg-brand-50 text-brand-900 font-bold shadow-sm'
                            : 'border-slate-200 hover:border-brand-300 text-slate-700'
                        }`}
                      >
                        <Icon className="w-5 h-5 text-brand-600 mb-1" />
                        <span className="text-xs">{spec.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                    {t('Remitterande klinik', 'Referring Clinic')} *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder={t('t.ex. Djurkliniken i Lerum', 'e.g. Lerum Veterinary Clinic')}
                    value={clinicName}
                    onChange={(e) => setClinicName(e.target.value)}
                    className="w-full p-3 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-brand-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                    {t('Ansvarig veterinär', 'Referring Veterinarian')} *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder={t('Namn & legitimation', 'Name & license')}
                    value={vetName}
                    onChange={(e) => setVetName(e.target.value)}
                    className="w-full p-3 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-brand-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                  {t('Klinikens e-post (för återrapport)', 'Clinic Email (for clinical report)')} *
                </label>
                <input
                  type="email"
                  required
                  placeholder="remiss@klinik.se"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full p-3 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-brand-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                  {t('Patient- och ägarinformation / anamnes', 'Patient & Owner Information / Anamnesis')} *
                </label>
                <textarea
                  required
                  rows={3}
                  placeholder={t(
                    'Ange djurets namn, art, ägarens telefon samt kort bakgrund till blåsljud/ögonsymtom/problem.',
                    'Specify patient name, species, owner phone number, and clinical findings.'
                  )}
                  value={patientInfo}
                  onChange={(e) => setPatientInfo(e.target.value)}
                  className="w-full p-3 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-brand-500 focus:outline-none"
                />
              </div>

              <div className="p-3 bg-brand-50 rounded-xl border border-brand-200 flex items-start gap-2.5 text-xs text-brand-900">
                <FileText className="w-4 h-4 text-brand-600 flex-shrink-0 mt-0.5" />
                <span>
                  {t(
                    'Efter mottagen remiss loggas patienten i vårt system och vi bifogar intyg/svar till er direkt efter utförd utredning.',
                    'Upon receiving the referral, the patient is logged in our system and we will forward certificates/results promptly after examination.'
                  )}
                </span>
              </div>

              <div className="pt-2 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="px-5 py-2.5 rounded-xl font-bold text-sm bg-slate-100 hover:bg-slate-200 text-slate-700"
                >
                  {t('Avbryt', 'Cancel')}
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold text-sm bg-brand-600 hover:bg-brand-700 text-white shadow-md transition-all"
                >
                  <Send className="w-4 h-4" />
                  <span>{t('Skicka Remiss', 'Send Referral')}</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
