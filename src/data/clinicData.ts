import { ServiceItem, TeamMember, SymptomRule, ReviewItem, FaqItem } from '../types/clinic';

export const BOOKING_URL = 'https://my.provet.com/husdjurshalsan-i-hogsbo';

export const openBookingPortal = (): void => {
  if (typeof window !== 'undefined') {
    window.open(BOOKING_URL, '_blank', 'noopener,noreferrer');
  }
};

export const CLINIC_INFO = {
  name: 'Husdjurshälsan',
  subtitle: {
    sv: 'Specialiserad smådjursklinik i Högsbo, Göteborg',
    en: 'Specialized Small Animal & Exotic Veterinary Clinic in Högsbo, Gothenburg'
  },
  address: 'J A Wettergrens gata 6, 421 30 Västra Frölunda, Göteborg',
  phone: '031-89 40 90',
  phoneFormatted: '+46 31 89 40 90',
  email: 'info@husdjurshalsan.se',
  hours: {
    sv: 'Måndag – Fredag: 08:00 – 18:00 | Helger: Stängt (Hänvisning vid akut)',
    en: 'Monday – Friday: 08:00 – 18:00 | Weekends: Closed (Emergency referral available)'
  },
  rating: 4.8,
  reviewCount: 518,
  skkAccredited: true,
  studentDiscount: '10%'
};

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'cardiology',
    title: {
      sv: 'Hjärtutredning & Kardiologi',
      en: 'Cardiology & Heart Diagnostic'
    },
    category: 'cardio',
    isSpecialist: true,
    shortDesc: {
      sv: 'Avancerad hjärtutredning med hjärtultraljud, EKG och 24-timmars Holter för hund, katt, marsvin och kanin.',
      en: 'Advanced cardiology with echocardiography, ECG, and 24-hour Holter monitoring for dogs, cats, guinea pigs, and rabbits.'
    },
    fullDesc: {
      sv: 'Husdjurshälsan i Högsbo är remissmottagning för hjärtutredningar i hela Västsverige. Vår kardiolog Christopher Cornelissen (Europeisk Master) utför kompletta hjärtutredningar, blåsljudsbedömning, hjärtultraljud (doppler), EKG, 24h Holter och officiella SKK-hjärtintyg.',
      en: 'Husdjurshälsan in Högsbo serves as a referral clinic for heart diagnostics across Western Sweden. Our cardiologist Christopher Cornelissen (European Master) performs comprehensive cardiac evaluations, murmur assessments, Doppler ultrasound, ECG, 24h Holter, and SKK official heart certificates.'
    },
    priceRange: {
      sv: 'Hjärtultraljud från 4 370 kr | SKK-intyg från 1 950 kr',
      en: 'Echocardiogram from 4,370 SEK | SKK certificate from 1,950 SEK'
    },
    features: {
      sv: [
        'Hjärtultraljud med färgdoppler',
        '24-timmars Holter-EKG övervakning',
        'Officiella SKK hjärtintyg',
        'Remissmottagning för Västsverige',
        'Långsiktig uppföljning av hjärtmedicinering'
      ],
      en: [
        'Color Doppler Echocardiography',
        '24-hour Holter ECG monitoring',
        'Official SKK Heart Certificates',
        'Regional Referral Center for Western Sweden',
        'Long-term cardiac medication management'
      ]
    },
    iconName: 'HeartPulse'
  },
  {
    id: 'dentistry',
    title: {
      sv: 'Tandvård & Tandkirurgi',
      en: 'Veterinary Dentistry & Surgery'
    },
    category: 'dental',
    isSpecialist: true,
    shortDesc: {
      sv: 'Digital tandröntgen, professionell tandrengöring under narkos, tandextraktioner och behandling av FORL/TR.',
      en: 'Digital dental X-ray, professional ultrasonic scaling under anesthesia, extractions, and FORL/TR treatment.'
    },
    fullDesc: {
      sv: 'Tandsjukdomar som tandlossning (parodontit) och tandresorption (FORL/TR) hos katt är mycket vanliga. I vår operationssal för tandvård undersöker vi alltid tänderna med digital tandröntgen och utför skonsam ultraljudsrensning, polering samt avancerad kirurgisk extraktion vid behov.',
      en: 'Dental diseases such as periodontitis and tooth resorption (FORL/TR) in cats are very common. In our dental surgical suite, we always examine roots with digital dental radiography, followed by ultrasonic scaling, polishing, and surgical extractions when necessary.'
    },
    priceRange: {
      sv: 'Tandundersökning & röntgen från 2 400 kr',
      en: 'Dental checkup & X-ray from 2,400 SEK'
    },
    features: {
      sv: [
        'Helmun digital tandröntgen',
        'Ultraljudsborttagning av tandsten',
        'Behandling av FORL / TR hos katt',
        'Kirurgiska tandextraktioner',
        'Trygg narkosövervakning med erfaren sköterska'
      ],
      en: [
        'Full-mouth digital dental radiography',
        'Ultrasonic tartar scaling & polishing',
        'Treatment of FORL / TR in cats',
        'Surgical dental extractions',
        'Safe anesthesia monitoring by veterinary nurse'
      ]
    },
    iconName: 'Smile'
  },
  {
    id: 'exotic',
    title: {
      sv: 'Exotiska djur, Kanin & Fågel',
      en: 'Exotic Pets, Rabbits & Avian Care'
    },
    category: 'exotic',
    isSpecialist: true,
    shortDesc: {
      sv: 'Separat väntrum och specialistvård för kaniner, gnagare, papegojor, reptiler, höns, ankor och sköldpaddor.',
      en: 'Separate waiting room and dedicated specialist care for rabbits, rodents, parrots, reptiles, chickens, ducks, and turtles.'
    },
    fullDesc: {
      sv: 'Husdjurshälsan är en av få kliniker i Västsverige med djup expertis och separat undersökningsrum för exotiska djur. Djur som kaniner, fåglar och reptiler är flykt- och bytesdjur som stressas av hundar och katter. Vi erbjuder tandslipning på gnagare, röntgen, fågelnäbbvård, könstester samt blodprov i vårt eget lab.',
      en: 'Husdjurshälsan is one of the few clinics in Western Sweden with deep expertise and separate examination rooms for exotic animals. Prey animals like rabbits, birds, and reptiles easily get stressed by dogs and cats. We offer rodent dental filing, X-ray, beak trimming, gender testing, and specialized avian/reptile blood diagnostics.'
    },
    priceRange: {
      sv: 'Konsultation exotiskt djur från 890 kr',
      en: 'Exotic animal consultation from 890 SEK'
    },
    features: {
      sv: [
        'Separat stressfritt undersökningsrum',
        'Avancerad tandvård för kanin & marsvin',
        'Fågel- och reptildiagnostik (inkl. höns & ankor)',
        'Särskild narkosutrustning för smådjur',
        'Kostrådgivning & miljöanpassning'
      ],
      en: [
        'Separate stress-free examination room',
        'Advanced dental care for rabbits & guinea pigs',
        'Avian and reptile diagnostics (incl. backyard chickens)',
        'Specialized micro-anesthesia equipment',
        'Nutritional guidance & habitat advice'
      ]
    },
    iconName: 'Bird'
  },
  {
    id: 'ophthalmology',
    title: {
      sv: 'Ögondiagnostik & SKK Ögonlysning',
      en: 'Ophthalmology & SKK Eye Certificates'
    },
    category: 'all',
    isSpecialist: true,
    shortDesc: {
      sv: 'Officiell SKK-ögonlysning för avel, undersökning av ögoninflammationer, hornhinnesår, glaukom och torra ögon.',
      en: 'Official SKK eye examinations for breeding, diagnosis of corneal ulcers, glaucoma, and dry eye syndromes.'
    },
    fullDesc: {
      sv: 'Vår ögonspecialist utför officiella SKK-ögonlysningar där resultatet registreras direkt i Svenska Kennelklubbens databas. Vi utreder även akuta och kroniska ögonbesvär som hornhinnesår, tårflödesrubbningar, entropion och katarakt.',
      en: 'Our eye specialist conducts official SKK eye examinations where certificates are directly registered in the Swedish Kennel Club database. We also treat acute and chronic eye disorders including corneal ulcers, tear duct issues, entropion, and cataracts.'
    },
    priceRange: {
      sv: 'Officiell SKK-ögonlysning från 950 kr',
      en: 'Official SKK Eye Examination from 950 SEK'
    },
    features: {
      sv: [
        'Officiell SKK-ögonlysning för hund & katt',
        'Mätning av tårproduktion (Schirmers test)',
        'Ögontrycksmätning (tonometri)',
        'Behandling av hornhinnesår & infektioner',
        'Kombinera med patella- eller hjärtintyg vid samma besök'
      ],
      en: [
        'Official SKK Eye Examination for dogs & cats',
        'Tear production measurement (Schirmer test)',
        'Intraocular pressure measurement (tonometry)',
        'Treatment of corneal ulcers & infections',
        'Combine with patella or cardiac certificate in one visit'
      ]
    },
    iconName: 'Eye'
  },
  {
    id: 'surgery',
    title: {
      sv: 'Mjukdelskirurgi & Kastrering',
      en: 'Soft Tissue Surgery & Neutering'
    },
    category: 'all',
    shortDesc: {
      sv: 'Kastrering av hund, katt och kanin, tumöroperationer, sårvård samt akut mjukdelskirurgi i fullutrustad operationssal.',
      en: 'Neutering/spaying of dogs, cats, and rabbits, tumor removals, wound care, and soft tissue surgery in a fully equipped OR.'
    },
    fullDesc: {
      sv: 'Vi utför både förebyggande och åtgärdande kirurgi inom mjukdelskirurgi. Alla djur som opereras hos oss övervakas kontinuerligt av en leg. djursjukskötare med EKG, syre- och blodtrycksmätning samt anpassad smärtlindring för snabb och trygg återhämtning.',
      en: 'We perform both elective and therapeutic soft tissue surgery. All surgical patients are continuously monitored by a licensed veterinary nurse with ECG, oxygenation, and blood pressure monitoring, along with tailored pain management for a smooth recovery.'
    },
    priceRange: {
      sv: 'Kastration hankatt 990 kr | honkatt 1 650 kr',
      en: 'Neutering male cat 990 SEK | Spaying female cat 1,650 SEK'
    },
    features: {
      sv: [
        'Kastration & sterilisering (hund, katt, kanin)',
        'Borttagning av hud- och juvertumörer',
        'Sårvård och bölddränering',
        'Modern inhyrd narkosövervakning',
        'Hemgångsråd och uppföljning ingår'
      ],
      en: [
        'Neutering & spaying (dog, cat, rabbit)',
        'Skin and mammary tumor removals',
        'Wound repair and abscess drainage',
        'Modern anesthesia monitoring protocols',
        'Comprehensive aftercare guidance included'
      ]
    },
    iconName: 'Activity'
  },
  {
    id: 'diagnostics',
    title: {
      sv: 'Laboratorium, Röntgen & Ultraljud',
      en: 'Laboratory, Digital X-ray & Ultrasound'
    },
    category: 'all',
    shortDesc: {
      sv: 'Eget laboratorium med provsvar under besöket, HD/ED-röntgen till SKK samt ultraljud av bukorgan och dräktighet.',
      en: 'In-house laboratory with same-day answers, SKK HD/ED hip/elbow X-rays, and abdominal/pregnancy ultrasound.'
    },
    fullDesc: {
      sv: 'I vårt välutrustade laboratorium utför vi analyser av blod, avföring, urin och cytologi — även för fåglar och reptiler — med svar inom några minuter. Vi utför officiell höftleds- och armbågsröntgen (HD/ED) till SKK samt diagnostiskt ultraljud för organ och dräktighetskontroll.',
      en: 'In our well-equipped laboratory, we run blood, fecal, urine, and cytology analyses — including for birds and reptiles — with results within minutes. We perform official SKK hip and elbow X-rays (HD/ED) as well as diagnostic ultrasound for internal organs and pregnancy verification.'
    },
    priceRange: {
      sv: 'HD+ED röntgen inkl. sedering från 2 450 kr',
      en: 'HD+ED X-ray incl. sedation from 2,450 SEK'
    },
    features: {
      sv: [
        'Blodanalyser med svar under besöket',
        'Officiell HD/ED-röntgen till SKK',
        'Ultraljud buk, njurar, lever & dräktighet',
        'Cytologiska mikroskopiprover',
        'Samarbete med speciallaboratorier i Europa'
      ],
      en: [
        'Blood test results during your appointment',
        'Official HD/ED SKK radiography',
        'Abdominal, renal, liver & pregnancy ultrasound',
        'Microscopic cytology evaluations',
        'Partnerships with European reference laboratories'
      ]
    },
    iconName: 'Microscope'
  },
  {
    id: 'preventive',
    title: {
      sv: 'Vaccination, Pass & Hälsokontroll',
      en: 'Vaccinations, Pet Passports & Wellness'
    },
    category: 'all',
    shortDesc: {
      sv: 'Årliga vaccinationer (10% rabatt för studenter med Mecenat), EU-pass, chipmärkning, besiktning och seniorhälsokontroller.',
      en: 'Annual vaccinations (10% Mecenat student discount), EU pet passports, microchipping, certificates, and senior checkups.'
    },
    fullDesc: {
      sv: 'Förebyggande vård är grunden till ett långt och friskt djurliv. Vi erbjuder vaccinationer för hund, katt och kanin, utfärdande av EU-sällskapsdjurspass, ID-märkning med mikrochip samt skräddarsydda seniorkontroller för äldre husdjur. Har du Mecenatkort får du alltid 10% studentrabatt på vaccination!',
      en: 'Preventive healthcare is the foundation of a long, healthy life for your pet. We offer vaccinations for dogs, cats, and rabbits, EU pet passports, microchip ID marking, and tailored senior health screenings. Students with a Mecenat card always receive a 10% discount on vaccinations!'
    },
    priceRange: {
      sv: 'Vaccination från 490 kr (10% Mecenat-rabatt)',
      en: 'Vaccination from 490 SEK (10% Mecenat discount)'
    },
    features: {
      sv: [
        'Vaccination hund (DHPPI, Pi, Kennelhosta)',
        'Vaccination katt (Kattpest, Kattsnuva)',
        'Vaccination kanin (Myxomatos & RHD1/2)',
        'EU-sällskapsdjurspass & avmaskningsintyg',
        '10% rabatt för studenter med Mecenatkort'
      ],
      en: [
        'Dog vaccinations (DHPPI, Pi, Kennel Cough)',
        'Cat vaccinations (Feline Panleukopenia, Flu)',
        'Rabbit vaccinations (Myxomatosis & RHD1/2)',
        'EU Pet Passports & border deworming certificates',
        '10% discount for students with a Mecenat card'
      ]
    },
    iconName: 'ShieldCheck'
  }
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'christopher',
    name: 'Christopher Cornelissen',
    role: {
      sv: 'Legitimerad Veterinär & Kardiolog',
      en: 'Licensed Veterinarian & Cardiologist'
    },
    specialty: {
      sv: 'Hjärtutredning, Ultraljud & EKG (Europeisk Master)',
      en: 'Cardiology, Ultrasound & ECG (European Master)'
    },
    bio: {
      sv: 'Christopher har europeisk masterutbildning inom smådjurskardiologi och tar emot remisser från hela Västsverige. Han brinner för tidig upptäckt av hjärtsjukdomar hos hund, katt och smådjur för att ge husdjur bästa möjliga livskvalitet.',
      en: 'Christopher holds a European Master in Small Animal Cardiology and accepts referrals from across Western Sweden. He is dedicated to early detection of cardiac conditions in dogs, cats, and small pets.'
    },
    image: 'https://images.pexels.com/photos/7468978/pexels-photo-7468978.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=600',
    credentials: ['Leg. Veterinär', 'ESAVS Cardiology IV', 'SKK Hjärtintyg', 'European Master']
  },
  {
    id: 'sofia',
    name: 'Sofia Lindqvist',
    role: {
      sv: 'Legitimerad Veterinär & Ögonspecialist',
      en: 'Licensed Veterinarian & Eye Specialist'
    },
    specialty: {
      sv: 'SKK Ögonlysning, Hornhinnekirurgi & Allmänkirurgi',
      en: 'SKK Official Eye Exams, Corneal Surgery & Soft Tissue'
    },
    bio: {
      sv: 'Sofia har många års erfarenhet av oftalmologi och utför officiella SKK-ögonlysningar. Hon är även klinikens expert på hornhinnerekonstruktioner och mikrokirurgi.',
      en: 'Sofia has extensive experience in veterinary ophthalmology and conducts official SKK eye certifications. She also specializes in corneal reconstructions and microsurgery.'
    },
    image: 'https://images.pexels.com/photos/6235650/pexels-photo-6235650.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=600',
    credentials: ['Leg. Veterinär', 'SKK Ögonlysare', 'Oftalmologi Specialist']
  },
  {
    id: 'henrik',
    name: 'Henrik Bergström',
    role: {
      sv: 'Legitimerad Veterinär & Exotiska Djur',
      en: 'Licensed Veterinarian & Exotic Pet Lead'
    },
    specialty: {
      sv: 'Kanin, Fågel, Reptil & Tandvård',
      en: 'Rabbits, Avian, Reptile & Veterinary Dentistry'
    },
    bio: {
      sv: 'Henrik ansvarar för vår avdelning för exotiska djur och smådjur. Oavsett om det gäller tandsjukdomar hos kanin, kloklippning på papegoja eller hälsoundersökning av höns och sköldpaddor har han specialkompetensen.',
      en: 'Henrik leads our department for exotic pets and rabbits. Whether treating rabbit dental diseases, parrot beak work, or health checks for backyard chickens and turtles, he provides calm, expert care.'
    },
    image: 'https://images.pexels.com/photos/7469222/pexels-photo-7469222.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=600',
    credentials: ['Leg. Veterinär', 'Exotic Animal Medicine', 'Advanced Dental Surgery']
  },
  {
    id: 'emma',
    name: 'Emma Håkansson',
    role: {
      sv: 'Legitimerad Djursjukskötare & Anestesiansvarig',
      en: 'Licensed Veterinary Nurse & Anesthesia Lead'
    },
    specialty: {
      sv: 'Narkosövervakning, Intensivvård & Laboratorium',
      en: 'Anesthesia Monitoring, Critical Care & Laboratory'
    },
    bio: {
      sv: 'Emma ser till att varje patient får en trygg, smärtfri och lugn vistelse i våra undersöknings- och operationsrum. Hon ansvarar för vårt kliniska laboratorium och anestesisäkerhet.',
      en: 'Emma ensures that every patient experiences a safe, stress-free, and pain-free visit in our examination and OR rooms. She supervises clinical laboratory diagnostics and anesthesia safety.'
    },
    image: 'https://images.pexels.com/photos/6235017/pexels-photo-6235017.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=600',
    credentials: ['Leg. Djursjukskötare', 'Anestesi & Analgesi', 'Labtech Certified']
  }
];

export const SYMPTOM_RULES: SymptomRule[] = [
  {
    id: 'breathing',
    animal: 'dog',
    symptom: {
      sv: 'Svårt att andas, hosta eller blåaktigt tandkött',
      en: 'Difficulty breathing, severe coughing, or blue gums'
    },
    urgency: 'emergency',
    title: {
      sv: 'AKUT LÄGE – Sök veterinär omedelbart!',
      en: 'CRITICAL EMERGENCY – Seek veterinary care immediately!'
    },
    advice: {
      sv: 'Andningssvårigheter är ett livshotande tillstånd som kräver omedelbar vård. Håll djuret lugnt, svalka vid värmeslag och ring oss direkt på 031-89 40 90.',
      en: 'Respiratory distress is a life-threatening condition requiring immediate intervention. Keep your pet calm, cool them down if heatstroke is suspected, and call us at +46 31 89 40 90 immediately.'
    },
    actionText: {
      sv: 'Ring kliniken direkt: 031-89 40 90',
      en: 'Call Clinic Now: +46 31 89 40 90'
    }
  },
  {
    id: 'rabbit_eating',
    animal: 'exotic',
    symptom: {
      sv: 'Kanin eller marsvin som inte har ätit eller bajsat på 12 timmar',
      en: 'Rabbit or guinea pig not eating or pooping for 12 hours'
    },
    urgency: 'emergency',
    title: {
      sv: 'AKUT FÖR KANIN & GNAGARE (Magstopp)',
      en: 'GI STASIS EMERGENCY – Seek help immediately!'
    },
    advice: {
      sv: 'En kanin som inte äter får snabbt livshotande tarmstopp (gastrointestinal stasis). Vänta inte till imorgon! Kontakta veterinär direkt för vätske- och smärtbehandling.',
      en: 'A rabbit that stops eating quickly develops life-threatening gastrointestinal stasis. Do not wait until tomorrow! Contact a veterinarian immediately for fluids and pain relief.'
    },
    actionText: {
      sv: 'Ring 031-89 40 90 för akut rådgivning',
      en: 'Call +46 31 89 40 90 for emergency triage'
    }
  },
  {
    id: 'cat_urination',
    animal: 'cat',
    symptom: {
      sv: 'Hankatt som försöker kissa utan resultat eller skriker vid lådan',
      en: 'Male cat straining to urinate with no drops or crying in litter box'
    },
    urgency: 'emergency',
    title: {
      sv: 'AKUT URINSTOPP – Kräver vård inom timmar!',
      en: 'BLADDER BLOCKAGE EMERGENCY – Life-threatening!'
    },
    advice: {
      sv: 'Urinstopp hos hankatter kan orsaka livshotande njur- och hjärtskador inom 24 timmar. Detta är alltid en akut kliniskt bedömd situation.',
      en: 'Urethral obstruction in male cats can cause fatal kidney and cardiac toxicity within 24 hours. This is always a veterinary medical emergency.'
    },
    actionText: {
      sv: 'Ring omedelbart 031-89 40 90',
      en: 'Call Immediately +46 31 89 40 90'
    }
  },
  {
    id: 'vomit_diarrhea',
    animal: 'dog',
    symptom: {
      sv: 'Upprepad kräkning & diarré, men djuret är piggt och dricker vatten',
      en: 'Repeated vomiting & diarrhea, but pet is alert and drinking water'
    },
    urgency: 'urgent',
    title: {
      sv: 'Boka tid inom 24 timmar eller kontakta för råd',
      en: 'Book Same-Day or Next-Day Consultation'
    },
    advice: {
      sv: 'Magkatarr är vanligt, men unga valpar, kattungar eller djur som inte behåller vatten riskerar snabb uttorkning. Boka en undersökning om symtomen pågår över 24 timmar eller om allmäntillståndet försämras.',
      en: 'Gastroenteritis is common, but puppies, kittens, or pets unable to retain water risk dehydration. Book a checkup if symptoms persist over 24 hours or if lethargy develops.'
    },
    actionText: {
      sv: 'Boka poliklinik- eller onlinebesök',
      en: 'Book Outpatient Examination Online'
    }
  },
  {
    id: 'limping',
    animal: 'dog',
    symptom: {
      sv: 'Plötslig hälta, stelt gånglag eller kloskada',
      en: 'Sudden limping, stiffness, or broken claw'
    },
    urgency: 'urgent',
    title: {
      sv: 'Boka tid för ortopedisk bedömning eller klovård',
      en: 'Book Orthopedic Check or Nail Care'
    },
    advice: {
      sv: 'En kloskada eller stukning är smärtsamt men sällan livshotande om djuret inte blöder kraftigt. Håll hunden i stillhet och boka tid för undersökning eller sårvård hos oss.',
      en: 'A broken claw or sprain is painful but rarely critical unless bleeding heavily. Rest your pet and schedule an examination or nail dressing with us.'
    },
    actionText: {
      sv: 'Boka tid online för undersökning',
      en: 'Book Online Examination Appointment'
    }
  },
  {
    id: 'dental_badbreath',
    animal: 'cat',
    symptom: {
      sv: 'Dålig lukt i munnen, rött tandkött eller svårt att tugga torrfoder',
      en: 'Bad breath, inflamed gums, or dropping dry kibble while eating'
    },
    urgency: 'routine',
    title: {
      sv: 'Boka tandundersökning (Möjlig FORL/TR eller tandlossning)',
      en: 'Book Dental Examination (Possible FORL/TR or Periodontitis)'
    },
    advice: {
      sv: 'Katter döljer tandvärk väldigt väl. Dålig lukt, rött tandkött eller att katten tappar maten är starka tecken på tandlossning eller FORL/TR. Vi utför helmunröntgen och behandling under narkos.',
      en: 'Cats hide dental pain extremely well. Bad odor, red gums, or dropping food are strong signs of periodontal disease or FORL/TR. We perform digital dental X-ray and scaling.'
    },
    actionText: {
      sv: 'Boka tid för tandvård & röntgen',
      en: 'Book Dental Check & X-Ray Online'
    }
  },
  {
    id: 'vaccination_routine',
    animal: 'dog',
    symptom: {
      sv: 'Årlig vaccination, hälsokontroll eller intyg för utlandsresa',
      en: 'Annual vaccination, health certificate, or EU travel passport'
    },
    urgency: 'routine',
    title: {
      sv: 'Rutinkontroll (Kom ihåg 10% Mecenat-rabatt för studenter!)',
      en: 'Routine Checkup (Remember 10% Mecenat student discount!)'
    },
    advice: {
      sv: 'Vi välkomnar nya och gamla patienter för vaccinationer, EU-pass, chipmärkning och hälsokontroller. Student med Mecenatkort? Visa kortet i receptionen för 10% rabatt på vaccinationer!',
      en: 'We welcome new and returning patients for vaccinations, EU passports, microchipping, and checkups. Student with a Mecenat card? Show your card at reception for a 10% discount on vaccinations!'
    },
    actionText: {
      sv: 'Boka vaccination online (Lediga tider idag)',
      en: 'Book Vaccination Online (Slots Available)'
    }
  }
];

export const REVIEWS_DATA: ReviewItem[] = [
  {
    id: 'rev1',
    author: 'Anna & Golden Retrievern "Bosse"',
    pet: {
      sv: 'Hund (Golden Retriever, 7 år)',
      en: 'Dog (Golden Retriever, 7 yrs)'
    },
    rating: 5,
    comment: {
      sv: 'Underbart bemötande! Vi kom till Christopher på Husdjurshälsan i Högsbo för ett hjärtultraljud efter att vår hemmaveterinär hört ett blåsljud. Så lugnande, professionellt och tydlig förklaring. Dessutom separata väntrum som gjorde Bosse helt avslappnad.',
      en: 'Wonderful care! We visited Christopher at Husdjurshälsan in Högsbo for an echocardiogram after a murmur was detected. Calm, professional, and thorough explanations. The separate waiting room made Bosse completely relaxed.'
    },
    date: '2025-02-14',
    service: {
      sv: 'Hjärtutredning & Ultraljud',
      en: 'Cardiology & Ultrasound'
    }
  },
  {
    id: 'rev2',
    author: 'Marcus & Kaninen "Stampe"',
    pet: {
      sv: 'Kanin (Dvärgvädur, 3 år)',
      en: 'Rabbit (Holland Lop, 3 yrs)'
    },
    rating: 5,
    comment: {
      sv: 'En av de absolut bästa klinikerna i Göteborg för kaniner! Det märks direkt att de har äkta specialistkunskap om exotiska djur. Henrik fixade Stampes tandproblem snabbt och tryggt utan stress.',
      en: 'By far one of the best clinics in Gothenburg for rabbits! You immediately notice their true specialization in exotic animals. Henrik treated Stampe’s dental issue quickly and gently without stress.'
    },
    date: '2025-01-28',
    service: {
      sv: 'Kaninvård & Tandslipning',
      en: 'Rabbit Care & Dental Filing'
    }
  },
  {
    id: 'rev3',
    author: 'Elin, Chalmers-student & katten "Luna"',
    pet: {
      sv: 'Katt (Huskatt, 2 år)',
      en: 'Cat (Domestic Shorthair, 2 yrs)'
    },
    rating: 5,
    comment: {
      sv: 'Tog med min katt för vaccination och hälsokontroll. Fick 10% rabatt med mitt Mecenatkort vilket var superuppskattat som student! Personalen tog sig verkligen tid och Luna spann på undersökningsbordet.',
      en: 'Brought my cat for vaccination and health check. Received a 10% student discount with my Mecenat card which was amazing! The staff genuinely cared and Luna actually purred on the examination table.'
    },
    date: '2025-02-02',
    service: {
      sv: 'Vaccination (10% Mecenat-rabatt)',
      en: 'Vaccination (10% Mecenat discount)'
    }
  },
  {
    id: 'rev4',
    author: 'Peter & Cocker Spanieln "Molly"',
    pet: {
      sv: 'Hund (Cocker Spaniel, 5 år)',
      en: 'Dog (Cocker Spaniel, 5 yrs)'
    },
    rating: 5,
    comment: {
      sv: 'Gjorde SKK-ögonlysning inför avel hos Sofia. Mycket smidigt och intyget registrerades direkt på SKK Hunddata. Vi åker alltid ända från Lerum hit till Högsbo tack vare kompetensen!',
      en: 'Did official SKK eye examination for breeding with Sofia. Extremely smooth and the certificate was registered instantly in SKK database. We drive all the way from Lerum to Högsbo for their expertise!'
    },
    date: '2025-01-19',
    service: {
      sv: 'Officiell SKK Ögonlysning',
      en: 'Official SKK Eye Examination'
    }
  }
];

export const FAQS_DATA: FaqItem[] = [
  {
    id: 'faq1',
    category: 'general',
    question: {
      sv: 'Vilka djurslag tar ni emot på Husdjurshälsan?',
      en: 'What animal species do you treat at Husdjurshälsan?'
    },
    answer: {
      sv: 'Vi tar emot hundar, katter samt exotiska djur och smådjur såsom kaniner, marsvin, hamstrar, illrar, fåglar (papegojor, höns, ankor) och reptiler (sköldpaddor, ödlor). Vi har dessutom separata undersökningsrum så att djuren inte stressas av varandra.',
      en: 'We treat dogs, cats, and exotic/small animals including rabbits, guinea pigs, hamsters, ferrets, birds (parrots, backyard chickens, ducks), and reptiles (turtles, lizards). We also have separate examination rooms so prey animals feel calm.'
    }
  },
  {
    id: 'faq2',
    category: 'insurance',
    question: {
      sv: 'Kan ni göra direktreglering mot mitt försäkringsbolag?',
      en: 'Do you offer direct insurance claims (Direktreglering)?'
    },
    answer: {
      sv: 'Ja! Vi samarbetar med alla svenska djurförsäkringsbolag (Agria, Folksam, Svedea, If, Lassie, Hedvig, Salk m.fl.). Vid besök på minst 1 500 kr kan vi hjälpa till med direktreglering under kontorstid så att du bara betalar din självrisk på plats.',
      en: 'Yes! We collaborate with all Swedish pet insurance companies (Agria, Folksam, Svedea, If, Lassie, Hedvig, etc.). For treatments over 1,500 SEK during office hours, we can process a direct claim so you only pay your deductible at the clinic.'
    }
  },
  {
    id: 'faq3',
    category: 'booking',
    question: {
      sv: 'Hur fungerar remisser för hjärtutredning och ögonlysning?',
      en: 'How do referrals for cardiology and eye examinations work?'
    },
    answer: {
      sv: 'Vi är remissmottagning för kliniker i hela Västsverige. Din ordinarie veterinär kan skicka en remiss till oss, men du kan också själv kontakta oss direkt för att boka tid hos vår kardiolog Christopher Cornelissen eller ögonspecialist Sofia Lindqvist.',
      en: 'We serve as a regional referral clinic across Western Sweden. Your primary veterinarian can send us a referral, or you can contact us directly to book an appointment with our cardiologist Christopher Cornelissen or eye specialist Sofia Lindqvist.'
    }
  },
  {
    id: 'faq4',
    category: 'discount',
    question: {
      sv: 'Stämmer det att ni har studentrabatt med Mecenatkort?',
      en: 'Do you offer a student discount with Mecenat card?'
    },
    answer: {
      sv: 'Ja, som student med giltigt Mecenatkort får du 10% rabatt på alla vaccinationer för hund, katt och kanin! Uppge detta vid bokning och visa upp kortet i receptionen vid ankomst.',
      en: 'Yes, students with a valid Mecenat card receive a 10% discount on all vaccinations for dogs, cats, and rabbits! Simply mention this when booking and show your card at reception.'
    }
  },
  {
    id: 'faq5',
    category: 'booking',
    question: {
      sv: 'Vad gör jag om mitt djur blir akut sjukt efter klockan 18:00 eller på helgen?',
      en: 'What should I do if my pet gets acutely ill after 18:00 or on weekends?'
    },
    answer: {
      sv: 'Under våra ordinarie öppettider (mån-fre 08:00-18:00) tar vi emot akutavtalade patienter i mån av tid — ring oss alltid först på 031-89 40 90. Utanför våra öppettider hänvisar vi till dygnet-runt-öppna djursjukhus i Göteborgsregionen som Blå Stjärnan eller Anicura Djursjukhus.',
      en: 'During regular opening hours (Mon-Fri 08:00-18:00) we accept urgent cases depending on availability — always call us first at +46 31 89 40 90. Outside opening hours, we refer to 24/7 emergency animal hospitals in Gothenburg such as Blå Stjärnan or Anicura.'
    }
  }
];

export const WHY_US_FEATURES = [
  {
    id: 'rooms',
    icon: 'Shield',
    title: {
      sv: 'Separata undersökningsrum',
      en: 'Separate Waiting & Exam Rooms'
    },
    desc: {
      sv: 'Egna lugna rum för hund, katt och exotiska djur minskar stress vid besöket avsevärt.',
      en: 'Dedicated calm zones for dogs, cats, and exotic animals significantly reduce stress.'
    }
  },
  {
    id: 'specialists',
    icon: 'Award',
    title: {
      sv: 'Europeisk specialistkompetens',
      en: 'European Master Cardiology & Eye Care'
    },
    desc: {
      sv: 'Ledande inom hjärtutredning (EKG/ultraljud), SKK-ögonlysning och exotiska djur i Västsverige.',
      en: 'Leading regional referral clinic for cardiology (ECG/Doppler), SKK eye exams, and exotic pets.'
    }
  },
  {
    id: 'pricing',
    icon: 'HeartHandshake',
    title: {
      sv: 'Fristående klinik & Tydliga priser',
      en: 'Independent Clinic & Honest Pricing'
    },
    desc: {
      sv: 'Vi är inte en del av ett stort riskkapitalägt bolag. Här får du personlig vård till rimliga, transparenta priser.',
      en: 'We are an independent clinic. Enjoy personal veterinary care with transparent, reasonable pricing.'
    }
  },
  {
    id: 'lab',
    icon: 'Microscope',
    title: {
      sv: 'Eget laboratorium & Snabba svar',
      en: 'In-House Laboratory & Instant Results'
    },
    desc: {
      sv: 'Blod-, urin- och cytologiprover analyseras direkt på kliniken medan du väntar i behandlingsrummet.',
      en: 'Blood, urine, and cytology tests are analyzed on-site while you are in the examination room.'
    }
  }
];
