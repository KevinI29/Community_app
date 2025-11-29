import { BusinessCard } from './BusinessCard';
import { Business } from '../data/businesses';

interface BusinessGridProps {
  businesses: Business[];
  onBusinessClick?: (business: Business) => void;
}

export function BusinessGrid({ businesses, onBusinessClick }: BusinessGridProps) {
  if (businesses.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 text-sm">No businesses found matching your criteria.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 pb-4">
      {businesses.map((business) => (
        <BusinessCard 
          key={business.id} 
          business={business}
          onClick={() => onBusinessClick?.(business)}
        />
      ))}
    </div>
  );
}