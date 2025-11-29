import { useState } from 'react';
import { BusinessGrid } from './components/BusinessGrid';
import { CategoryFilter } from './components/CategoryFilter';
import { EventsCarousel } from './components/EventsCarousel';
import { LocationHeader } from './components/LocationHeader';
import { LoginPage } from './components/LoginPage';
import { AccountPage } from './components/AccountPage';
import { BusinessDetailPage } from './components/BusinessDetailPage';
import { SearchOverlay } from './components/SearchOverlay';
import { Button } from './components/ui/button';
import { User, Search, Store } from 'lucide-react';
import { businesses } from './data/businesses';
import { Business } from './data/businesses';
import { Event } from './data/events';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentView, setCurrentView] = useState<'home' | 'login' | 'account' | 'businessDetail'>('login'); // Start with login page
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [selectedBusiness, setSelectedBusiness] = useState<Business | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const filteredBusinesses = businesses.filter((business) => {
    const matchesCategory = selectedCategory === 'all' || business.category === selectedCategory;
    const matchesSearch = business.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         business.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleUserClick = () => {
    // Handle user account button click
    setCurrentView('account');
  };

  const handleSearchClick = () => {
    // Handle search button click
    setIsSearchOpen(true);
  };

  const handleLogin = (email: string, password: string) => {
    // Handle login logic here
    console.log('Login attempt:', email);
    setIsLoggedIn(true);
    setCurrentView('home');
  };

  const handleSignUpClick = () => {
    // Navigate to sign up page
    alert('Sign up page - to be implemented');
  };

  const handleBackToHome = () => {
    setCurrentView('home');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentView('login');
  };

  const handleBusinessClick = (business: Business) => {
    setSelectedBusiness(business);
    setCurrentView('businessDetail');
  };

  const handleEventClick = (event: Event) => {
    // Find the business associated with this event
    const business = businesses.find(b => b.name === event.businessName);
    if (business) {
      handleBusinessClick(business);
    }
  };

  // Show login page if not logged in or if currentView is 'login'
  if (currentView === 'login') {
    return <LoginPage onLogin={handleLogin} onSignUpClick={handleSignUpClick} />;
  }

  // Show account page if currentView is 'account'
  if (currentView === 'account') {
    return <AccountPage onBack={handleBackToHome} onLogout={handleLogout} />;
  }

  // Show business detail page if currentView is 'businessDetail'
  if (currentView === 'businessDetail' && selectedBusiness) {
    return <BusinessDetailPage business={selectedBusiness} onBack={handleBackToHome} />;
  }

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
              <h1 className="text-xl text-gray-900">Community</h1>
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
        mainArea="Electronic City"
        subArea="Phase 1, Sector 3"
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