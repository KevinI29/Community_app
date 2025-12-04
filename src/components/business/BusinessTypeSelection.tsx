// src/components/business/BusinessTypeSelection.tsx

import { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { 
  ArrowRight, ArrowLeft, Check, Coffee, UtensilsCrossed, 
  Scissors, Stethoscope, Dumbbell, Store, Wine, Wrench 
} from 'lucide-react';
import { BUSINESS_TYPES } from '../../types/userSetup';

interface BusinessTypeSelectionProps {
  onNext: (businessType: string) => void;
  onBack: () => void;
  initialType?: string;
}

const iconMap = {
  Coffee,
  UtensilsCrossed,
  Scissors,
  Stethoscope,
  Dumbbell,
  Store,
  Wine,
  Wrench,
};

export function BusinessTypeSelection({ onNext, onBack, initialType }: BusinessTypeSelectionProps) {
  const [selectedType, setSelectedType] = useState<string>(initialType || '');

  const handleContinue = () => {
    if (selectedType) {
      onNext(selectedType);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 flex flex-col items-center justify-center px-4 py-8">
      {/* Progress Indicator */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-2xl mb-8"
      >
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-gray-600">Step 2 of 4</span>
          <span className="text-sm text-gray-600">50%</span>
        </div>
        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: '25%' }}
            animate={{ width: '50%' }}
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
        className="w-full max-w-2xl"
      >
        <Card className="border-0 shadow-2xl">
          <CardHeader className="text-center pb-6">
            <CardTitle className="text-2xl">What type of business do you have?</CardTitle>
            <CardDescription className="text-base">
              Select the category that best describes your business
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-6">
            {/* Business Type Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {BUSINESS_TYPES.map((type, index) => {
                const Icon = iconMap[type.icon as keyof typeof iconMap];
                const isSelected = selectedType === type.id;

                return (
                  <motion.button
                    key={type.id}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 + index * 0.05 }}
                    onClick={() => setSelectedType(type.id)}
                    className={`
                      relative p-4 rounded-xl border-2 transition-all text-center
                      ${isSelected 
                        ? 'border-orange-600 bg-orange-50 shadow-lg scale-105' 
                        : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-md'
                      }
                    `}
                  >
                    {/* Icon */}
                    <div className={`
                      mx-auto p-3 rounded-xl mb-2
                      ${isSelected ? 'bg-orange-100' : 'bg-gray-100'}
                    `}>
                      <Icon className={`w-6 h-6 ${isSelected ? 'text-orange-600' : 'text-gray-600'}`} />
                    </div>

                    {/* Label */}
                    <h3 className={`text-sm font-medium mb-1 ${isSelected ? 'text-orange-600' : 'text-gray-900'}`}>
                      {type.label}
                    </h3>
                    <p className="text-xs text-gray-600">
                      {type.description}
                    </p>

                    {/* Check Icon */}
                    <motion.div
                      initial={false}
                      animate={{
                        scale: isSelected ? 1 : 0,
                        opacity: isSelected ? 1 : 0,
                      }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-2 right-2"
                    >
                      <div className="bg-orange-600 rounded-full p-0.5">
                        <Check className="w-3 h-3 text-white" />
                      </div>
                    </motion.div>
                  </motion.button>
                );
              })}
            </div>

            {/* Navigation Buttons */}
            <div className="flex gap-3 pt-4">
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
                type="button"
                className="flex-1 h-12 text-base bg-orange-600 hover:bg-orange-700"
                onClick={handleContinue}
                disabled={!selectedType}
              >
                Continue
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}