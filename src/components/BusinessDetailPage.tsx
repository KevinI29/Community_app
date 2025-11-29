import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Separator } from './ui/separator';
import { Badge } from './ui/badge';
import { ArrowLeft, Star, Phone, Clock, MapPin, Mail, Globe, Share2, Heart } from 'lucide-react';
import { Business } from '../data/businesses';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface BusinessDetailPageProps {
  business: Business;
  onBack?: () => void;
}

export function BusinessDetailPage({ business, onBack }: BusinessDetailPageProps) {
  const categoryColors = {
    cafe: 'bg-amber-100 text-amber-800',
    restaurant: 'bg-orange-100 text-orange-800',
    bar: 'bg-purple-100 text-purple-800',
    club: 'bg-pink-100 text-pink-800',
    shop: 'bg-blue-100 text-blue-800',
    supermarket: 'bg-green-100 text-green-800',
  };

  const handleCall = () => {
    window.location.href = `tel:${business.phone}`;
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: business.name,
        text: business.description,
        url: window.location.href,
      });
    } else {
      alert('Share functionality not supported');
    }
  };

  const handleFavorite = () => {
    alert('Added to favorites!');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header with Image */}
      <div className="relative">
        <div className="relative h-64 bg-gray-200">
          <ImageWithFallback
            src={business.image}
            alt={business.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        </div>
        
        {/* Back Button */}
        <Button
          size="icon"
          variant="ghost"
          className="absolute top-4 left-4 rounded-full w-10 h-10 bg-white/90 backdrop-blur-sm hover:bg-white shadow-md"
          onClick={onBack}
        >
          <ArrowLeft className="w-5 h-5 text-gray-900" />
        </Button>

        {/* Action Buttons */}
        <div className="absolute top-4 right-4 flex gap-2">
          <Button
            size="icon"
            variant="ghost"
            className="rounded-full w-10 h-10 bg-white/90 backdrop-blur-sm hover:bg-white shadow-md"
            onClick={handleShare}
          >
            <Share2 className="w-4 h-4 text-gray-900" />
          </Button>
          <Button
            size="icon"
            variant="ghost"
            className="rounded-full w-10 h-10 bg-white/90 backdrop-blur-sm hover:bg-white shadow-md"
            onClick={handleFavorite}
          >
            <Heart className="w-4 h-4 text-gray-900" />
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <main className="px-4 -mt-6 pb-8 space-y-4">
        {/* Business Info Card */}
        <Card className="border-gray-200 shadow-lg">
          <CardContent className="pt-6 space-y-4">
            {/* Title and Category */}
            <div className="space-y-2">
              <div className="flex items-start justify-between gap-2">
                <h1 className="text-2xl text-gray-900 flex-1">{business.name}</h1>
                <Badge className={categoryColors[business.category]}>
                  {business.category}
                </Badge>
              </div>
              
              {/* Rating */}
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-gray-900">{business.rating}</span>
                </div>
                <span className="text-sm text-gray-500">·</span>
                <span className="text-sm text-gray-600">128 reviews</span>
              </div>
            </div>

            <Separator />

            {/* Description */}
            <div>
              <h2 className="text-sm text-gray-500 mb-2">About</h2>
              <p className="text-gray-700 leading-relaxed">{business.description}</p>
            </div>
          </CardContent>
        </Card>

        {/* Contact Information */}
        <Card className="border-gray-200 shadow-sm">
          <CardContent className="pt-6 space-y-4">
            <h2 className="text-base text-gray-900">Contact Information</h2>
            
            <div className="space-y-3">
              <button 
                className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors text-left"
                onClick={handleCall}
              >
                <div className="bg-primary/10 p-2 rounded-full">
                  <Phone className="w-4 h-4 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-xs text-gray-500">Phone</p>
                  <p className="text-gray-900">{business.phone}</p>
                </div>
              </button>

              <Separator />

              <div className="flex items-center gap-3 p-3">
                <div className="bg-primary/10 p-2 rounded-full">
                  <Mail className="w-4 h-4 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-xs text-gray-500">Email</p>
                  <p className="text-gray-900">contact@{business.name.toLowerCase().replace(/\s+/g, '')}.com</p>
                </div>
              </div>

              <Separator />

              <div className="flex items-center gap-3 p-3">
                <div className="bg-primary/10 p-2 rounded-full">
                  <Globe className="w-4 h-4 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-xs text-gray-500">Website</p>
                  <p className="text-primary">www.{business.name.toLowerCase().replace(/\s+/g, '')}.com</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Location & Hours */}
        <Card className="border-gray-200 shadow-sm">
          <CardContent className="pt-6 space-y-4">
            <h2 className="text-base text-gray-900">Location & Hours</h2>
            
            <div className="space-y-3">
              <div className="flex items-start gap-3 p-3">
                <div className="bg-primary/10 p-2 rounded-full">
                  <MapPin className="w-4 h-4 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-xs text-gray-500">Address</p>
                  <p className="text-gray-900">{business.address}</p>
                  <p className="text-sm text-gray-600">Electronic City, Phase 1</p>
                </div>
              </div>

              <Separator />

              <div className="flex items-start gap-3 p-3">
                <div className="bg-primary/10 p-2 rounded-full">
                  <Clock className="w-4 h-4 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-xs text-gray-500">Hours</p>
                  <p className="text-gray-900">{business.hours}</p>
                  <p className="text-sm text-green-600">Open now</p>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="w-full h-40 bg-gray-200 rounded-lg flex items-center justify-center">
              <div className="text-center text-gray-500">
                <MapPin className="w-8 h-8 mx-auto mb-2" />
                <p className="text-sm">Map View</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Call to Action */}
        <div className="flex gap-3 sticky bottom-4 pt-2">
          <Button 
            variant="outline" 
            className="flex-1"
            onClick={() => window.location.href = `https://maps.google.com/?q=${encodeURIComponent(business.address)}`}
          >
            <MapPin className="w-4 h-4 mr-2" />
            Directions
          </Button>
          <Button 
            className="flex-1 bg-primary hover:bg-primary/90"
            onClick={handleCall}
          >
            <Phone className="w-4 h-4 mr-2" />
            Call Now
          </Button>
        </div>
      </main>
    </div>
  );
}
