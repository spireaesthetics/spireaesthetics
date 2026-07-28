export type NavView = 'home' | 'about' | 'book' | 'contact' | 'join';

export interface ServiceDetail {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  duration: string;
  recovery: string;
  resultsLast: string;
  priceFrom: string;
  externalUrl: string;
  procedureSteps: { title: string; desc: string }[];
  suitableFor: string[];
  benefits: string[];
  medicalNote?: string;
}

export interface Testimonial {
  id: string;
  author: string;
  location: string;
  rating: number;
  treatment: string;
  date: string;
  verified: boolean;
  quote: string;
  fullStory: string;
  avatarSeed: string;
}

export interface FaqItem {
  id: string;
  category: 'general' | 'actinic' | 'agespots' | 'skintightening' | 'booking';
  question: string;
  answer: string;
}

export interface CareerRole {
  id: string;
  title: string;
  location: string;
  type: string;
  department: string;
  summary: string;
  requirements: string[];
}

export interface ClinicLocation {
  name: string;
  address: string;
  city: string;
  postcode: string;
  phone: string;
  email: string;
  hours: string;
}
