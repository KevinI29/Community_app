export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  businessName: string;
  category: 'opening' | 'special' | 'promotion';
  image: string;
}

export const events: Event[] = [
  {
    id: '1',
    title: 'Grand Opening - The Hideaway Bar',
    description: 'Join us for our grand opening celebration with live music and special drink prices!',
    date: 'November 30, 2025',
    businessName: 'The Hideaway Bar',
    category: 'opening',
    image: 'bar opening celebration'
  },
  {
    id: '2',
    title: 'New Restaurant Alert - Bella Italia Expansion',
    description: 'Bella Italia is opening a second location downtown. First 100 customers get 50% off!',
    date: 'December 5, 2025',
    businessName: 'Bella Italia',
    category: 'opening',
    image: 'restaurant grand opening'
  },
  {
    id: '3',
    title: 'Special Event - Wine Tasting Night',
    description: 'Experience premium wines from local vineyards at The Craft House this Friday',
    date: 'November 28, 2025',
    businessName: 'The Craft House',
    category: 'special',
    image: 'wine tasting event'
  },
  {
    id: '4',
    title: 'Fresh Market Anniversary Sale',
    description: '20% off all organic products to celebrate our 5th anniversary!',
    date: 'December 1-7, 2025',
    businessName: 'Fresh Market',
    category: 'promotion',
    image: 'supermarket sale'
  }
];
