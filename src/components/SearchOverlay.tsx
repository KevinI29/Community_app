import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, X, Clock, TrendingUp } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Business } from '../data/businesses';

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  businesses: Business[];
  onBusinessClick: (business: Business) => void;
  onSearch: (query: string) => void;
}

const recentSearches = [
  'Coffee shops',
  'Italian restaurants',
  'Bars near me',
];

const trendingSearches = [
  'Sushi',
  'Nightclubs',
  'Fresh produce',
];

const categoryColors = {
  cafe: 'bg-amber-100 text-amber-800',
  restaurant: 'bg-orange-100 text-orange-800',
  bar: 'bg-purple-100 text-purple-800',
  club: 'bg-pink-100 text-pink-800',
  shop: 'bg-blue-100 text-blue-800',
  supermarket: 'bg-green-100 text-green-800',
};

export function SearchOverlay({ isOpen, onClose, businesses, onBusinessClick, onSearch }: SearchOverlayProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Business[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      // Focus input when overlay opens
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  useEffect(() => {
    if (searchQuery.trim()) {
      // Filter businesses based on search query
      const results = businesses.filter(business =>
        business.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        business.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        business.category.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setSearchResults(results);
    } else {
      setSearchResults([]);
    }
  }, [searchQuery, businesses]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onSearch(searchQuery);
      onClose();
    }
  };

  const handleQuickSearch = (query: string) => {
    setSearchQuery(query);
    onSearch(query);
    onClose();
  };

  const handleBusinessClick = (business: Business) => {
    onBusinessClick(business);
    onClose();
  };

  const handleClear = () => {
    setSearchQuery('');
    inputRef.current?.focus();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop with blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/20 backdrop-blur-md z-40"
            onClick={onClose}
          />

          {/* Search Content */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed top-0 left-0 right-0 z-50 p-4"
          >
            <div className="max-w-2xl mx-auto">
              {/* Search Bar */}
              <Card className="shadow-2xl border-gray-200 overflow-hidden">
                <form onSubmit={handleSearchSubmit} className="flex items-center gap-2 p-3">
                  <Search className="w-5 h-5 text-gray-400 flex-shrink-0" />
                  <input
                    ref={inputRef}
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search businesses, categories..."
                    className="flex-1 bg-transparent border-none outline-none text-gray-900 placeholder:text-gray-400"
                  />
                  {searchQuery && (
                    <Button
                      type="button"
                      size="icon"
                      variant="ghost"
                      className="w-8 h-8 rounded-full"
                      onClick={handleClear}
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  )}
                  <Button
                    type="button"
                    size="icon"
                    variant="ghost"
                    className="w-8 h-8 rounded-full"
                    onClick={onClose}
                  >
                    <X className="w-5 h-5" />
                  </Button>
                </form>

                {/* Search Results or Suggestions */}
                <div className="max-h-[70vh] overflow-y-auto">
                  {searchQuery && searchResults.length > 0 ? (
                    // Search Results
                    <div className="border-t border-gray-200">
                      <div className="p-3 bg-gray-50">
                        <p className="text-xs text-gray-500">
                          {searchResults.length} {searchResults.length === 1 ? 'result' : 'results'} found
                        </p>
                      </div>
                      <div className="divide-y divide-gray-100">
                        {searchResults.map((business) => (
                          <button
                            key={business.id}
                            onClick={() => handleBusinessClick(business)}
                            className="w-full p-3 hover:bg-gray-50 transition-colors text-left"
                          >
                            <div className="flex items-center gap-3">
                              <div className="w-12 h-12 bg-gray-200 rounded-lg flex-shrink-0" />
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 mb-1">
                                  <p className="text-sm text-gray-900 truncate">{business.name}</p>
                                  <Badge className={`${categoryColors[business.category]} text-xs flex-shrink-0`}>
                                    {business.category}
                                  </Badge>
                                </div>
                                <p className="text-xs text-gray-600 truncate">{business.description}</p>
                              </div>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  ) : searchQuery ? (
                    // No Results
                    <div className="p-8 text-center border-t border-gray-200">
                      <Search className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                      <p className="text-gray-600 mb-1">No results found</p>
                      <p className="text-sm text-gray-500">Try a different search term</p>
                    </div>
                  ) : (
                    // Suggestions (when no search query)
                    <div className="border-t border-gray-200">
                      {/* Recent Searches */}
                      <div className="p-4 border-b border-gray-100">
                        <div className="flex items-center gap-2 mb-3">
                          <Clock className="w-4 h-4 text-gray-500" />
                          <h3 className="text-sm text-gray-900">Recent Searches</h3>
                        </div>
                        <div className="space-y-2">
                          {recentSearches.map((search, index) => (
                            <button
                              key={index}
                              onClick={() => handleQuickSearch(search)}
                              className="w-full text-left px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors"
                            >
                              <p className="text-sm text-gray-700">{search}</p>
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Trending Searches */}
                      <div className="p-4">
                        <div className="flex items-center gap-2 mb-3">
                          <TrendingUp className="w-4 h-4 text-gray-500" />
                          <h3 className="text-sm text-gray-900">Trending</h3>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {trendingSearches.map((search, index) => (
                            <button
                              key={index}
                              onClick={() => handleQuickSearch(search)}
                              className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 rounded-full text-sm text-gray-700 transition-colors"
                            >
                              {search}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </Card>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
