import { Destination, Offer, Trip } from '../types';

const STORAGE_KEYS = {
  destinations: 'travel_destinations',
  offers: 'travel_offers',
  trips: 'travel_trips',
  admin: 'travel_admin'
};

// Enhanced default data with ratings, dates, and bilingual content
const defaultDestinations: Destination[] = [
  {
    id: '1',
    name: {
      en: 'Santorini',
      ar: 'سانتوريني'
    },
    country: {
      en: 'Greece',
      ar: 'اليونان'
    },
    description: {
      en: 'Experience the breathtaking sunsets and pristine white architecture of this iconic Greek island paradise.',
      ar: 'استمتع بغروب الشمس الخلاب والهندسة المعمارية البيضاء النقية لهذه الجنة اليونانية الأيقونية.'
    },
    image: 'https://images.pexels.com/photos/161815/santorini-greece-island-161815.jpeg?auto=compress&cs=tinysrgb&w=800',
    price: 1299,
    duration: '7 days',
    featured: true,
    rating: 4.8,
    reviewCount: 1247,
    createdAt: '2024-01-15T10:00:00Z',
    seoKeywords: {
      en: ['santorini', 'greece', 'island', 'sunset', 'vacation', 'mediterranean'],
      ar: ['سانتوريني', 'اليونان', 'جزيرة', 'غروب الشمس', 'عطلة', 'البحر المتوسط']
    }
  },
  {
    id: '2',
    name: {
      en: 'Machu Picchu',
      ar: 'ماتشو بيتشو'
    },
    country: {
      en: 'Peru',
      ar: 'بيرو'
    },
    description: {
      en: 'Discover the ancient Inca citadel high in the Andes Mountains, a UNESCO World Heritage site.',
      ar: 'اكتشف قلعة الإنكا القديمة عالياً في جبال الأنديز، موقع التراث العالمي لليونسكو.'
    },
    image: 'https://images.pexels.com/photos/259967/pexels-photo-259967.jpeg?auto=compress&cs=tinysrgb&w=800',
    price: 1899,
    duration: '10 days',
    featured: true,
    rating: 4.9,
    reviewCount: 892,
    createdAt: '2024-01-10T10:00:00Z',
    seoKeywords: {
      en: ['machu picchu', 'peru', 'inca', 'andes', 'unesco', 'heritage'],
      ar: ['ماتشو بيتشو', 'بيرو', 'الإنكا', 'الأنديز', 'يونسكو', 'تراث']
    }
  },
  {
    id: '3',
    name: {
      en: 'Maldives',
      ar: 'المالديف'
    },
    country: {
      en: 'Maldives',
      ar: 'المالديف'
    },
    description: {
      en: 'Relax in overwater bungalows surrounded by crystal-clear turquoise waters and pristine coral reefs.',
      ar: 'استرخ في بنغلات فوق الماء محاطة بمياه فيروزية صافية وشعاب مرجانية نقية.'
    },
    image: 'https://images.pexels.com/photos/1287460/pexels-photo-1287460.jpeg?auto=compress&cs=tinysrgb&w=800',
    price: 2499,
    duration: '5 days',
    featured: true,
    rating: 4.7,
    reviewCount: 1563,
    createdAt: '2024-01-20T10:00:00Z',
    seoKeywords: {
      en: ['maldives', 'overwater', 'bungalow', 'tropical', 'coral reef', 'luxury'],
      ar: ['المالديف', 'فوق الماء', 'بنغل', 'استوائي', 'شعاب مرجانية', 'فاخر']
    }
  },
  {
    id: '4',
    name: {
      en: 'Tokyo',
      ar: 'طوكيو'
    },
    country: {
      en: 'Japan',
      ar: 'اليابان'
    },
    description: {
      en: 'Immerse yourself in the perfect blend of traditional culture and cutting-edge technology.',
      ar: 'انغمس في المزيج المثالي من الثقافة التقليدية والتكنولوجيا المتطورة.'
    },
    image: 'https://images.pexels.com/photos/2506923/pexels-photo-2506923.jpeg?auto=compress&cs=tinysrgb&w=800',
    price: 1699,
    duration: '8 days',
    featured: false,
    rating: 4.6,
    reviewCount: 2341,
    createdAt: '2024-01-05T10:00:00Z',
    seoKeywords: {
      en: ['tokyo', 'japan', 'culture', 'technology', 'city', 'modern'],
      ar: ['طوكيو', 'اليابان', 'ثقافة', 'تكنولوجيا', 'مدينة', 'حديث']
    }
  }
];

const defaultOffers: Offer[] = [
  {
    id: '1',
    title: {
      en: 'Early Bird Special',
      ar: 'عرض الطائر المبكر'
    },
    description: {
      en: 'Book 3 months in advance and save big on your dream vacation to any European destination.',
      ar: 'احجز قبل 3 أشهر ووفر كثيراً في عطلة أحلامك إلى أي وجهة أوروبية.'
    },
    discount: 30,
    originalPrice: 1999,
    finalPrice: 1399,
    image: 'https://images.pexels.com/photos/1268855/pexels-photo-1268855.jpeg?auto=compress&cs=tinysrgb&w=800',
    validUntil: '2025-06-30',
    featured: true,
    rating: 4.5,
    reviewCount: 456,
    createdAt: '2024-01-25T10:00:00Z',
    seoKeywords: {
      en: ['early bird', 'discount', 'europe', 'advance booking', 'save'],
      ar: ['الطائر المبكر', 'خصم', 'أوروبا', 'حجز مسبق', 'وفر']
    }
  },
  {
    id: '2',
    title: {
      en: 'Honeymoon Package',
      ar: 'باقة شهر العسل'
    },
    description: {
      en: 'Romantic getaway packages for couples with exclusive perks and premium accommodations.',
      ar: 'باقات رومانسية للأزواج مع امتيازات حصرية وإقامة فاخرة.'
    },
    discount: 25,
    originalPrice: 2899,
    finalPrice: 2174,
    image: 'https://images.pexels.com/photos/1024960/pexels-photo-1024960.jpeg?auto=compress&cs=tinysrgb&w=800',
    validUntil: '2025-12-31',
    featured: true,
    rating: 4.8,
    reviewCount: 234,
    createdAt: '2024-01-22T10:00:00Z',
    seoKeywords: {
      en: ['honeymoon', 'romantic', 'couples', 'luxury', 'premium'],
      ar: ['شهر العسل', 'رومانسي', 'أزواج', 'فاخر', 'ممتاز']
    }
  }
];

const defaultTrips: Trip[] = [
  {
    id: '1',
    title: {
      en: 'Mediterranean Grand Tour',
      ar: 'جولة البحر المتوسط الكبرى'
    },
    description: {
      en: 'Experience the best of the Mediterranean with visits to Italy, Greece, and Spain.',
      ar: 'استمتع بأفضل ما في البحر المتوسط مع زيارات إلى إيطاليا واليونان وإسبانيا.'
    },
    destinations: ['Rome', 'Santorini', 'Barcelona'],
    price: 3299,
    duration: '14 days',
    image: 'https://images.pexels.com/photos/1010657/pexels-photo-1010657.jpeg?auto=compress&cs=tinysrgb&w=800',
    popular: true,
    rating: 4.9,
    reviewCount: 567,
    createdAt: '2024-01-18T10:00:00Z',
    included: {
      en: ['Flights', 'Hotels', 'Breakfast', 'Guided Tours', 'Airport Transfers'],
      ar: ['الطيران', 'الفنادق', 'الإفطار', 'الجولات المرشدة', 'نقل المطار']
    },
    seoKeywords: {
      en: ['mediterranean', 'italy', 'greece', 'spain', 'grand tour', 'multi-destination'],
      ar: ['البحر المتوسط', 'إيطاليا', 'اليونان', 'إسبانيا', 'جولة كبرى', 'متعدد الوجهات']
    }
  }
];

// Initialize storage with default data if not exists
export const initializeData = () => {
  if (!localStorage.getItem(STORAGE_KEYS.destinations)) {
    localStorage.setItem(STORAGE_KEYS.destinations, JSON.stringify(defaultDestinations));
  }
  if (!localStorage.getItem(STORAGE_KEYS.offers)) {
    localStorage.setItem(STORAGE_KEYS.offers, JSON.stringify(defaultOffers));
  }
  if (!localStorage.getItem(STORAGE_KEYS.trips)) {
    localStorage.setItem(STORAGE_KEYS.trips, JSON.stringify(defaultTrips));
  }
  if (!localStorage.getItem(STORAGE_KEYS.admin)) {
    localStorage.setItem(STORAGE_KEYS.admin, JSON.stringify({ password: btoa('admin123') }));
  }
};

// Data retrieval functions with sorting
export const getDestinations = (sortBy: 'rating' | 'newest' | 'name' = 'rating'): Destination[] => {
  const data = localStorage.getItem(STORAGE_KEYS.destinations);
  const destinations = data ? JSON.parse(data) : [];
  
  return destinations.sort((a: Destination, b: Destination) => {
    switch (sortBy) {
      case 'rating':
        return b.rating - a.rating;
      case 'newest':
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      case 'name':
        return a.name.en.localeCompare(b.name.en);
      default:
        return 0;
    }
  });
};

export const getOffers = (sortBy: 'rating' | 'newest' | 'discount' = 'rating'): Offer[] => {
  const data = localStorage.getItem(STORAGE_KEYS.offers);
  const offers = data ? JSON.parse(data) : [];
  
  return offers.sort((a: Offer, b: Offer) => {
    switch (sortBy) {
      case 'rating':
        return b.rating - a.rating;
      case 'newest':
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      case 'discount':
        return b.discount - a.discount;
      default:
        return 0;
    }
  });
};

export const getTrips = (sortBy: 'rating' | 'newest' | 'price' = 'rating'): Trip[] => {
  const data = localStorage.getItem(STORAGE_KEYS.trips);
  const trips = data ? JSON.parse(data) : [];
  
  return trips.sort((a: Trip, b: Trip) => {
    switch (sortBy) {
      case 'rating':
        return b.rating - a.rating;
      case 'newest':
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      case 'price':
        return a.price - b.price;
      default:
        return 0;
    }
  });
};

// Data update functions
export const saveDestinations = (destinations: Destination[]) => {
  localStorage.setItem(STORAGE_KEYS.destinations, JSON.stringify(destinations));
};

export const saveOffers = (offers: Offer[]) => {
  localStorage.setItem(STORAGE_KEYS.offers, JSON.stringify(offers));
};

export const saveTrips = (trips: Trip[]) => {
  localStorage.setItem(STORAGE_KEYS.trips, JSON.stringify(trips));
};

// Admin authentication
export const verifyAdminPassword = (password: string): boolean => {
  const adminData = localStorage.getItem(STORAGE_KEYS.admin);
  if (!adminData) return false;
  
  const { password: storedPassword } = JSON.parse(adminData);
  return btoa(password) === storedPassword;
};

export const updateAdminPassword = (newPassword: string) => {
  localStorage.setItem(STORAGE_KEYS.admin, JSON.stringify({ password: btoa(newPassword) }));
};

// SEO and structured data helpers
export const generateStructuredData = (type: 'destination' | 'offer' | 'trip', item: any) => {
  const baseUrl = window.location.origin;
  
  switch (type) {
    case 'destination':
      return {
        "@context": "https://schema.org",
        "@type": "TouristDestination",
        "name": item.name.en,
        "description": item.description.en,
        "image": item.image,
        "url": `${baseUrl}/destinations/${item.id}`,
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": item.rating,
          "reviewCount": item.reviewCount
        },
        "offers": {
          "@type": "Offer",
          "price": item.price,
          "priceCurrency": "USD"
        }
      };
    
    case 'offer':
      return {
        "@context": "https://schema.org",
        "@type": "Offer",
        "name": item.title.en,
        "description": item.description.en,
        "image": item.image,
        "price": item.finalPrice,
        "priceCurrency": "USD",
        "priceValidUntil": item.validUntil,
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": item.rating,
          "reviewCount": item.reviewCount
        }
      };
    
    case 'trip':
      return {
        "@context": "https://schema.org",
        "@type": "TouristTrip",
        "name": item.title.en,
        "description": item.description.en,
        "image": item.image,
        "offers": {
          "@type": "Offer",
          "price": item.price,
          "priceCurrency": "USD"
        },
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": item.rating,
          "reviewCount": item.reviewCount
        }
      };
    
    default:
      return {};
  }
};