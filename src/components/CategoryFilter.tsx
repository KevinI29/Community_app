// src/types/userSetup.ts

export interface UserLocation {
  address: string;
  city: string;
  coordinates?: {
    lat: number;
    lng: number;
  };
}

export interface UserSetup {
  username: string;
  location: UserLocation;
  interests: string[]; // ['cafe', 'restaurant', 'bar', etc.]
  isOnboarded: boolean;
}

export interface OnboardingStep {
  id: number;
  title: string;
  description: string;
  completed: boolean;
}

// Initial state
export const initialUserSetup: UserSetup = {
  username: '',
  location: {
    address: '',
    city: '',
    coordinates: undefined,
  },
  interests: [],
  isOnboarded: false,
};

// Available interest categories
export const INTEREST_CATEGORIES = [
  { id: 'cafe', label: 'Cafes', icon: 'Coffee', description: 'Coffee shops and tea houses' },
  { id: 'restaurant', label: 'Restaurants', icon: 'UtensilsCrossed', description: 'Dining establishments' },
  { id: 'bar', label: 'Bars', icon: 'Wine', description: 'Pubs and cocktail bars' },
  { id: 'club', label: 'Clubs', icon: 'Music', description: 'Nightlife and entertainment' },
  { id: 'shop', label: 'Shops', icon: 'Store', description: 'Retail stores' },
  { id: 'supermarket', label: 'Supermarkets', icon: 'ShoppingCart', description: 'Grocery stores' },
] as const;

// Business Setup Types
export interface BusinessSetup {
  ownerName: string;
  businessName: string;
  businessType: string;
  location: UserLocation;
  description: string;
  hours: string;
  phone: string;
  website?: string;
  instagram?: string;
  priceRange?: string;
  amenities: string[];
  photos: string[];
  isVerified: boolean;
  isOnboarded: boolean;
}

export const initialBusinessSetup: BusinessSetup = {
  ownerName: '',
  businessName: '',
  businessType: '',
  location: {
    address: '',
    city: '',
    coordinates: undefined,
  },
  description: '',
  hours: '',
  phone: '',
  website: '',
  instagram: '',
  priceRange: '',
  amenities: [],
  photos: [],
  isVerified: false,
  isOnboarded: false,
};

// Business type categories
export const BUSINESS_TYPES = [
  { id: 'cafe', label: 'Cafe', icon: 'Coffee', description: 'Coffee shops and tea houses' },
  { id: 'restaurant', label: 'Restaurant', icon: 'UtensilsCrossed', description: 'Dining establishments' },
  { id: 'salon', label: 'Salon & Spa', icon: 'Scissors', description: 'Beauty and wellness' },
  { id: 'clinic', label: 'Clinic', icon: 'Stethoscope', description: 'Medical services' },
  { id: 'gym', label: 'Gym & Fitness', icon: 'Dumbbell', description: 'Fitness centers' },
  { id: 'shop', label: 'Retail Shop', icon: 'Store', description: 'General retail' },
  { id: 'bar', label: 'Bar & Pub', icon: 'Wine', description: 'Bars and pubs' },
  { id: 'service', label: 'Service Provider', icon: 'Wrench', description: 'Professional services' },
] as const;