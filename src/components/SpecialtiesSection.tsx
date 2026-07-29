import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { 
  HeartPulse, 
  Eye, 
  Bird, 
  Award, 
  CheckCircle, 
  Calendar, 
  Stethoscope,
  ExternalLink
} from 'lucide-react';

interface SpecialtiesSectionProps {
  onSelectServiceToBook: (serviceId: string) => void;
  onOpenReferral: () => void;
}

export const SpecialtiesSection: React.FC<SpecialtiesSectionProps> = ({
  onSelectServiceToBook,
  onOpenReferral
}) => {
  const { t } = useLanguage();

  const specialties = [
    {
      id: 'cardiology',
      icon: HeartPulse,
      badge: t('Remissmottagning för Västsverige', 'Regional Referral Center'),
      title: t('Hjärtutredning & Kardiologi', 'Cardiology & Heart Ultrasound'),
      lead: t('Christopher Cornelissen (Europeisk Master)', 'Christopher Cornelissen (European Master)'),
      description: t(
        'Vi tar emot patienter från hela Västsverige för hjärtultraljud med färgdoppler, EKG och 24-timmars Holter-övervakning. Vi utfärdar officiella SKK hjärtintyg för hund och utför hjärtutredningar även på katt, kanin och marsvin.',
        'We receive referral patients across Western Sweden for Color Doppler echocardiography, ECG, and 24-hour Holter monitoring. We issue official SKK heart certificates and perform cardiac checkups for dogs, cats, rabbits, and guinea pigs.'
      ),
      priceText: t('Hjärtultraljud från 4 370 kr', 'Echocardiogram from 4,370 SEK'),
      bullets: [
        t('Hjärtultraljud (doppler) med direkt analys', 'Color Doppler heart ultrasound with immediate diagnosis'),
        t('24-timmars Holter-EKG för rytmrubbningar', '24h Holter ECG for arrhythmia evaluation'),
        t('Officiella SKK hjärtintyg inför avel', 'Official SKK heart breeding certificates'),
        t('Remiss tas emot från andra kliniker i regionen', 'Referrals accepted from other veterinary clinics')
      ],
      image: 'https://images.pexels.com/photos/6235650/pexels-photo-6235650.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=800'
    },
    {
      id: 'exotic',
      icon: Bird,
      badge: t('Separat väntrum & expertis', 'Separate Waiting Room & Expertise'),
      title: t('Exotiska Djur, Kanin & Fågel', 'Exotic Animals, Rabbits & Avian Care'),
      lead: t('Leg. Veterinär Henrik Bergström', 'DVM Henrik Bergström'),
      description: t(
        'Kaniner, fåglar, gnagare och reptiler kräver helt andra medicinska protokoll än hundar och katter. Husdjurshälsan i Högsbo erbjuder ett separat väntrum och undersökningsrum så att ert flyktdjur känner sig helt lugnt under besöket.',
        'Rabbits, birds, small rodents, and reptiles require completely different medical protocols than dogs and cats. Husdjurshälsan in Högsbo offers a separate waiting room and examination suite so your prey animal remains calm.'
      ),
      priceText: t('Konsultation från 890 kr', 'Consultation from 890 SEK'),
      bullets: [
        t('Separat väntrum — Inga stressande hundskall', 'Separate waiting area — No stressful dog barking'),
        t('Avancerad tandvård och tandslipning på gnagare', 'Advanced dental filing and dentistry for rodents'),
        t('Röntgen, mikrokirurgi & fågellaboratorium', 'X-ray, microsurgery & avian blood laboratory'),
        t('Fågelnäbbvård, könstester & reptilutredningar', 'Beak trimming, sexing & reptile medical checks')
      ],
      image: 'https://images.pexels.com/photos/17376946/pexels-photo-17376946.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=800'
    },
    {
      id: 'ophthalmology',
      icon: Eye,
      badge: t('Officiell SKK Ögonlysare', 'Official SKK Eye Certification'),
      title: t('Ögondiagnostik & SKK Ögonlysning', 'Ophthalmology & SKK Eye Exams'),
      lead: t('Leg. Veterinär Sofia Lindqvist', 'DVM Sofia Lindqvist'),
      description: t(
        'Ögonbesvär kan snabbt bli akuta. Vår ögonspecialist utför officiell SKK-ögonlysning och registrerar intygen direkt i SKK:s databas. Vi utreder och behandlar hornhinnesår, tårflödesstörningar, glaukom och entropion.',
        'Eye conditions can escalate quickly. Our eye specialist performs official SKK eye examinations and registers certificates directly in the SKK database. We diagnose and treat corneal ulcers, tear duct disorders, glaucoma, and entropion.'
      ),
      priceText: t('Officiell SKK-ögonlysning från 950 kr', 'SKK Official Eye Examination from 950 SEK'),
      bullets: [
        t('Officiell SKK-ögonlysning för hund och katt', 'Official SKK eye certification for dogs & cats'),
        t('Mikroskopisk hornhinnesundersökning', 'Microscopic corneal ulcer & trauma evaluation'),
        t('Tårproduktion (Schirmer) och tryckmätning', 'Tear production (Schirmer) and tonometry pressure'),
        t('Kombinera med patella- eller hjärtintyg direkt', 'Combine with patella or heart certificate in one visit')
      ],
      image: 'https://images.pexels.com/photos/4074742/pexels-photo-4074742.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=800'
    }
  ];

  return (
    <section id="specialties" className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-100 text-brand-800 text-xs font-bold uppercase tracking-wider">
            <Award className="w-3.5 h-3.5" />
            <span>{t('Specialistmottagning i Göteborg', 'Gothenburg Referral Center')}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-serif text-slate-900 tracking-tight">
            {t('Tre unika specialområden vid', 'Three Regional Specialties at')}{' '}
            <span className="text-brand-700">Husdjurshälsan</span>
          </h2>

          <p className="text-base sm:text-lg text-slate-600">
            {t(
              'Andra djurkliniker från hela Göteborgsregionen (Lerum, Mölndal, Partille, Borås) remitterar regelbundet sina patienter till oss för våra tre specialistområden.',
              'Other veterinary clinics across the Gothenburg region (Lerum, Mölndal, Partille, Borås) regularly refer patients to us for our three primary specialist areas.'
            )}
          </p>
        </div>

        <div className="space-y-16">
          {specialties.map((spec, index) => {
            const IconComp = spec.icon;
            const isEven = index % 2 === 0;
            return (
              <div
                key={spec.id}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-8 items-center ${
                  !isEven ? 'lg:flex-row-reverse' : ''
                }`}
              >
                <div className={`lg:col-span-7 space-y-5 ${!isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                  <div className="inline-flex items-center gap-2 bg-brand-50 border border-brand-200 px-3.5 py-1 rounded-full text-xs font-bold text-brand-800">
                    <IconComp className="w-4 h-4 text-brand-600" />
                    <span>{spec.badge}</span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black font-serif text-slate-900">
                    {spec.title}
                  </h3>

                  <div className="text-sm font-bold text-brand-700 bg-brand-100/60 inline-block px-3 py-1 rounded-lg">
                    {spec.lead} • {spec.priceText}
                  </div>

                  <p className="text-base text-slate-600 leading-relaxed">
                    {spec.description}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    {spec.bullets.map((point, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-sm text-slate-700 font-medium">
                        <CheckCircle className="w-4 h-4 text-brand-600 flex-shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-4 pt-4">
                    <button
                      onClick={() => onSelectServiceToBook(spec.id)}
                      className="inline-flex items-center gap-2 bg-brand-600 hover:bg-brand-700 text-white font-bold px-6 py-3 rounded-xl text-sm shadow-md transition-all transform hover:-translate-y-0.5"
                    >
                      <Calendar className="w-4 h-4" />
                      <span>{t('Boka tid till specialisten', 'Book Specialist Appointment')}</span>
                      <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                    </button>

                    <button
                      onClick={onOpenReferral}
                      className="inline-flex items-center gap-2 bg-cream-100 hover:bg-cream-200 text-brand-800 font-bold px-5 py-3 rounded-xl text-sm border border-brand-200 transition-colors"
                    >
                      <Stethoscope className="w-4 h-4 text-brand-600" />
                      <span>{t('Skicka remiss hit', 'Submit Referral Here')}</span>
                    </button>
                  </div>
                </div>

                <div className={`lg:col-span-5 ${!isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                  <div className="relative rounded-3xl overflow-hidden shadow-xl border border-brand-100 group">
                    <img
                      src={spec.image}
                      alt={spec.title}
                      className="w-full h-80 sm:h-96 object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-950/60 via-transparent to-transparent"></div>
                    <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md p-4 rounded-2xl border border-white/50 shadow-md">
                      <p className="text-xs font-bold text-slate-800">
                        {spec.title} — Husdjurshälsan i Högsbo
                      </p>
                      <p className="text-[11px] text-slate-600 mt-0.5">
                        {t('Kort väntetid & personligt bemötande', 'Short waiting time & personal care')}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
