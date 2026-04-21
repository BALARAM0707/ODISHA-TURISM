import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Destination } from '../../types';

interface FeaturedCarouselProps {
  destinations: Destination[];
  onDestinationClick?: (id: number) => void;
}

export const FeaturedCarousel: React.FC<FeaturedCarouselProps> = ({ destinations, onDestinationClick }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [autoplay, setAutoplay] = useState(true);

  const topRatedDestinations = destinations
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 5);

  useEffect(() => {
    if (!autoplay) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % topRatedDestinations.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [autoplay, topRatedDestinations.length]);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
    setAutoplay(false);
  };

  const goToPrevious = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? topRatedDestinations.length - 1 : prev - 1
    );
    setAutoplay(false);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % topRatedDestinations.length);
    setAutoplay(false);
  };

  if (topRatedDestinations.length === 0) return null;

  const current = topRatedDestinations[currentIndex];

  return (
    <div
      className="relative h-96 rounded-lg overflow-hidden group cursor-pointer"
      onMouseEnter={() => setAutoplay(false)}
      onMouseLeave={() => setAutoplay(true)}
    >
      {/* Main Image */}
      <div
        className="absolute inset-0 transition-opacity duration-500"
        onClick={() => onDestinationClick?.(current.id)}
      >
        <img
          src={current.image_url}
          alt={current.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-transparent" />
      </div>

      {/* Content Overlay */}
      <div className="absolute inset-0 flex flex-col justify-end p-8 text-white">
        <h2 className="text-4xl font-bold mb-2">{current.name}</h2>
        <p className="text-lg mb-4 max-w-md">{current.description.substring(0, 100)}...</p>
        <div className="flex gap-4">
          <button
            onClick={() => onDestinationClick?.(current.id)}
            className="bg-ochre hover:bg-orange-600 px-6 py-2 rounded-lg font-semibold transition"
          >
            Learn More
          </button>
          <div className="flex items-center gap-2">
            <span className="text-yellow-300">★</span>
            <span className="font-semibold">{current.rating}</span>
          </div>
        </div>
      </div>

      {/* Navigation Buttons */}
      <button
        onClick={goToPrevious}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/30 hover:bg-white/50 p-2 rounded-full transition opacity-0 group-hover:opacity-100"
        aria-label="Previous slide"
      >
        <ChevronLeft size={24} className="text-white" />
      </button>

      <button
        onClick={goToNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/30 hover:bg-white/50 p-2 rounded-full transition opacity-0 group-hover:opacity-100"
        aria-label="Next slide"
      >
        <ChevronRight size={24} className="text-white" />
      </button>

      {/* Dots Navigation */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {topRatedDestinations.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition ${
              index === currentIndex ? 'bg-ochre' : 'bg-white/50 hover:bg-white/75'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};
