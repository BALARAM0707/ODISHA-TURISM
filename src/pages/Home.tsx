import React, { useState, useEffect } from 'react';
import { DestinationCard } from '../components/cards/DestinationCard';
import { FeaturedCarousel } from '../components/cards/FeaturedCarousel';
import { SearchFilter } from '../components/common/SearchFilter';
import { getDestinations, searchDestinations } from '../utils/database';
import { Destination } from '../types';

export const Home: React.FC = () => {
  const [allDestinations, setAllDestinations] = useState<Destination[]>([]);
  const [filteredDestinations, setFilteredDestinations] = useState<Destination[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const destinations = getDestinations();
    setAllDestinations(destinations);
    setFilteredDestinations(destinations);
  }, []);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (query.trim() === '') {
      setFilteredDestinations(allDestinations);
    } else {
      const results = searchDestinations(query);
      setFilteredDestinations(results);
    }
  };

  const handleFilterChange = (filters: any) => {
    let results = allDestinations;

    if (filters.category) {
      results = results.filter((d) => d.category === filters.category);
    }

    if (filters.crowdLevel) {
      results = results.filter((d) => d.crowd_level === filters.crowdLevel);
    }

    if (filters.rating) {
      results = results.filter((d) => d.rating >= filters.rating);
    }

    if (searchQuery) {
      results = results.filter(
        (d) =>
          d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          d.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredDestinations(results);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-stone to-white dark:from-gray-900 dark:to-gray-800">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Discover the Magic of <span className="text-ochre">Odisha</span>
          </h1>
          <p className="text-xl text-gray-700 dark:text-gray-300 max-w-2xl mx-auto">
            Explore spiritual temples, pristine beaches, diverse wildlife, and authentic culinary experiences
          </p>
        </div>

        {/* Featured Carousel */}
        <FeaturedCarousel destinations={allDestinations} />
      </section>

      {/* Search & Filter Section */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <SearchFilter onSearch={handleSearch} onFilterChange={handleFilterChange} />
      </section>

      {/* Destinations Grid */}
      <section className="max-w-7xl mx-auto px-4 pb-16">
        <h2 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">
          {searchQuery ? `Search Results (${filteredDestinations.length})` : 'All Destinations'}
        </h2>

        {filteredDestinations.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-xl text-gray-600 dark:text-gray-400">
              No destinations found. Try adjusting your filters.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredDestinations.map((destination) => (
              <DestinationCard key={destination.id} destination={destination} />
            ))}
          </div>
        )}
      </section>

      {/* Info Section */}
      <section className="bg-ochre text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <h3 className="text-3xl font-bold mb-2">50+</h3>
              <p>Destinations Curated</p>
            </div>
            <div>
              <h3 className="text-3xl font-bold mb-2">100K+</h3>
              <p>Happy Travelers</p>
            </div>
            <div>
              <h3 className="text-3xl font-bold mb-2">24/7</h3>
              <p>Support Available</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
