// src/App.tsx - Updated with Onboarding Flow

import { useState, useEffect } from 'react';
import { BusinessGrid } from './components/BusinessGrid';
import { CategoryFilter } from './components/CategoryFilter';
import { EventsCarousel } from './components/EventsCarousel';
import { LocationHeader } from './components/LocationHeader';
import { AccountPage } from './components/AccountPage';
import { BusinessDetailPage } from './components/BusinessDetailPage';
import { SearchOverlay } from './components/SearchOverlay';
import { OnboardingFlow } from './components/OnboardingFlow';
import { Button } from './components/ui/button';
import { User, Search, Store } from 'lucide-react';
import { businesses } from './data/businesses';
import { Business } from './data/businesses';
import { Event } from './data/events';
import { UserSetup } from './types/userSetup';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentView, setCurrentView] = useState<'home' | 'account' | 'businessDetail'>('home');
  const [selectedBusiness, setSelectedBusiness] = useState<Business | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [userSetup, setUserSetup] = useState<UserSetup | null>(null);
  const [isOnboarding, setIsOnboarding] = useState(true);

  // Check if user has completed onboarding
  useEffect(() => {
    const savedSetup = localStorage.getItem('userSetup');
    if (savedSetup) {
      try {
        const parsed = JSON.parse(savedSetup);
        if (parsed.isOnboarded) {
          setUserSetup(parsed);
          setIsOnboarding(false);
        }
      } catch (error) {
        console.error('Error parsing user setup:', error);
      }
    }
  }, []);

  // Handle onboarding completion
  const handleOnboardingComplete = (data: UserSetup) => {
    setUserSetup(data);
    setIsOnboarding(false);
  };

  // Filter businesses based on user interests and search
  const filteredBusinesses = businesses.filter((business) => {
    const matchesCategory = selectedCategory === 'all' || business.category === selectedCategory;
    const matchesSearch = business.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         business.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    // If user has interests, prioritize those
    const matchesInterests = !userSetup?.interests.length || 
                            userSetup.interests.includes(business.category);
    
    return matchesCategory && matchesSearch && matchesInterests;
  });

  const handleUserClick = () => {
    setCurrentView('account');
  };

  const handleSearchClick = () => {
    setIsSearchOpen(true);
  };

  const handleBackToHome = () => {
    setCurrentView('home');
  };

  const handleLogout = () => {
    localStorage.removeItem('userSetup');
    setUserSetup(null);
    setIsOnboarding(true);
  };

  const handleBusinessClick = (business: Business) => {
    setSelectedBusiness(business);
    setCurrentView('businessDetail');
  };

  const handleEventClick = (event: Event) => {
    const business = businesses.find(b => b.name === event.businessName);
    if (business) {
      handleBusinessClick(business);
    }
  };

  // Show onboarding if user hasn't completed it
  if (isOnboarding) {
    return <OnboardingFlow onComplete={handleOnboardingComplete} />;
  }

  // Show account page if currentView is 'account'
  if (currentView === 'account') {
    return <AccountPage onBack={handleBackToHome} onLogout={handleLogout} />;
  }

  // Show business detail page if currentView is 'businessDetail'
  if (currentView === 'businessDetail' && selectedBusiness) {
    return <BusinessDetailPage business={selectedBusiness} onBack={handleBackToHome} />;
  }

  // Main app view
  return (
    <div className="min-h-screen bg-gray-50 pb-4">
      {/* Mobile App Header */}
      <header className="bg-white sticky top-0 z-10 shadow-sm border-b border-gray-200">
        <div className="px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="bg-primary p-2 rounded-lg">
                <Store className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl text-gray-900">Community</h1>
                {userSetup?.username && (
                  <p className="text-xs text-gray-500">Welcome, {userSetup.username}</p>
                )}
              </div>
            </div>
            
            {/* Action Buttons */}
            <div className="flex items-center gap-2">
              <Button 
                size="icon" 
                variant="ghost"
                className="rounded-full w-9 h-9 text-gray-700 hover:bg-gray-100"
                onClick={handleSearchClick}
              >
                <Search className="w-4 h-4" />
              </Button>
              
              <Button 
                size="icon" 
                variant="ghost"
                className="rounded-full w-9 h-9 text-gray-700 hover:bg-gray-100"
                onClick={handleUserClick}
              >
                <User className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Location Header */}
      <LocationHeader 
        mainArea={userSetup?.location.address || "Electronic City"}
        subArea={userSetup?.location.city || "Phase 1, Sector 3"}
      />

      {/* Main Content */}
      <main className="px-4 pt-4 space-y-4">
        {/* Events Carousel */}
        <EventsCarousel 
          onEventClick={handleEventClick}
        />
        
        {/* Category Filter */}
        <CategoryFilter 
          selectedCategory={selectedCategory} 
          onCategoryChange={setSelectedCategory} 
        />

        {/* Results Counter */}
        <div className="pt-2">
          <p className="text-sm text-gray-600">
            {filteredBusinesses.length} {filteredBusinesses.length === 1 ? 'business' : 'businesses'}
            {userSetup?.interests.length ? ' based on your interests' : ''}
          </p>
        </div>

        {/* Business Grid */}
        <BusinessGrid businesses={filteredBusinesses} onBusinessClick={handleBusinessClick} />
      </main>

      {/* Search Overlay */}
      <SearchOverlay
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        businesses={businesses}
        onBusinessClick={handleBusinessClick}
        onSearch={setSearchQuery}
      />
    </div>
  );
}