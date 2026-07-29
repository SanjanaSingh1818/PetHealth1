import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { REVIEWS_DATA } from '../data/clinicData';
import { 
  Star, 
  Heart, 
  Quote, 
  CheckCircle2, 
  MapPin, 
  ShieldCheck 
} from 'lucide-react';

export const ReviewsSection: React.FC = () => {
  const { language, t } = useLanguage();

  return (
    <section className="py-16 lg:py-24 bg-white relative overflow-hidden">
      <div className="absolute top-1/2 right-0 w-80 h-80 bg-brand-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-100 text-brand-800 text-xs font-bold uppercase tracking-wider">
            <Heart className="w-3.5 h-3.5 fill-brand-600 text-brand-600" />
            <span>{t('Djurägarnas omdömen', 'Verified Patient Reviews')}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-serif text-slate-900 tracking-tight">
            {t('Vad djurägare säger om oss i', 'What Pet Owners Say About Us in')}{' '}
            <span className="text-brand-700">Högsbo</span>
          </h2>

          <div className="flex items-center justify-center gap-2 pt-1">
            <div className="flex items-center gap-1 text-amber-500">
              <Star className="w-6 h-6 fill-amber-500" />
              <Star className="w-6 h-6 fill-amber-500" />
              <Star className="w-6 h-6 fill-amber-500" />
              <Star className="w-6 h-6 fill-amber-500" />
              <Star className="w-6 h-6 fill-amber-500" />
            </div>
            <span className="font-bold text-slate-900 text-lg">4.8 / 5.0</span>
            <span className="text-slate-500 text-sm">
              {t('(Baserat på över 500+ omdömen)', '(Based on 500+ verified reviews)')}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {REVIEWS_DATA.map((review) => (
            <div
              key={review.id}
              className="bg-cream-50 rounded-3xl p-7 border border-cream-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-4 relative"
            >
              <Quote className="w-10 h-10 text-brand-200 absolute top-6 right-6 pointer-events-none" />

              <div className="space-y-3 relative z-10">
                <div className="flex items-center gap-1 text-amber-500">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-500" />
                  ))}
                </div>

                <p className="text-slate-700 text-base italic leading-relaxed font-normal">
                  “{review.comment[language]}”
                </p>
              </div>

              <div className="pt-4 border-t border-cream-200 flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">
                    {review.author}
                  </h4>
                  <p className="text-xs text-slate-500">
                    {review.pet[language]} • <span className="text-brand-700 font-medium">{review.service[language]}</span>
                  </p>
                </div>

                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-brand-800 bg-brand-100 px-2.5 py-1 rounded-full">
                  <CheckCircle2 className="w-3 h-3 text-brand-600" />
                  {t('Verifierat besök', 'Verified Visit')}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-xs font-bold text-slate-600">
          <span className="flex items-center gap-1.5">
            <MapPin className="w-4 h-4 text-brand-600" />
            {t('J A Wettergrens gata 6, Högsbo (Västra Frölunda)', 'J A Wettergrens gata 6, Högsbo (Gothenburg)')}
          </span>
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-brand-600" />
            {t('Officiell partner till Svenska Kennelklubben', 'Official Partner of Swedish Kennel Club')}
          </span>
        </div>
      </div>
    </section>
  );
};
