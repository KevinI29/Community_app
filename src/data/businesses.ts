export interface Business {
  id: string;
  name: string;
  category: 'cafe' | 'restaurant' | 'bar' | 'club' | 'shop' | 'supermarket';
  description: string;
  address: string;
  hours: string;
  phone: string;
  rating: number;
  image: string;
}

export const businesses: Business[] = [
  {
    id: '1',
    name: 'The Daily Grind',
    category: 'cafe',
    description: 'Cozy neighborhood cafe serving artisan coffee and fresh pastries',
    address: '123 Main Street',
    hours: 'Mon-Fri: 7am-6pm, Sat-Sun: 8am-7pm',
    phone: '(555) 123-4567',
    rating: 4.5,
    image: 'coffee shop interior'
  },
  {
    id: '2',
    name: 'Bella Italia',
    category: 'restaurant',
    description: 'Authentic Italian cuisine with homemade pasta and wood-fired pizza',
    address: '456 Oak Avenue',
    hours: 'Daily: 11am-10pm',
    phone: '(555) 234-5678',
    rating: 4.8,
    image: 'italian restaurant'
  },
  {
    id: '3',
    name: 'The Hideaway Bar',
    category: 'bar',
    description: 'Craft cocktails and local beers in a relaxed atmosphere',
    address: '789 Pine Street',
    hours: 'Mon-Thu: 4pm-12am, Fri-Sat: 4pm-2am',
    phone: '(555) 345-6789',
    rating: 4.3,
    image: 'modern bar interior'
  },
  {
    id: '4',
    name: 'Pulse Nightclub',
    category: 'club',
    description: 'High-energy nightclub with live DJs and dance floor',
    address: '321 Downtown Boulevard',
    hours: 'Thu-Sat: 9pm-3am',
    phone: '(555) 456-7890',
    rating: 4.0,
    image: 'nightclub lights'
  },
  {
    id: '5',
    name: 'Urban Outfitters',
    category: 'shop',
    description: 'Trendy clothing, accessories, and home decor',
    address: '654 Fashion Lane',
    hours: 'Mon-Sat: 10am-8pm, Sun: 11am-6pm',
    phone: '(555) 567-8901',
    rating: 4.2,
    image: 'clothing store interior'
  },
  {
    id: '6',
    name: 'Fresh Market',
    category: 'supermarket',
    description: 'Local supermarket with fresh produce and organic options',
    address: '987 Market Road',
    hours: 'Daily: 7am-10pm',
    phone: '(555) 678-9012',
    rating: 4.6,
    image: 'supermarket produce'
  },
  {
    id: '7',
    name: 'Sunrise Cafe',
    category: 'cafe',
    description: 'Breakfast spot specializing in avocado toast and smoothie bowls',
    address: '159 Maple Drive',
    hours: 'Daily: 6am-3pm',
    phone: '(555) 789-0123',
    rating: 4.7,
    image: 'breakfast cafe'
  },
  {
    id: '8',
    name: 'Sushi Paradise',
    category: 'restaurant',
    description: 'Fresh sushi and Japanese cuisine with all-you-can-eat options',
    address: '753 Harbor Street',
    hours: 'Daily: 11:30am-9:30pm',
    phone: '(555) 890-1234',
    rating: 4.4,
    image: 'sushi restaurant'
  },
  {
    id: '9',
    name: 'The Craft House',
    category: 'bar',
    description: 'Sports bar with 20+ craft beers on tap and pub food',
    address: '852 Stadium Way',
    hours: 'Daily: 11am-1am',
    phone: '(555) 901-2345',
    rating: 4.1,
    image: 'sports bar'
  },
  {
    id: '10',
    name: 'Tech Haven',
    category: 'shop',
    description: 'Electronics and gadgets store with expert staff',
    address: '369 Innovation Street',
    hours: 'Mon-Sat: 9am-7pm, Sun: 10am-5pm',
    phone: '(555) 012-3456',
    rating: 4.5,
    image: 'electronics store'
  },
  {
    id: '11',
    name: 'Green Valley Grocers',
    category: 'supermarket',
    description: 'Organic grocery store with local farm partnerships',
    address: '147 Valley Road',
    hours: 'Daily: 8am-9pm',
    phone: '(555) 123-9876',
    rating: 4.8,
    image: 'organic grocery store'
  },
  {
    id: '12',
    name: 'The Book Nook',
    category: 'shop',
    description: 'Independent bookstore with cozy reading corners and events',
    address: '258 Library Lane',
    hours: 'Mon-Sat: 9am-8pm, Sun: 10am-6pm',
    phone: '(555) 234-8765',
    rating: 4.9,
    image: 'bookstore interior'
  }
];
