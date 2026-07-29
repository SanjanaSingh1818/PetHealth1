import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { SERVICES_DATA } from '../data/clinicData';
import { 
  HeartPulse, 
  Smile, 
  Eye, 
  Bird, 
  Activity, 
  Microscope, 
  ShieldCheck, 
  Search, 
  Tag, 
  ChevronDown, 
  ChevronUp,
  Calendar,
  Sparkles,
  ExternalLink
} from 'lucide-react';
import { AnimalType } from '../types/clinic';

interface ServicesSectionProps {
  onSelectServiceToBook: (serviceId: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectServiceToBook
}) => {
  const { language, t } = useLanguage();
  const [filter, setFilter] = useState<AnimalType>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>('cardiology');

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'HeartPulse':
        return <HeartPulse className="w-6 h-6 text-brand-600" />;
      case 'Smile':
        return <Smile className="w-6 h-6 text-brand-600" />;
      case 'Bird':
        return <Bird className="w-6 h-6 text-brand-600" />;
      case 'Eye':
        return <Eye className="w-6 h-6 text-brand-600" />;
      case 'Activity':
        return <Activity className="w-6 h-6 text-brand-600" />;
      case 'Microscope':
        return <Microscope className="w-6 h-6 text-brand-600" />;
      case 'ShieldCheck':
      default:
        return <ShieldCheck className="w-6 h-6 text-brand-600" />;
    }
  };

  const filterTabs = [
    { id: 'all', label: t('Alla Tjänster & Priser', 'All Services & Prices') },
    { id: 'cardio', label: t('Hjärtutredning & Kardiologi', 'Cardiology & Heart') },
    { id: 'dental', label: t('Tandvård & Tandkirurgi', 'Dentistry & Dental Surgery') },
    { id: 'exotic', label: t('Kanin, Fågel & Exotiskt', 'Rabbit, Avian & Exotic') },
  ];

  const filteredServices = SERVICES_DATA.filter((s) => {
    const matchesFilter = filter === 'all' || s.category === filter;
    const matchesSearch =
      searchQuery === '' ||
      s.title[language].toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.shortDesc[language].toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.fullDesc[language].toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <section id="services" className="py-16 lg:py-24 bg-cream-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-100 text-brand-800 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t('Våra Tjänster & Riktpriser', 'Our Services & Estimates')}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-serif text-slate-900 tracking-tight">
            {t('Klinikens utbud &', 'Veterinary Services &')}{' '}
            <span className="text-brand-700">{t('tydliga prisuppgifter', 'Transparent Pricing')}</span>
          </h2>

          <p className="text-base sm:text-lg text-slate-600">
            {t(
              'På Husdjurshälsan i Högsbo kombinerar vi hög specialistkompetens inom bland annat hjärtutredning, tandvård, ögonlysning och exotiska djur med personlig och omtänksam vård.',
              'At Husdjurshälsan in Högsbo, we combine advanced specialization in cardiology, dentistry, eye care, and exotic pets with warm, personal attention.'
            )}
          </p>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10">
          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            {filterTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id as AnimalType)}
                className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                  filter === tab.id
                    ? 'bg-brand-700 text-white shadow-md'
                    : 'bg-white text-slate-700 hover:bg-brand-50 border border-slate-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              placeholder={t('Sök tjänst (t.ex. ögon, ultraljud)...', 'Search service (e.g. heart, eye)...')}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-sm font-medium focus:ring-2 focus:ring-brand-500 focus:outline-none bg-white shadow-sm"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredServices.map((service) => {
            const isExpanded = expandedId === service.id;
            return (
              <div
                key={service.id}
                className={`bg-white rounded-3xl border transition-all overflow-hidden ${
                  isExpanded
                    ? 'border-brand-500 shadow-xl ring-2 ring-brand-500/10'
                    : 'border-slate-200/90 shadow-sm hover:shadow-md hover:border-brand-300'
                }`}
              >
                <div className="p-6 space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-brand-50 border border-brand-200 flex items-center justify-center flex-shrink-0">
                        {getIcon(service.iconName)}
                      </div>
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="text-xl font-bold font-serif text-slate-900">
                            {service.title[language]}
                          </h3>
                          {service.isSpecialist && (
                            <span className="px-2 py-0.5 rounded-full text-[10px] uppercase font-bold bg-brand-600 text-white">
                              {t('Specialist', 'Specialist')}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-brand-700 font-semibold mt-0.5">
                          {service.priceRange[language]}
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={() => setExpandedId(isExpanded ? null : service.id)}
                      className="p-1.5 rounded-full text-slate-400 hover:text-brand-700 hover:bg-brand-50 transition-colors"
                      aria-label="Toggle details"
                    >
                      {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                    </button>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    {service.shortDesc[language]}
                  </p>

                  {isExpanded && (
                    <div className="pt-4 border-t border-slate-100 space-y-4 animate-fadeIn">
                      <p className="text-sm text-slate-700 bg-cream-50 p-4 rounded-2xl leading-relaxed">
                        {service.fullDesc[language]}
                      </p>

                      <div className="space-y-2">
                        <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block">
                          {t('Ingår vid besök & utredning:', 'Included in procedure & checkup:')}
                        </span>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {service.features[language].map((feat, idx) => (
                            <div key={idx} className="flex items-center gap-2 text-xs text-slate-700">
                              <span className="w-1.5 h-1.5 rounded-full bg-brand-500 flex-shrink-0" />
                              <span>{feat}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                    <button
                      onClick={() => setExpandedId(isExpanded ? null : service.id)}
                      className="text-xs font-bold text-brand-700 hover:text-brand-800 underline underline-offset-2"
                    >
                      {isExpanded
                        ? t('Dölj detaljer', 'Hide details')
                        : t('Läs mer om behandling & priser', 'Read more & pricing details')}
                    </button>

                    <button
                      onClick={() => onSelectServiceToBook(service.id)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-brand-600 hover:bg-brand-700 text-white shadow-sm transition-transform hover:scale-105"
                    >
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{t('Boka tid online', 'Book this service')}</span>
                      <ExternalLink className="w-3 h-3 opacity-80" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 bg-gradient-to-r from-brand-900 to-brand-800 rounded-3xl p-6 sm:p-8 text-white shadow-lg grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-8 space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-cream-100 text-xs font-bold">
              <Tag className="w-3.5 h-3.5" />
              <span>{t('Smidigt & tryggt för dig', 'Smooth Insurance Processing')}</span>
            </div>
            <h3 className="text-2xl font-black font-serif">
              {t('Direktreglering mot alla djurförsäkringsbolag', 'Direct Insurance Claims with All Pet Insurers')}
            </h3>
            <p className="text-sm text-brand-50/90 leading-relaxed">
              {t(
                'Har du en svensk djurförsäkring (Agria, Folksam, Svedea, If, Lassie m.fl.)? Vid undersökning och behandlingar över 1 500 kr kan vi utföra direktreglering. Du betalar endast din självrisk till oss i receptionen så sköter vi resten med försäkringsbolaget.',
                'Do you have pet insurance (Agria, Folksam, Svedea, If, Lassie, etc.)? For treatments over 1,500 SEK, we can process a direct claim. You simply pay your deductible at reception and we handle the rest.'
              )}
            </p>
          </div>

          <div className="md:col-span-4 flex flex-col items-start md:items-end gap-3">
            <div className="bg-white/15 backdrop-blur-sm px-4 py-3 rounded-2xl border border-white/25 text-xs text-center w-full">
              <span className="font-bold block text-cream-100">
                {t('10% Studentrabatt (Mecenat)', '10% Student Discount (Mecenat)')}
              </span>
              <span className="text-brand-50">
                {t('Gäller vid vaccination för hund, katt & kanin', 'Valid for dog, cat & rabbit vaccinations')}
              </span>
            </div>

            <button
              onClick={() => onSelectServiceToBook('preventive')}
              className="w-full text-center bg-white hover:bg-cream-50 text-brand-700 font-bold py-3 px-5 rounded-xl text-sm shadow-md transition-colors inline-flex items-center justify-center gap-2"
            >
              <span>{t('Boka vaccination med studentrabatt', 'Book Vaccination with Discount')}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
