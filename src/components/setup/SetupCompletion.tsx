// src/components/setup/SetupCompletion.tsx

import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Check, Loader2 } from 'lucide-react';

interface SetupCompletionProps {
  onComplete: () => void;
  username: string;
  duration?: number;
}

const steps = [
  'Creating your profile',
  'Setting up your location',
  'Personalizing your experience',
  'Finding local businesses',
];

export function SetupCompletion({ onComplete, username, duration = 3000 }: SetupCompletionProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);

  useEffect(() => {
    const stepDuration = duration / steps.length;

    const interval = setInterval(() => {
      setCurrentStep(prev => {
        const nextStep = prev + 1;
        
        // Mark current step as completed
        setCompletedSteps(completed => [...completed, prev]);

        if (nextStep >= steps.length) {
          clearInterval(interval);
          setTimeout(onComplete, 800);
          return prev;
        }
        
        return nextStep;
      });
    }, stepDuration);

    return () => clearInterval(interval);
  }, [duration, onComplete]);

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex flex-col items-center justify-center z-50 px-4">
      {/* Main Content */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="max-w-md w-full"
      >
        {/* Welcome Message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-center mb-12"
        >
          <h1 className="text-3xl font-medium text-gray-900 mb-2">
            Welcome, {username}!
          </h1>
          <p className="text-gray-600">
            We're setting up your personalized experience
          </p>
        </motion.div>

        {/* Progress Steps */}
        <div className="space-y-4">
          {steps.map((step, index) => {
            const isCompleted = completedSteps.includes(index);
            const isCurrent = currentStep === index;
            const isPending = index > currentStep;

            return (
              <motion.div
                key={step}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                className={`
                  flex items-center gap-4 p-4 rounded-xl transition-all
                  ${isCurrent ? 'bg-white shadow-md' : 'bg-white/50'}
                `}
              >
                {/* Status Icon */}
                <div className={`
                  flex items-center justify-center w-8 h-8 rounded-full shrink-0
                  ${isCompleted ? 'bg-green-500' : isCurrent ? 'bg-primary' : 'bg-gray-200'}
                `}>
                  {isCompleted ? (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 200 }}
                    >
                      <Check className="w-5 h-5 text-white" />
                    </motion.div>
                  ) : isCurrent ? (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    >
                      <Loader2 className="w-5 h-5 text-white" />
                    </motion.div>
                  ) : (
                    <div className="w-2 h-2 bg-gray-400 rounded-full" />
                  )}
                </div>

                {/* Step Text */}
                <span className={`
                  text-sm font-medium
                  ${isCompleted || isCurrent ? 'text-gray-900' : 'text-gray-500'}
                `}>
                  {step}
                </span>

                {/* Animation for current step */}
                {isCurrent && (
                  <motion.div
                    className="ml-auto"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: [0, 1, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <div className="flex gap-1">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                      <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                      <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                    </div>
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Message */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-center text-sm text-gray-600 mt-8"
        >
          This will only take a moment...
        </motion.p>
      </motion.div>
    </div>
  );
}