import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { MapPin, Clock, Phone, Star } from 'lucide-react';
import { Business } from '../data/businesses';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { unsplashImage } from '../utils/unsplash';

interface BusinessCardProps {
  business: Business;
  onClick?: () => void;
}

const categoryColors = {
  cafe: 'bg-amber-100 text-amber-800 border-amber-300',
  restaurant: 'bg-rose-100 text-rose-800 border-rose-300',
  bar: 'bg-purple-100 text-purple-800 border-purple-300',
  club: 'bg-pink-100 text-pink-800 border-pink-300',
  shop: 'bg-blue-100 text-blue-800 border-blue-300',
  supermarket: 'bg-emerald-100 text-emerald-800 border-emerald-300'
};

const categoryLabels = {
  cafe: 'Cafe',
  restaurant: 'Restaurant',
  bar: 'Bar',
  club: 'Club',
  shop: 'Shop',
  supermarket: 'Supermarket'
};

export function BusinessCard({ business, onClick }: BusinessCardProps) {
  return (
    <Card 
      className="overflow-hidden shadow-sm border border-gray-200 bg-white cursor-pointer hover:shadow-md transition-shadow"
      onClick={onClick}
    >
      <div className="aspect-[16/10] w-full overflow-hidden bg-gray-100 relative">
        <ImageWithFallback
          src={unsplashImage(business.image)}
          alt={business.name}
          className="w-full h-full object-cover"
        />
      </div>
      
      <CardHeader className="pb-2 pt-3 px-3">
        <div className="flex items-start justify-between gap-2 mb-1">
          <CardTitle className="text-base">{business.name}</CardTitle>
          <Badge variant="outline" className={`${categoryColors[business.category]} text-xs`}>
            {categoryLabels[business.category]}
          </Badge>
        </div>
        <CardDescription className="text-xs">{business.description}</CardDescription>
      </CardHeader>
      
      <CardContent className="space-y-2 pt-0 px-3 pb-3">
        <div className="flex items-start gap-2 text-gray-600">
          <MapPin className="w-3.5 h-3.5 mt-0.5 flex-shrink-0 text-gray-500" />
          <span className="text-xs">{business.address}</span>
        </div>
        
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-gray-600">
            <Clock className="w-3.5 h-3.5 flex-shrink-0 text-gray-500" />
            <span className="text-xs">{business.hours}</span>
          </div>
          
          <div className="flex items-center gap-1.5 bg-amber-50 px-2 py-0.5 rounded-full">
            <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
            <span className="text-xs">{business.rating.toFixed(1)}</span>
          </div>
        </div>
        
        <div className="flex items-center gap-2 text-gray-600">
          <Phone className="w-3.5 h-3.5 flex-shrink-0 text-gray-500" />
          <span className="text-xs">{business.phone}</span>
        </div>
      </CardContent>
    </Card>
  );
}