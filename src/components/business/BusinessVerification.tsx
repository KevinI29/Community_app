// src/components/business/BusinessVerification.tsx

import { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Building2, User, ArrowRight } from 'lucide-react';

interface BusinessVerificationProps {
  onNext: (data: { ownerName: string; businessName: string }) => void;
  initialData?: { ownerName: string; businessName: string };
}

export function BusinessVerification({ onNext, initialData }: BusinessVerificationProps) {
  const [ownerName, setOwnerName] = useState(initialData?.ownerName || '');
  const [businessName, setBusinessName] = useState(initialData?.businessName || '');
  const [errors, setErrors] = useState({ ownerName: '', businessName: '' });

  const validateForm = () => {
    const newErrors = { ownerName: '', businessName: '' };
    let isValid = true;

    if (!ownerName.trim()) {
      newErrors.ownerName = 'Please enter your name';
      isValid = false;
    } else if (ownerName.trim().length < 2) {
      newErrors.ownerName = 'Name must be at least 2 characters';
      isValid = false;
    }

    if (!businessName.trim()) {
      newErrors.businessName = 'Please enter your business name';
      isValid = false;
    } else if (businessName.trim().length < 2) {
      newErrors.businessName = 'Business name must be at least 2 characters';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      onNext({
        ownerName: ownerName.trim(),
        businessName: businessName.trim(),
      });
    }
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
          <span className="text-sm text-gray-600">Step 1 of 4</span>
          <span className="text-sm text-gray-600">25%</span>
        </div>
        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: '25%' }}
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
              <Building2 className="w-8 h-8 text-orange-600" />
            </motion.div>
            <CardTitle className="text-2xl">Business Information</CardTitle>
            <CardDescription className="text-base">
              Let's start with the basics
            </CardDescription>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Owner Name */}
              <div className="space-y-2">
                <Label htmlFor="ownerName">Your Name</Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                  <Input
                    id="ownerName"
                    type="text"
                    placeholder="Enter your full name"
                    value={ownerName}
                    onChange={(e) => {
                      setOwnerName(e.target.value);
                      setErrors(prev => ({ ...prev, ownerName: '' }));
                    }}
                    className={`h-12 text-base pl-10 ${errors.ownerName ? 'border-red-500' : ''}`}
                    autoFocus
                  />
                </div>
                {errors.ownerName && (
                  <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-sm text-red-600"
                  >
                    {errors.ownerName}
                  </motion.p>
                )}
              </div>

              {/* Business Name */}
              <div className="space-y-2">
                <Label htmlFor="businessName">Business Name</Label>
                <div className="relative">
                  <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                  <Input
                    id="businessName"
                    type="text"
                    placeholder="Enter your business name"
                    value={businessName}
                    onChange={(e) => {
                      setBusinessName(e.target.value);
                      setErrors(prev => ({ ...prev, businessName: '' }));
                    }}
                    className={`h-12 text-base pl-10 ${errors.businessName ? 'border-red-500' : ''}`}
                  />
                </div>
                {errors.businessName && (
                  <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-sm text-red-600"
                  >
                    {errors.businessName}
                  </motion.p>
                )}
                <p className="text-xs text-gray-500">
                  This will be displayed to customers
                </p>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                className="w-full h-12 text-base bg-orange-600 hover:bg-orange-700"
                disabled={!ownerName.trim() || !businessName.trim()}
              >
                Continue
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </form>
          </CardContent>
        </Card>
      </motion.div>

      {/* Help Text */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="mt-6 text-sm text-gray-600 text-center max-w-md"
      >
        We'll use this information to verify your business ownership
      </motion.p>
    </div>
  );
}