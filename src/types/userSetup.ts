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