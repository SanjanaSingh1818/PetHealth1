import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { 
  Calendar, 
  AlertCircle, 
  Phone, 
  Heart, 
  ShieldCheck, 
  Star, 
  MapPin, 
  CheckCircle2, 
  Sparkles,
  ExternalLink
} from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

interface HeroProps {
  onOpenBooking: () => void;
  onOpenSymptomGuide: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onOpenBooking,
  onOpenSymptomGuide
}) => {
  const { t } = useLanguage();

  const heroStats = [
    {
      value: '4.8 ★',
      label: t('Över 500 verifierade recensioner', '500+ Verified Patient Reviews')
    },
    {
      value: '3 unika',
      label: t('Väntrum: Hund, Katt & Exotiskt', 'Separate Waiting Rooms')
    },
    {
      value: '10%',
      label: t('Studentrabatt på vaccination (Mecenat)', 'Mecenat Student Discount')
    },
    {
      value: 'SKK',
      label: t('Officiella intyg & HD/ED-röntgen', 'Official SKK Certificates & X-Ray')
    }
  ];

  return (
    <section id="home" className="relative overflow-hidden bg-gradient-to-br from-brand-950 via-brand-900 to-brand-800 text-white pt-8 pb-16 lg:py-24">
      {/* Decorative gradient orbs */}
      <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 rounded-full bg-brand-500/30 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/3 w-80 h-80 rounded-full bg-brand-400/20 blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-0 w-64 h-64 rounded-full bg-cream-200/10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 text-xs sm:text-sm font-semibold text-white backdrop-blur-sm shadow-sm">
              <Sparkles className="w-4 h-4 text-cream-100" />
              <span>{t('Fristående djurklinik i Högsbo sedan många år', 'Independent Veterinary Clinic in Högsbo, Gothenburg')}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black font-serif tracking-tight leading-[1.1] text-white">
              {t('Trygg veterinärvård med', 'Expert Veterinary Care with')}{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cream-100 via-brand-100 to-brand-200">
                {t('hjärta & specialistkompetens', 'Heart & Specialist Expertise')}
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-brand-50/90 max-w-2xl font-normal leading-relaxed">
              {t(
                'Husdjurshälsan i Högsbo är en av Västsveriges mest specialiserade smådjurskliniker. Vi tar emot hund, katt och exotiska djur med separata stressfria väntrum, ledande kardiologi, SKK-ögonlysning och omtänksam personal.',
                'Husdjurshälsan in Högsbo is one of Western Sweden’s most specialized small animal clinics. We welcome dogs, cats, and exotic animals with separate stress-free waiting rooms, advanced cardiology, SKK eye care, and personal attention.'
              )}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-sm text-brand-50 font-medium">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-cream-100 flex-shrink-0" />
                <span>{t('Separat väntrum för hund, katt & exotiskt', 'Separate waiting rooms for Dog, Cat & Exotic')}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-cream-100 flex-shrink-0" />
                <span>{t('Remissklinik för hjärtutredning & ögon', 'Referral Center for Cardiology & Ophthalmology')}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-cream-100 flex-shrink-0" />
                <span>{t('10% Mecenat-studentrabatt på vaccination', '10% Mecenat student discount on vaccinations')}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-cream-100 flex-shrink-0" />
                <span>{t('Direktreglering med alla försäkringsbolag', 'Direct claim settlement with all pet insurances')}</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-4">
              <button
                onClick={onOpenBooking}
                className="inline-flex items-center gap-2.5 bg-white hover:bg-cream-50 text-brand-700 px-7 py-4 rounded-2xl font-bold text-base shadow-xl shadow-brand-950/40 transition-all transform hover:-translate-y-0.5"
              >
                <Calendar className="w-5 h-5" />
                <span>{t('Boka tid online dygnet runt', 'Book Appointment 24/7')}</span>
                <ExternalLink className="w-4 h-4 opacity-80" />
              </button>

              <button
                onClick={onOpenSymptomGuide}
                className="inline-flex items-center gap-2.5 bg-brand-500/30 hover:bg-brand-500/50 border border-white/30 text-white px-6 py-4 rounded-2xl font-bold text-base backdrop-blur-sm transition-all transform hover:-translate-y-0.5"
              >
                <AlertCircle className="w-5 h-5" />
                <span>{t('Symtomguide – Behöver du vård?', 'Symptom Triage Checker')}</span>
              </button>

              <a
                href="tel:031894090"
                className="inline-flex items-center gap-2.5 bg-white/10 hover:bg-white/20 border border-white/20 text-white px-5 py-4 rounded-2xl font-semibold text-sm backdrop-blur-sm transition-colors"
              >
                <Phone className="w-4 h-4 text-cream-100" />
                <span>031-89 40 90</span>
              </a>
            </div>

            <div className="flex items-center gap-2 text-xs text-brand-100 font-medium pt-2">
              <MapPin className="w-4 h-4 text-cream-100" />
              <span>{CLINIC_INFO.address}</span>
              <span className="text-brand-400">|</span>
              <span>{t('Gratis parkering utanför kliniken', 'Free parking outside clinic')}</span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative">
              <div className="absolute -inset-2 bg-gradient-to-r from-brand-400 to-cream-200 rounded-3xl opacity-40 blur-lg"></div>

              <div className="relative bg-brand-950/80 rounded-3xl overflow-hidden border border-brand-500/30 shadow-2xl">
                <img
                  src="https://images.pexels.com/photos/7468978/pexels-photo-7468978.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
                  alt="Veterinarian examining dog at Husdjurshälsan clinic"
                  className="w-full h-72 sm:h-80 object-cover object-center"
                />

                <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md border border-white/60 px-3.5 py-1.5 rounded-full flex items-center gap-2 shadow-lg">
                  <Heart className="w-4 h-4 fill-brand-600 text-brand-600" />
                  <span className="text-xs font-bold text-brand-800">
                    {t('Specialistmottagning för Västsverige', 'Regional Referral & Specialist Center')}
                  </span>
                </div>

                <div className="p-6 space-y-4 bg-gradient-to-b from-brand-950/90 to-brand-950">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-amber-400">
                      <Star className="w-5 h-5 fill-amber-400" />
                      <Star className="w-5 h-5 fill-amber-400" />
                      <Star className="w-5 h-5 fill-amber-400" />
                      <Star className="w-5 h-5 fill-amber-400" />
                      <Star className="w-5 h-5 fill-amber-400" />
                      <span className="text-white font-bold text-sm ml-1.5">4.8 / 5.0</span>
                    </div>
                    <span className="text-xs text-brand-200 font-semibold">
                      {t('518+ verifierade omdömen', '518+ verified reviews')}
                    </span>
                  </div>

                  <p className="text-sm text-brand-50/90 italic">
                    {t(
                      '“Vi åker alltid hit med både hunden och kaninen. Så lugnande att de har separata väntrum och experter på exotiska djur och hjärta!”',
                      '“We always bring both our dog and rabbit here. So calming that they have separate waiting rooms and true experts in cardiology and exotic pets!”'
                    )}
                  </p>

                  <div className="pt-2 border-t border-brand-800 flex items-center justify-between text-xs text-brand-200">
                    <span className="flex items-center gap-1.5">
                      <ShieldCheck className="w-4 h-4 text-cream-100" />
                      {t('Svenska Kennelklubben Partner', 'Swedish Kennel Club Partner')}
                    </span>
                    <span className="text-cream-100 font-bold">
                      {t('Mecenat 10% rabatt', 'Mecenat 10% discount')}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mt-14 pt-8 border-t border-brand-500/40">
          {heroStats.map((stat, i) => (
            <div
              key={i}
              className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-4 sm:p-5 text-center hover:bg-white/15 transition-colors"
            >
              <div className="text-2xl sm:text-3xl font-black text-white font-serif">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm font-medium text-brand-50 mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
