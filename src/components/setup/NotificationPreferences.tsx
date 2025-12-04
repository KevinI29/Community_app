// src/components/setup/NotificationPreferences.tsx

import { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Switch } from '../ui/switch';
import { Bell, ArrowRight, ArrowLeft, Megaphone, Star, Tag } from 'lucide-react';

interface NotificationPreferencesProps {
  onNext: (preferences: NotificationSettings) => void;
  onBack: () => void;
  initialPreferences?: NotificationSettings;
}

export interface NotificationSettings {
  promotions: boolean;
  updates: boolean;
  recommendations: boolean;
}

const notificationOptions = [
  {
    id: 'promotions' as const,
    title: 'Promotions & Offers',
    description: 'Get notified about deals and special offers',
    icon: Tag,
    color: 'text-orange-600',
    bgColor: 'bg-orange-100',
  },
  {
    id: 'updates' as const,
    title: 'Business Updates',
    description: 'News from businesses you follow',
    icon: Megaphone,
    color: 'text-blue-600',
    bgColor: 'bg-blue-100',
  },
  {
    id: 'recommendations' as const,
    title: 'Personalized Recommendations',
    description: 'Discover new places based on your interests',
    icon: Star,
    color: 'text-purple-600',
    bgColor: 'bg-purple-100',
  },
];

export function NotificationPreferences({ onNext, onBack, initialPreferences }: NotificationPreferencesProps) {
  const [preferences, setPreferences] = useState<NotificationSettings>(
    initialPreferences || {
      promotions: true,
      updates: true,
      recommendations: true,
    }
  );

  const togglePreference = (key: keyof NotificationSettings) => {
    setPreferences(prev => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleContinue = () => {
    onNext(preferences);
  };

  const handleEnableAll = () => {
    setPreferences({
      promotions: true,
      updates: true,
      recommendations: true,
    });
  };

  const allEnabled = Object.values(preferences).every(val => val);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex flex-col items-center justify-center px-4 py-8">
      {/* Progress Indicator */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md mb-8"
      >
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-gray-600">Step 5 of 5</span>
          <span className="text-sm text-gray-600">100%</span>
        </div>
        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: '80%' }}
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
        className="w-full max-w-md"
      >
        <Card className="border-0 shadow-2xl">
          <CardHeader className="text-center pb-4">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
              className="mx-auto mb-4 bg-primary/10 p-4 rounded-full w-fit"
            >
              <Bell className="w-8 h-8 text-primary" />
            </motion.div>
            <CardTitle className="text-2xl">Stay updated</CardTitle>
            <CardDescription className="text-base">
              Choose what notifications you'd like to receive
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-6">
            {/* Notification Options */}
            <div className="space-y-4">
              {notificationOptions.map((option, index) => {
                const Icon = option.icon;
                const isEnabled = preferences[option.id];

                return (
                  <motion.div
                    key={option.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                  >
                    <button
                      onClick={() => togglePreference(option.id)}
                      className={`
                        w-full p-4 rounded-xl border-2 transition-all text-left
                        ${isEnabled 
                          ? 'border-primary bg-primary/5' 
                          : 'border-gray-200 bg-white hover:border-gray-300'
                        }
                      `}
                    >
                      <div className="flex items-start gap-3">
                        {/* Icon */}
                        <div className={`${option.bgColor} p-2.5 rounded-lg shrink-0`}>
                          <Icon className={`w-5 h-5 ${option.color}`} />
                        </div>

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          <h3 className={`font-medium mb-0.5 ${isEnabled ? 'text-primary' : 'text-gray-900'}`}>
                            {option.title}
                          </h3>
                          <p className="text-xs text-gray-600">
                            {option.description}
                          </p>
                        </div>

                        {/* Switch */}
                        <Switch
                          checked={isEnabled}
                          onCheckedChange={() => togglePreference(option.id)}
                          onClick={(e) => e.stopPropagation()}
                          className="shrink-0"
                        />
                      </div>
                    </button>
                  </motion.div>
                );
              })}
            </div>

            {/* Enable All Button */}
            {!allEnabled && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <Button
                  type="button"
                  variant="outline"
                  className="w-full"
                  onClick={handleEnableAll}
                >
                  Enable All Notifications
                </Button>
              </motion.div>
            )}

            {/* Info Text */}
            <p className="text-xs text-gray-500 text-center">
              You can change these settings anytime in your account
            </p>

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
                type="button"
                className="flex-1 h-12 text-base"
                onClick={handleContinue}
              >
                Continue
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>

            {/* Skip Option */}
            <div className="text-center">
              <button
                onClick={() => onNext({ promotions: false, updates: false, recommendations: false })}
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