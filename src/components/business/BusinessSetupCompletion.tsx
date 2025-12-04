// src/components/business/BusinessSetupCompletion.tsx

import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Check, Loader2, Building, CheckCircle } from 'lucide-react';

interface BusinessSetupCompletionProps {
  onComplete: () => void;
  businessName: string;
  duration?: number;
}

const steps = [
  'Creating your business profile',
  'Setting up your location',
  'Publishing your listing',
  'Optimizing for local search',
];

export function BusinessSetupCompletion({ 
  onComplete, 
  businessName, 
  duration = 3500 
}: BusinessSetupCompletionProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    const stepDuration = duration / steps.length;

    const interval = setInterval(() => {
      setCurrentStep(prev => {
        const nextStep = prev + 1;
        
        setCompletedSteps(completed => [...completed, prev]);

        if (nextStep >= steps.length) {
          clearInterval(interval);
          setShowSuccess(true);
          setTimeout(onComplete, 1500);
          return prev;
        }
        
        return nextStep;
      });
    }, stepDuration);

    return () => clearInterval(interval);
  }, [duration, onComplete]);

  if (showSuccess) {
    return (
      <div className="fixed inset-0 bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 flex flex-col items-center justify-center z-50 px-4">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
          className="text-center"
        >
          <div className="bg-green-500 p-6 rounded-full mx-auto mb-6 w-fit">
            <CheckCircle className="w-16 h-16 text-white" />
          </div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-3xl font-medium text-gray-900 mb-2"
          >
            You're all set!
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-gray-600"
          >
            Your business is now live on Community
          </motion.p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 flex flex-col items-center justify-center z-50 px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="max-w-md w-full"
      >
        {/* Business Icon */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          className="mx-auto mb-8 bg-orange-600 p-6 rounded-3xl shadow-xl w-fit"
        >
          <Building className="w-12 h-12 text-white" />
        </motion.div>

        {/* Welcome Message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-center mb-12"
        >
          <h1 className="text-3xl font-medium text-gray-900 mb-2">
            Welcome, {businessName}!
          </h1>
          <p className="text-gray-600">
            Setting up your business profile
          </p>
        </motion.div>

        {/* Progress Steps */}
        <div className="space-y-4">
          {steps.map((step, index) => {
            const isCompleted = completedSteps.includes(index);
            const isCurrent = currentStep === index;

            return (
              <motion.div
                key={step}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + index * 0.1 }}
                className={`
                  flex items-center gap-4 p-4 rounded-xl transition-all
                  ${isCurrent ? 'bg-white shadow-lg' : 'bg-white/50'}
                `}
              >
                {/* Status Icon */}
                <div className={`
                  flex items-center justify-center w-8 h-8 rounded-full shrink-0
                  ${isCompleted ? 'bg-green-500' : isCurrent ? 'bg-orange-600' : 'bg-gray-200'}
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
                      <div className="w-1.5 h-1.5 bg-orange-600 rounded-full" />
                      <div className="w-1.5 h-1.5 bg-orange-600 rounded-full" />
                      <div className="w-1.5 h-1.5 bg-orange-600 rounded-full" />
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
          Getting everything ready for you...
        </motion.p>
      </motion.div>
    </div>
  );
}