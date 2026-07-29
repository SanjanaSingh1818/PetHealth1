import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { TEAM_MEMBERS } from '../data/clinicData';
import { 
  Award, 
  Stethoscope, 
  Calendar, 
  Users,
  ExternalLink
} from 'lucide-react';

interface TeamSectionProps {
  onOpenBookingWithVet: (vetId: string) => void;
}

export const TeamSection: React.FC<TeamSectionProps> = ({ onOpenBookingWithVet }) => {
  const { language, t } = useLanguage();

  return (
    <section id="team" className="py-16 lg:py-24 bg-cream-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-100 text-brand-800 text-xs font-bold uppercase tracking-wider">
            <Users className="w-3.5 h-3.5" />
            <span>{t('Våra Veterinärer & Specialistteam', 'Our Veterinary Team')}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-serif text-slate-900 tracking-tight">
            {t('Ett team som brinner för', 'A Dedicated Team for')}{' '}
            <span className="text-brand-700">{t('ditt djurs hälsa', 'Your Pet’s Health')}</span>
          </h2>

          <p className="text-base sm:text-lg text-slate-600">
            {t(
              'Hos oss möter du ett erfaret team av legitimerade veterinärer och djursjukskötare med djup specialistkompetens inom kardiologi, ögonlysning, tandkirurgi och exotiska djur.',
              'Meet our experienced team of licensed veterinarians and veterinary nurses with deep expertise in cardiology, ophthalmology, dental surgery, and exotic animal medicine.'
            )}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TEAM_MEMBERS.map((member) => (
            <div
              key={member.id}
              className="bg-white rounded-3xl border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-brand-300 transition-all overflow-hidden flex flex-col justify-between group"
            >
              <div>
                <div className="relative overflow-hidden h-64 bg-cream-100">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-950/70 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-4 right-4 text-white">
                    <span className="inline-block px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-brand-600 text-white mb-1 shadow-sm">
                      {member.credentials[0]}
                    </span>
                    <h3 className="text-lg font-bold font-serif">{member.name}</h3>
                  </div>
                </div>

                <div className="p-5 space-y-3">
                  <div className="text-xs font-bold text-brand-700">
                    {member.role[language]}
                  </div>

                  <div className="text-xs font-semibold text-slate-500 bg-cream-50 p-2.5 rounded-xl border border-cream-200">
                    <span className="text-slate-800 font-bold block mb-0.5">
                      {t('Specialitet:', 'Specialty:')}
                    </span>
                    {member.specialty[language]}
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    {member.bio[language]}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {member.credentials.slice(1).map((cred, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center gap-1 text-[10px] font-bold bg-brand-50 text-brand-800 px-2 py-0.5 rounded-md border border-brand-200"
                      >
                        <Award className="w-2.5 h-2.5 text-brand-600" />
                        <span>{cred}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-5 pt-0">
                <button
                  onClick={() => onOpenBookingWithVet(member.id)}
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-cream-100 hover:bg-brand-600 hover:text-white text-slate-700 font-bold text-xs transition-colors"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{t('Boka tid hos', 'Book with')} {member.name.split(' ')[0]}</span>
                  <ExternalLink className="w-3 h-3 opacity-70" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-white rounded-2xl p-6 border border-slate-200 text-center max-w-2xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-4">
          <div className="w-12 h-12 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center flex-shrink-0">
            <Stethoscope className="w-6 h-6" />
          </div>
          <div className="text-left">
            <h4 className="font-bold text-slate-900 text-sm">
              {t('Remissklinik i hela Västra Götaland', 'Referral Center for Western Sweden')}
            </h4>
            <p className="text-xs text-slate-600 mt-0.5">
              {t(
                'Din hemmaveterinär kan skicka remiss till oss eller så kan du boka tid direkt online.',
                'Your primary vet can send us a referral, or you can book an appointment directly online.'
              )}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
