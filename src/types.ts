export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
  priceEstimate?: string;
  benefits: string[];
}

export interface DentistProfile {
  id: string;
  name: string;
  role: string;
  qualifications: string;
  experience: string;
  introduction: string;
  quote: string;
  imageUrl: string;
  specialties: string[];
}

export interface TestimonialItem {
  id: string;
  name: string;
  location: string;
  rating: number;
  treatment: string;
  review: string;
  date: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'clinic' | 'treatment' | 'equipment' | 'smiles';
  imageUrl: string;
}

export interface PricingItem {
  category: string;
  treatments: {
    name: string;
    price: string;
    isPopular?: boolean;
    note?: string;
  }[];
}
