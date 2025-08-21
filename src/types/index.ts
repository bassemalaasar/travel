export interface Destination {
  id: string;
  name: {
    en: string;
    ar: string;
  };
  country: {
    en: string;
    ar: string;
  };
  description: {
    en: string;
    ar: string;
  };
  image: string;
  imageWebP?: string;
  price: number;
  duration: string;
  featured: boolean;
  rating: number;
  reviewCount: number;
  createdAt: string;
  seoKeywords: {
    en: string[];
    ar: string[];
  };
}

export interface Offer {
  id: string;
  title: {
    en: string;
    ar: string;
  };
  description: {
    en: string;
    ar: string;
  };
  discount: number;
  originalPrice: number;
  finalPrice: number;
  image: string;
  imageWebP?: string;
  validUntil: string;
  featured: boolean;
  rating: number;
  reviewCount: number;
  createdAt: string;
  seoKeywords: {
    en: string[];
    ar: string[];
  };
}

export interface Trip {
  id: string;
  title: {
    en: string;
    ar: string;
  };
  description: {
    en: string;
    ar: string;
  };
  destinations: string[];
  price: number;
  duration: string;
  image: string;
  imageWebP?: string;
  popular: boolean;
  rating: number;
  reviewCount: number;
  createdAt: string;
  included: {
    en: string[];
    ar: string[];
  };
  seoKeywords: {
    en: string[];
    ar: string[];
  };
}

export interface ContactForm {
  name: string;
  email: string;
  phone: string;
  message: string;
  travelDate: string;
  destination: string;
}

export interface AdminCredentials {
  password: string;
}

export interface Language {
  code: 'en' | 'ar';
  name: string;
  nativeName: string;
  dir: 'ltr' | 'rtl';
}