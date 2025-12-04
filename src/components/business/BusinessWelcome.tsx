// src/components/business/BusinessWelcome.tsx

import { motion } from 'motion/react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Briefcase, Users, TrendingUp, MapPin, Star, ArrowRight } from 'lucide-react';

interface BusinessWelcomeProps {
  onNext: () => void;
}

const benefits = [
  {
    icon: Users,
    title: 'Reach More Customers',
    description: 'Connect with thousands of potential customers in your area',
    color: 'text-blue-600',
    bgColor: 'bg-blue-100',
  },
  {
    icon: MapPin,
    title: 'Easy to Find',
    description: 'Appear in local searches and get discovered by nearby users',
    color: 'text-green-600',
    bgColor: 'bg-green-100',
  },
  {
    icon: Star,
    title: 'Build Your Reputation',
    description: 'Collect reviews and showcase your best qualities',
    color: 'text-yellow-600',
    bgColor: 'bg-yellow-100',
  },
  {
    icon: TrendingUp,
    title: 'Grow Your Business',
    description: 'Track insights and expand your customer base',
    color: 'text-purple-600',
    bgColor: 'bg-purple-100',
  },
];

export function BusinessWelcome({ onNext }: BusinessWelcomeProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 flex flex-col items-center justify-center px-4 py-8">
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
          className="inline-block bg-orange-600 p-4 rounded-2xl shadow-xl mb-4"
        >
          <Briefcase className="w-10 h-10 text-white" />
        </motion.div>
        <h1 className="text-3xl font-medium text-gray-900 mb-2">
          Grow Your Business
        </h1>
        <p className="text-gray-600 text-lg">
          Join Community and reach more customers
        </p>
      </motion.div>

      {/* Main Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="w-full max-w-2xl mb-8"
      >
        <Card className="border-0 shadow-2xl">
          <CardHeader className="text-center pb-4">
            <CardTitle className="text-xl">Why list your business with us?</CardTitle>
          </CardHeader>

          <CardContent>
            {/* Benefits Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon;
                
                return (
                  <motion.div
                    key={benefit.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                    className="p-4 rounded-xl bg-white border-2 border-gray-100 hover:border-gray-200 transition-colors"
                  >
                    <div className="flex items-start gap-3">
                      <div className={`${benefit.bgColor} p-2.5 rounded-lg shrink-0`}>
                        <Icon className={`w-5 h-5 ${benefit.color}`} />
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-900 mb-1">
                          {benefit.title}
                        </h3>
                        <p className="text-sm text-gray-600">
                          {benefit.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Call to Action */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="w-full max-w-md space-y-4"
      >
        <Button
          onClick={onNext}
          className="w-full h-14 text-lg bg-orange-600 hover:bg-orange-700"
          size="lg"
        >
          Get Started
          <ArrowRight className="w-5 h-5 ml-2" />
        </Button>

        <p className="text-sm text-gray-600 text-center">
          It only takes a few minutes to set up your listing
        </p>
      </motion.div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="mt-12 flex items-center justify-center gap-8 text-center"
      >
        <div>
          <p className="text-2xl font-medium text-gray-900">1000+</p>
          <p className="text-sm text-gray-600">Businesses</p>
        </div>
        <div className="w-px h-10 bg-gray-300" />
        <div>
          <p className="text-2xl font-medium text-gray-900">50K+</p>
          <p className="text-sm text-gray-600">Active Users</p>
        </div>
        <div className="w-px h-10 bg-gray-300" />
        <div>
          <p className="text-2xl font-medium text-gray-900">4.8★</p>
          <p className="text-sm text-gray-600">Avg Rating</p>
        </div>
      </motion.div>
    </div>
  );
}