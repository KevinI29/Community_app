// src/components/business/BusinessLocationSetup.tsx

import { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { MapPin, ArrowRight, ArrowLeft, Navigation, Building } from 'lucide-react';
import { UserLocation } from '../../types/userSetup';

interface BusinessLocationSetupProps {
  onNext: (location: UserLocation) => void;
  onBack: () => void;
  initialLocation?: UserLocation;
}

export function BusinessLocationSetup({ onNext, onBack, initialLocation }: BusinessLocationSetupProps) {
  const [address, setAddress] = useState(initialLocation?.address || '');
  const [city, setCity] = useState(initialLocation?.city || '');
  const [isLocating, setIsLocating] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!address.trim() || !city.trim()) {
      setError('Please enter your business location');
      return;
    }

    const location: UserLocation = {
      address: address.trim(),
      city: city.trim(),
      coordinates: undefined,
    };

    onNext(location);
  };

  const handleUseCurrentLocation = () => {
    setIsLocating(true);
    setError('');

    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser');
      setIsLocating(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setAddress('123 Business Street, Electronic City');
        setCity('Bangalore');
        setIsLocating(false);
        
        setTimeout(() => {
          onNext({
            address: '123 Business Street, Electronic City',
            city: 'Bangalore',
            coordinates: {
              lat: position.coords.latitude,
              lng: position.coords.longitude,
            },
          });
        }, 500);
      },
      (error) => {
        console.error('Geolocation error:', error);
        setError('Unable to get your location. Please enter manually.');
        setIsLocating(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      }
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 flex flex-col items-center justify-center px-4 py-8">
      {/* Progress Indicator */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md mb-8"
      >
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-gray-600">Step 3 of 4</span>
          <span className="text-sm text-gray-600">75%</span>
        </div>
        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: '50%' }}
            animate={{ width: '75%' }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-full bg-orange-600"
          />
        </div>
      </motion.div>

      {/* Main Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="w-full max-w-md"
      >
        <Card className="border-0 shadow-2xl">
          <CardHeader className="text-center pb-4">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
              className="mx-auto mb-4 bg-orange-100 p-4 rounded-full w-fit"
            >
              <MapPin className="w-8 h-8 text-orange-600" />
            </motion.div>
            <CardTitle className="text-2xl">Where is your business?</CardTitle>
            <CardDescription className="text-base">
              Help customers find your location easily
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-4">
            {/* Use Current Location Button */}
            <Button
              type="button"
              variant="outline"
              className="w-full h-12 text-base border-2"
              onClick={handleUseCurrentLocation}
              disabled={isLocating}
            >
              {isLocating ? (
                <>
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  >
                    <Navigation className="w-5 h-5 mr-2" />
                  </motion.div>
                  Locating...
                </>
              ) : (
                <>
                  <Navigation className="w-5 h-5 mr-2" />
                  Use Current Location
                </>
              )}
            </Button>

            {/* Divider */}
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-gray-300" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="bg-white px-4 text-gray-500">or enter manually</span>
              </div>
            </div>

            {/* Manual Entry Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="address">Business Address</Label>
                <div className="relative">
                  <Building className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                  <Input
                    id="address"
                    type="text"
                    placeholder="e.g., 123 Main Street, Electronic City"
                    value={address}
                    onChange={(e) => {
                      setAddress(e.target.value);
                      setError('');
                    }}
                    className="h-12 text-base pl-10"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="city">City</Label>
                <Input
                  id="city"
                  type="text"
                  placeholder="e.g., Bangalore"
                  value={city}
                  onChange={(e) => {
                    setCity(e.target.value);
                    setError('');
                  }}
                  className="h-12 text-base"
                />
              </div>

              {error && (
                <motion.p
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-sm text-red-600"
                >
                  {error}
                </motion.p>
              )}

              {/* Info Text */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                <p className="text-xs text-blue-800">
                  💡 <strong>Tip:</strong> A precise address helps customers find you easily and improves your visibility in local searches.
                </p>
              </div>

              {/* Navigation Buttons */}
              <div className="flex gap-3 pt-2">
                <Button
                  type="button"
                  variant="outline"
                  className="flex-1 h-12 text-base"
                  onClick={onBack}
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back
                </Button>
                <Button
                  type="submit"
                  className="flex-1 h-12 text-base bg-orange-600 hover:bg-orange-700"
                  disabled={!address.trim() || !city.trim()}
                >
                  Continue
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}