import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Calendar, ArrowRight } from 'lucide-react';
import { events, Event } from '../data/events';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { unsplashImage } from '../utils/unsplash';
import { Button } from './ui/button';

interface EventsCarouselProps {
  onEventClick?: (event: Event) => void;
}

const categoryStyles = {
  opening: 'bg-emerald-100 text-emerald-800 border-emerald-300',
  special: 'bg-purple-100 text-purple-800 border-purple-300',
  promotion: 'bg-orange-100 text-orange-800 border-orange-300'
};

const categoryLabels = {
  opening: 'New Opening',
  special: 'Special Event',
  promotion: 'Promotion'
};

export function EventsCarousel({ onEventClick }: EventsCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setCurrentIndex((prev) => (prev + 1) % events.length);
    }, 15000); // Auto-slide every 15 seconds

    return () => clearInterval(timer);
  }, []);

  const currentEvent = events[currentIndex];

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1
    },
    exit: (direction: number) => ({
      x: direction > 0 ? -300 : 300,
      opacity: 0
    })
  };

  return (
    <div className="relative overflow-hidden rounded-xl">
      <Card 
        className="relative bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 border-0 shadow-md overflow-hidden cursor-pointer hover:shadow-lg transition-shadow"
        onClick={() => onEventClick?.(currentEvent)}
      >
        <div className="relative h-48 overflow-hidden">
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={currentIndex}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: 'spring', stiffness: 300, damping: 30 },
                opacity: { duration: 0.2 }
              }}
              className="absolute inset-0"
            >
              <div className="h-full p-4">
                {/* Image Background */}
                <div className="absolute inset-0 opacity-20">
                  <ImageWithFallback
                    src={unsplashImage(currentEvent.image)}
                    alt={currentEvent.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Content */}
                <div className="relative flex flex-col justify-center h-full space-y-3">
                  <Badge 
                    variant="outline" 
                    className={`${categoryStyles[currentEvent.category]} w-fit px-2.5 py-0.5 text-xs shadow-sm`}
                  >
                    {categoryLabels[currentEvent.category]}
                  </Badge>
                  
                  <div>
                    <h3 className="text-lg text-gray-900 mb-2">{currentEvent.title}</h3>
                    <p className="text-sm text-gray-700 mb-3 line-clamp-2">{currentEvent.description}</p>
                    
                    <div className="flex items-center gap-2 text-gray-700 bg-white/70 backdrop-blur-sm w-fit px-2.5 py-1.5 rounded-lg">
                      <Calendar className="w-3.5 h-3.5" />
                      <span className="text-xs">{currentEvent.date}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 text-primary">
                    <span className="text-xs">Learn More</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Dots Indicator */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 bg-white/40 backdrop-blur-sm px-2.5 py-1.5 rounded-full">
          {events.map((_, index) => (
            <button
              key={index}
              onClick={(e) => {
                e.stopPropagation(); // Prevent card click when clicking dots
                setDirection(index > currentIndex ? 1 : -1);
                setCurrentIndex(index);
              }}
              className={`h-1.5 rounded-full transition-all ${ 
                index === currentIndex 
                  ? 'bg-gray-900 w-6' 
                  : 'bg-gray-400 hover:bg-gray-500 w-1.5'
              }`}
            />
          ))}
        </div>
      </Card>
    </div>
  );
}