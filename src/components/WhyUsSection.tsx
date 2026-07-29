import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { WHY_US_FEATURES } from '../data/clinicData';
import { 
  Shield, 
  Award, 
  HeartHandshake, 
  Microscope, 
  CheckCircle2, 
  Tag, 
  Dog, 
  Cat, 
  Bird,
  Calendar,
  ExternalLink
} from 'lucide-react';

interface WhyUsSectionProps {
  onOpenBooking: () => void;
}

export const WhyUsSection: React.FC<WhyUsSectionProps> = ({ onOpenBooking }) => {
  const { language, t } = useLanguage();

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Shield':
        return <Shield className="w-6 h-6 text-brand-600" />;
      case 'Award':
        return <Award className="w-6 h-6 text-brand-600" />;
      case 'HeartHandshake':
        return <HeartHandshake className="w-6 h-6 text-brand-600" />;
      case 'Microscope':
      default:
        return <Microscope className="w-6 h-6 text-brand-600" />;
    }
  };

  return (
    <section className="py-16 lg:py-24 bg-gradient-to-b from-cream-50 to-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-100 text-brand-800 text-xs font-bold uppercase tracking-wider">
            <span>{t('Därför väljer djurägare oss i Högsbo', 'Why Pet Owners Choose Us in Högsbo')}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-serif text-slate-900 tracking-tight">
            {t('Omtanke, lugn miljö &', 'Compassion, Calm Environment &')}{' '}
            <span className="text-brand-700">{t('tydliga priser', 'Transparent Pricing')}</span>
          </h2>

          <p className="text-base sm:text-lg text-slate-600">
            {t(
              'Vi är en fristående veterinärklinik i Västra Frölunda/Högsbo som sätter djurets trygghet i främsta rummet. Separata undersökningsrum gör hela skillnaden för djur som lätt blir stressade.',
              'We are an independent veterinary clinic in Högsbo/Gothenburg putting your pet’s peace of mind first. Separate examination rooms make a world of difference.'
            )}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {WHY_US_FEATURES.map((feature) => (
            <div
              key={feature.id}
              className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-sm hover:shadow-lg hover:border-brand-300 transition-all flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-brand-50 border border-brand-200 flex items-center justify-center">
                  {getIcon(feature.icon)}
                </div>
                <h3 className="text-lg font-bold font-serif text-slate-900">
                  {feature.title[language]}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {feature.desc[language]}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-100 flex items-center gap-1.5 text-xs font-bold text-brand-700">
                <CheckCircle2 className="w-4 h-4 text-brand-600" />
                <span>{t('Tryggt & certifierat', 'Verified & certified')}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-brand-800 via-brand-700 to-brand-600 rounded-3xl p-8 sm:p-12 text-white shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-cream-100 text-xs font-bold uppercase tracking-wider">
              <span>{t('Stressfritt för alla djurarter', 'Stress-Free for All Species')}</span>
            </div>

            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black font-serif">
              {t(
                '3 separata väntrum: Hund, Katt & Exotiska djur',
                '3 Separate Waiting Rooms: Dog, Cat & Exotics'
              )}
            </h3>

            <p className="text-base text-brand-50 leading-relaxed">
              {t(
                'Visste du att doften av en hund i väntrummet kan stressa en katt eller kanin så mycket att blodtryck och hjärtfrekvens stiger och försvårar en medicinsk undersökning? På Husdjurshälsan i Högsbo har vi löst detta med separata vänt- och undersökningsrum.',
                'Did you know that the scent of a dog in the waiting room can stress a cat or rabbit so much that blood pressure and heart rate spike, complicating medical evaluations? At Husdjurshälsan we solved this with separate waiting and examination rooms.'
              )}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              <div className="bg-white/10 backdrop-blur-sm p-4 rounded-2xl border border-white/20">
                <div className="flex items-center gap-2 font-bold text-sm mb-1 text-cream-100">
                  <Dog className="w-4 h-4" />
                  <span>{t('Hundrummet', 'Dog Lounge')}</span>
                </div>
                <p className="text-xs text-brand-50">
                  {t('Gott om plats, lugn belysning & halkfria golv.', 'Spacious, calm lighting & non-slip flooring.')}
                </p>
              </div>

              <div className="bg-white/10 backdrop-blur-sm p-4 rounded-2xl border border-white/20">
                <div className="flex items-center gap-2 font-bold text-sm mb-1 text-cream-100">
                  <Cat className="w-4 h-4" />
                  <span>{t('Kattrummet', 'Cat Sanctuary')}</span>
                </div>
                <p className="text-xs text-brand-50">
                  {t('Lugnande feromoner & upphöjda burhyllor.', 'Calming pheromones & elevated crate shelves.')}
                </p>
              </div>

              <div className="bg-white/10 backdrop-blur-sm p-4 rounded-2xl border border-white/20">
                <div className="flex items-center gap-2 font-bold text-sm mb-1 text-cream-100">
                  <Bird className="w-4 h-4" />
                  <span>{t('Exotiskt rum', 'Exotics & Rabbits')}</span>
                </div>
                <p className="text-xs text-brand-50">
                  {t('Särskild värme & helt avskilt från rovdjur.', 'Specialized warmth & completely secluded.')}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col items-center justify-center space-y-4">
            <div className="bg-white text-slate-900 p-6 rounded-3xl shadow-lg w-full max-w-sm text-center space-y-3 transform hover:scale-105 transition-transform">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-100 text-brand-800 text-xs font-bold">
                <Tag className="w-3.5 h-3.5" />
                <span>{t('Mecenat Studentrabatt', 'Mecenat Student Discount')}</span>
              </div>

              <h4 className="text-2xl font-black font-serif text-brand-700">
                {t('10% Studentrabatt', '10% Student Discount')}
              </h4>

              <p className="text-xs text-slate-700 leading-relaxed font-medium">
                {t(
                  'Är du student på t.ex. Chalmers eller Göteborgs Universitet? Visa ditt giltiga Mecenatkort i receptionen för att få 10% rabatt på alla vaccinationer för hund, katt och kanin!',
                  'Are you a university student? Present your valid Mecenat card at reception to receive a 10% discount on all vaccinations for dogs, cats, and rabbits!'
                )}
              </p>

              <button
                onClick={onOpenBooking}
                className="w-full flex items-center justify-center gap-2 bg-brand-600 hover:bg-brand-700 text-white font-bold py-3 px-4 rounded-xl text-sm shadow-md transition-colors"
              >
                <Calendar className="w-4 h-4" />
                <span>{t('Boka med studentrabatt', 'Book with Student Discount')}</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-80" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
