export type Language = 'sv' | 'en';

export type AnimalType = 'all' | 'dog' | 'cat' | 'exotic' | 'cardio' | 'dental';

export interface ServiceItem {
  id: string;
  title: Record<Language, string>;
  category: AnimalType;
  shortDesc: Record<Language, string>;
  fullDesc: Record<Language, string>;
  priceRange: Record<Language, string>;
  features: Record<Language, string[]>;
  iconName: string;
  isSpecialist?: boolean;
}

export interface TeamMember {
  id: string;
  name: string;
  role: Record<Language, string>;
  specialty: Record<Language, string>;
  bio: Record<Language, string>;
  image: string;
  credentials: string[];
}

export interface SymptomRule {
  id: string;
  animal: 'dog' | 'cat' | 'exotic';
  symptom: Record<Language, string>;
  urgency: 'emergency' | 'urgent' | 'routine';
  title: Record<Language, string>;
  advice: Record<Language, string>;
  actionText: Record<Language, string>;
}

export interface ReviewItem {
  id: string;
  author: string;
  pet: Record<Language, string>;
  rating: number;
  comment: Record<Language, string>;
  date: string;
  service: Record<Language, string>;
}

export interface FaqItem {
  id: string;
  question: Record<Language, string>;
  answer: Record<Language, string>;
  category: 'general' | 'booking' | 'insurance' | 'discount';
}

export interface BookingFormState {
  species: 'dog' | 'cat' | 'rabbit' | 'bird' | 'reptile' | '';
  serviceId: string;
  vetId: string;
  date: string;
  timeSlot: string;
  petName: string;
  petAge: string;
  ownerName: string;
  phone: string;
  email: string;
  notes: string;
  hasMecenatDiscount: boolean;
}
