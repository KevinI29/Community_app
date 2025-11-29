import { Button } from './ui/button';
import { Coffee, UtensilsCrossed, Wine, Music, Store, ShoppingCart } from 'lucide-react';

interface CategoryFilterProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

const categories = [
  { id: 'all', label: 'All', icon: null },
  { id: 'cafe', label: 'Cafes', icon: Coffee },
  { id: 'restaurant', label: 'Restaurants', icon: UtensilsCrossed },
  { id: 'bar', label: 'Bars', icon: Wine },
  { id: 'club', label: 'Clubs', icon: Music },
  { id: 'shop', label: 'Shops', icon: Store },
  { id: 'supermarket', label: 'Supermarkets', icon: ShoppingCart }
];

export function CategoryFilter({ selectedCategory, onCategoryChange }: CategoryFilterProps) {
  return (
    <div className="overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
      <div className="flex gap-2 min-w-max">
        {categories.map((category) => {
          const Icon = category.icon;
          const isSelected = selectedCategory === category.id;
          
          return (
            <Button
              key={category.id}
              variant={isSelected ? 'default' : 'outline'}
              size="sm"
              onClick={() => onCategoryChange(category.id)}
              className={`gap-1.5 rounded-full px-4 py-2 transition-all whitespace-nowrap ${
                isSelected 
                  ? 'bg-primary text-white hover:bg-primary/90 shadow-sm border-0' 
                  : 'border-2 border-gray-200 hover:border-gray-300 hover:bg-gray-50'
              }`}
            >
              {Icon && <Icon className="w-4 h-4" />}
              <span className="text-sm">{category.label}</span>
            </Button>
          );
        })
        }
      </div>
    </div>
  );
}