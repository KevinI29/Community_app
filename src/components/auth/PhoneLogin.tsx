// src/components/auth/PhoneLogin.tsx

import { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Store, Phone, ArrowRight } from 'lucide-react';

interface PhoneLoginProps {
  onNext: (phoneNumber: string) => void;
}

export function PhoneLogin({ onNext }: PhoneLoginProps) {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [error, setError] = useState('');

  const validatePhoneNumber = (phone: string): boolean => {
    // Indian phone number validation (10 digits)
    const phoneRegex = /^[6-9]\d{9}$/;
    return phoneRegex.test(phone);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const cleanPhone = phoneNumber.replace(/\s+/g, '');
    
    if (!cleanPhone) {
      setError('Please enter your phone number');
      return;
    }
    
    if (!validatePhoneNumber(cleanPhone)) {
      setError('Please enter a valid 10-digit phone number');
      return;
    }

    setError('');
    onNext(cleanPhone);
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, ''); // Only digits
    if (value.length <= 10) {
      setPhoneNumber(value);
      setError('');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex flex-col items-center justify-center px-4 py-8">
      {/* Animated Logo */}
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{
          type: "spring",
          stiffness: 200,
          damping: 15
        }}
        className="mb-8"
      >
        <div className="bg-primary p-6 rounded-3xl shadow-xl">
          <Store className="w-16 h-16 text-white" />
        </div>
      </motion.div>

      {/* Main Card */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="w-full max-w-md"
      >
        <Card className="border-0 shadow-2xl">
          <CardHeader className="text-center pb-4">
            <CardTitle className="text-3xl mb-2">Welcome to Community</CardTitle>
            <CardDescription className="text-base">
              Enter your phone number to get started
            </CardDescription>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Phone Number Input */}
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <div className="relative">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 flex items-center gap-2 text-gray-500">
                    <Phone className="w-4 h-4" />
                    <span className="text-sm">+91</span>
                  </div>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="9876543210"
                    value={phoneNumber}
                    onChange={handlePhoneChange}
                    className={`h-12 text-base pl-20 ${error ? 'border-red-500' : ''}`}
                    autoFocus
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
                <p className="text-xs text-gray-500">
                  We'll send you a verification code
                </p>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                className="w-full h-12 text-base"
                disabled={phoneNumber.length !== 10}
              >
                Continue
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>

              {/* Terms */}
              <p className="text-xs text-center text-gray-500">
                By continuing, you agree to our{' '}
                <button type="button" className="text-primary hover:underline">
                  Terms of Service
                </button>
                {' '}and{' '}
                <button type="button" className="text-primary hover:underline">
                  Privacy Policy
                </button>
              </p>
            </form>
          </CardContent>
        </Card>
      </motion.div>

      {/* Footer */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-8 text-sm text-gray-600"
      >
        Discover local businesses near you
      </motion.p>
    </div>
  );
}