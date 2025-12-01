// src/components/GoogleSignInPage.tsx

import { motion } from 'motion/react';
import { Store, Chrome } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';

interface GoogleSignInPageProps {
  onSignIn: () => void;
}

export function GoogleSignInPage({ onSignIn }: GoogleSignInPageProps) {
  const handleGoogleSignIn = () => {
    // TODO: Implement actual Google OAuth
    console.log('Google Sign In clicked');
    onSignIn();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex flex-col items-center justify-center px-4">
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

      {/* Welcome Card */}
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
              Discover and connect with local businesses in your area
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-4">
            {/* Google Sign In Button */}
            <Button
              onClick={handleGoogleSignIn}
              className="w-full h-12 text-base bg-white hover:bg-gray-50 text-gray-900 border-2 border-gray-300 shadow-sm"
              variant="outline"
            >
              <Chrome className="w-5 h-5 mr-3" />
              Continue with Google
            </Button>

            {/* Divider */}
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-gray-300" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="bg-white px-4 text-gray-500">or</span>
              </div>
            </div>

            {/* Email Sign In Option */}
            <Button
              onClick={onSignIn}
              className="w-full h-12 text-base"
              variant="default"
            >
              Continue with Email
            </Button>

            {/* Terms */}
            <p className="text-xs text-center text-gray-500 pt-4">
              By continuing, you agree to our{' '}
              <button className="text-primary hover:underline">Terms of Service</button>
              {' '}and{' '}
              <button className="text-primary hover:underline">Privacy Policy</button>
            </p>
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
        Join thousands discovering their community
      </motion.p>
    </div>
  );
}