// src/components/OnboardingFlow.tsx

import { useState } from 'react';
import { LoadingScreen } from './LoadingScreen';
import { GoogleSignInPage } from './GoogleSignInPage';
import { UsernameSetup } from './setup/UsernameSetup';
import { LocationSetup } from './setup/LocationSetup';
import { InterestsSetup } from './setup/InterestsSetup';
import { SetupCompletion } from './setup/SetupCompletion';
import { UserSetup, UserLocation, initialUserSetup } from '../types/userSetup';

type OnboardingStep = 'loading' | 'signin' | 'username' | 'location' | 'interests' | 'completion' | 'complete';

interface OnboardingFlowProps {
  onComplete: (userData: UserSetup) => void;
}

export function OnboardingFlow({ onComplete }: OnboardingFlowProps) {
  const [currentStep, setCurrentStep] = useState<OnboardingStep>('loading');
  const [userData, setUserData] = useState<UserSetup>(initialUserSetup);

  // Step 1: Loading Screen Complete
  const handleLoadingComplete = () => {
    setCurrentStep('signin');
  };

  // Step 2: Sign In Complete
  const handleSignInComplete = () => {
    setCurrentStep('username');
  };

  // Step 3: Username Setup Complete
  const handleUsernameComplete = (username: string) => {
    setUserData(prev => ({ ...prev, username }));
    setCurrentStep('location');
  };

  // Step 4: Location Setup Complete
  const handleLocationComplete = (location: UserLocation) => {
    setUserData(prev => ({ ...prev, location }));
    setCurrentStep('interests');
  };

  // Step 5: Interests Setup Complete
  const handleInterestsComplete = (interests: string[]) => {
    const updatedData = { ...userData, interests };
    setUserData(updatedData);
    setCurrentStep('completion');
  };

  // Step 6: Final Setup Complete
  const handleSetupComplete = () => {
    const finalData: UserSetup = {
      ...userData,
      isOnboarded: true,
    };
    
    // Save to localStorage
    localStorage.setItem('userSetup', JSON.stringify(finalData));
    
    // Call parent completion handler
    onComplete(finalData);
  };

  // Navigation: Go back
  const handleBack = () => {
    switch (currentStep) {
      case 'location':
        setCurrentStep('username');
        break;
      case 'interests':
        setCurrentStep('location');
        break;
      default:
        break;
    }
  };

  // Render current step
  switch (currentStep) {
    case 'loading':
      return <LoadingScreen onLoadingComplete={handleLoadingComplete} />;
    
    case 'signin':
      return <GoogleSignInPage onSignIn={handleSignInComplete} />;
    
    case 'username':
      return (
        <UsernameSetup
          onNext={handleUsernameComplete}
          initialUsername={userData.username}
        />
      );
    
    case 'location':
      return (
        <LocationSetup
          onNext={handleLocationComplete}
          onBack={handleBack}
          initialLocation={userData.location}
        />
      );
    
    case 'interests':
      return (
        <InterestsSetup
          onNext={handleInterestsComplete}
          onBack={handleBack}
          initialInterests={userData.interests}
        />
      );
    
    case 'completion':
      return (
        <SetupCompletion
          onComplete={handleSetupComplete}
          username={userData.username}
        />
      );
    
    default:
      return null;
  }
}