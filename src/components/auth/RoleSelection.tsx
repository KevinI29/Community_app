// src/components/auth/RoleSelection.tsx

import { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Store, User, Briefcase, ArrowRight, Check } from 'lucide-react';

type UserRole = 'customer' | 'business';

interface RoleSelectionProps {
  onNext: (role: UserRole) => void;
}

const roles = [
  {
    id: 'customer' as const,
    title: 'Customer',
    description: 'Discover and explore local businesses',
    icon: User,
    color: 'blue',
    features: [
      'Find nearby businesses',
      'Read reviews and ratings',
      'Get personalized recommendations',
      'Save your favorites',
    ],
  },
  {
    id: 'business' as const,
    title: 'Business Owner',
    description: 'List and grow your business',
    icon: Briefcase,
    color: 'orange',
    features: [
      'Create business listing',
      'Reach more customers',
      'Manage your profile',
      'Track engagement',
    ],
  },
];

export function RoleSelection({ onNext }: RoleSelectionProps) {
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);

  const handleContinue = () => {
    if (selectedRole) {
      onNext(selectedRole);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex flex-col items-center justify-center px-4 py-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{
            type: "spring",
            stiffness: 200,
            damping: 15
          }}
          className="inline-block bg-primary p-4 rounded-2xl shadow-xl mb-4"
        >
          <Store className="w-10 h-10 text-white" />
        </motion.div>
        <h1 className="text-3xl font-medium text-gray-900 mb-2">
          Welcome to Community
        </h1>
        <p className="text-gray-600">
          How would you like to use the platform?
        </p>
      </motion.div>

      {/* Role Cards */}
      <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        {roles.map((role, index) => {
          const Icon = role.icon;
          const isSelected = selectedRole === role.id;

          return (
            <motion.button
              key={role.id}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + index * 0.1, duration: 0.5 }}
              onClick={() => setSelectedRole(role.id)}
              className="text-left"
            >
              <Card className={`
                relative border-2 transition-all duration-300 h-full
                ${isSelected 
                  ? 'border-primary bg-primary/5 shadow-xl scale-105' 
                  : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-lg'
                }
              `}>
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between mb-3">
                    <div className={`
                      p-3 rounded-xl
                      ${isSelected 
                        ? 'bg-primary/10' 
                        : role.color === 'blue' ? 'bg-blue-100' : 'bg-orange-100'
                      }
                    `}>
                      <Icon className={`
                        w-6 h-6
                        ${isSelected 
                          ? 'text-primary' 
                          : role.color === 'blue' ? 'text-blue-600' : 'text-orange-600'
                        }
                      `} />
                    </div>

                    {/* Check Icon */}
                    <motion.div
                      initial={false}
                      animate={{
                        scale: isSelected ? 1 : 0,
                        opacity: isSelected ? 1 : 0,
                      }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="bg-primary rounded-full p-1">
                        <Check className="w-4 h-4 text-white" />
                      </div>
                    </motion.div>
                  </div>

                  <CardTitle className={isSelected ? 'text-primary' : 'text-gray-900'}>
                    {role.title}
                  </CardTitle>
                  <CardDescription className="text-sm">
                    {role.description}
                  </CardDescription>
                </CardHeader>

                <CardContent>
                  <ul className="space-y-2">
                    {role.features.map((feature, idx) => (
                      <motion.li
                        key={idx}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 + idx * 0.05 }}
                        className="flex items-start gap-2 text-sm text-gray-600"
                      >
                        <Check className={`
                          w-4 h-4 shrink-0 mt-0.5
                          ${isSelected ? 'text-primary' : 'text-gray-400'}
                        `} />
                        <span>{feature}</span>
                      </motion.li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.button>
          );
        })}
      </div>

      {/* Continue Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="w-full max-w-md"
      >
        <Button
          onClick={handleContinue}
          disabled={!selectedRole}
          className="w-full h-12 text-base"
          size="lg"
        >
          Continue as {selectedRole === 'customer' ? 'Customer' : selectedRole === 'business' ? 'Business Owner' : '...'}
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      </motion.div>

      {/* Help Text */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="mt-6 text-xs text-gray-500 text-center"
      >
        You can change this later in settings
      </motion.p>
    </div>
  );
}