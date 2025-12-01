// src/components/setup/InterestsSetup.tsx

import { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { ArrowRight, ArrowLeft, Coffee, UtensilsCrossed, Wine, Music, Store, ShoppingCart, Check } from 'lucide-react';
import { INTEREST_CATEGORIES } from '../../types/userSetup';

interface InterestsSetupProps {
  onNext: (interests: string[]) => void;
  onBack: () => void;
  initialInterests?: string[];
}

const iconMap = {
  Coffee,
  UtensilsCrossed,
  Wine,
  Music,
  Store,
  ShoppingCart,
};

export function InterestsSetup({ onNext, onBack, initialInterests = [] }: InterestsSetupProps) {
  const [selectedInterests, setSelectedInterests] = useState<string[]>(initialInterests);

  const toggleInterest = (interestId: string) => {
    setSelectedInterests(prev =>
      prev.includes(interestId)
        ? prev.filter(id => id !== interestId)
        : [...prev, interestId]
    );
  };

  const handleSubmit = () => {
    onNext(selectedInterests);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex flex-col items-center justify-center px-4 py-8">
      {/* Progress Indicator */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-2xl mb-8"
      >
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-gray-600">Step 3 of 3</span>
          <span className="text-sm text-gray-600">100%</span>
        </div>
        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: '66%' }}
            animate={{ width: '100%' }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-full bg-primary"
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
            <CardTitle className="text-2xl">How do you want to use Community?</CardTitle>
            <CardDescription className="text-base">
              Select the types of places you're interested in. You can always change this later.
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-6">
            {/* Interest Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {INTEREST_CATEGORIES.map((category, index) => {
                const Icon = iconMap[category.icon as keyof typeof iconMap];
                const isSelected = selectedInterests.includes(category.id);

                return (
                  <motion.button
                    key={category.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    onClick={() => toggleInterest(category.id)}
                    className={`
                      relative p-4 rounded-xl border-2 transition-all text-left
                      ${isSelected 
                        ? 'border-primary bg-primary/5 shadow-md' 
                        : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm'
                      }
                    `}
                  >
                    <div className="flex items-start gap-3">
                      {/* Icon */}
                      <div className={`
                        p-2.5 rounded-lg shrink-0
                        ${isSelected ? 'bg-primary/10' : 'bg-gray-100'}
                      `}>
                        <Icon className={`w-5 h-5 ${isSelected ? 'text-primary' : 'text-gray-600'}`} />
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <h3 className={`font-medium mb-0.5 ${isSelected ? 'text-primary' : 'text-gray-900'}`}>
                          {category.label}
                        </h3>
                        <p className="text-xs text-gray-600">
                          {category.description}
                        </p>
                      </div>

                      {/* Check Icon */}
                      <motion.div
                        initial={false}
                        animate={{
                          scale: isSelected ? 1 : 0,
                          opacity: isSelected ? 1 : 0,
                        }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-3 right-3"
                      >
                        <div className="bg-primary rounded-full p-0.5">
                          <Check className="w-4 h-4 text-white" />
                        </div>
                      </motion.div>
                    </div>
                  </motion.button>
                );
              })}
            </div>

            {/* Selected Count */}
            {selectedInterests.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center"
              >
                <p className="text-sm text-gray-600">
                  {selectedInterests.length} {selectedInterests.length === 1 ? 'category' : 'categories'} selected
                </p>
              </motion.div>
            )}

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
                className="flex-1 h-12 text-base"
                onClick={handleSubmit}
                disabled={selectedInterests.length === 0}
              >
                Continue
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>

            {/* Skip Option */}
            <div className="text-center pt-2">
              <button
                onClick={() => onNext([])}
                className="text-sm text-gray-600 hover:text-gray-900 underline"
              >
                Skip for now
              </button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}