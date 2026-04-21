import React, { useState, useEffect } from 'react';
import { DestinationCard } from '../components/cards/DestinationCard';
import { SearchFilter } from '../components/common/SearchFilter';
import { getDestinationsByCategory } from '../utils/database';
import { Destination } from '../types';

export const Spiritual: React.FC = () => {
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [filteredDestinations, setFilteredDestinations] = useState<Destination[]>([]);

  useEffect(() => {
    const spiritualDestinations = getDestinationsByCategory('spiritual');
    setDestinations(spiritualDestinations);
    setFilteredDestinations(spiritualDestinations);
  }, []);

  const handleSearch = (query: string) => {
    if (query.trim() === '') {
      setFilteredDestinations(destinations);
    } else {
      const results = destinations.filter(
        (d) =>
          d.name.toLowerCase().includes(query.toLowerCase()) ||
          d.description.toLowerCase().includes(query.toLowerCase()) ||
          d.district.toLowerCase().includes(query.toLowerCase())
      );
      setFilteredDestinations(results);
    }
  };

  const handleFilterChange = (filters: any) => {
    let results = destinations;

    if (filters.crowdLevel) {
      results = results.filter((d) => d.crowd_level === filters.crowdLevel);
    }

    if (filters.rating) {
      results = results.filter((d) => d.rating >= filters.rating);
    }

    setFilteredDestinations(results);
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      {/* Header */}
      <section className="bg-gradient-to-r from-ochre to-orange-600 text-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">Spiritual Heritage of Odisha</h1>
          <p className="text-lg max-w-2xl">
            Discover the sacred temples and holy sites that form the spiritual backbone of Odisha.
            From the famous Jagannath Temple to the architectural marvel of Konark Sun Temple.
          </p>
        </div>
      </section>

      {/* Info Cards */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-stone dark:bg-gray-800 p-6 rounded-lg">
            <h3 className="font-bold text-lg mb-2">Darshan Timings</h3>
            <p className="text-gray-700 dark:text-gray-300">
              Most temples open early morning (5:00-6:00 AM) and close by evening (9:00 PM).
              Plan your visit accordingly.
            </p>
          </div>
          <div className="bg-stone dark:bg-gray-800 p-6 rounded-lg">
            <h3 className="font-bold text-lg mb-2">Dress Code</h3>
            <p className="text-gray-700 dark:text-gray-300">
              Respectful dress is required. Cover shoulders and knees. Remove shoes before entering.
            </p>
          </div>
          <div className="bg-stone dark:bg-gray-800 p-6 rounded-lg">
            <h3 className="font-bold text-lg mb-2">Photography</h3>
            <p className="text-gray-700 dark:text-gray-300">
              Photography policies vary. Check with temple authorities before taking photos.
            </p>
          </div>
        </div>
      </section>

      {/* Search & Filter */}
      <section className="max-w-7xl mx-auto px-4 py-8">
        <SearchFilter onSearch={handleSearch} onFilterChange={handleFilterChange} />
      </section>

      {/* Destinations Grid */}
      <section className="max-w-7xl mx-auto px-4 pb-16">
        <h2 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">
          Temples & Sacred Sites ({filteredDestinations.length})
        </h2>

        {filteredDestinations.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-xl text-gray-600 dark:text-gray-400">
              No temples found matching your criteria.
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

      {/* Religious Significance */}
      <section className="bg-stone dark:bg-gray-800 py-12 mt-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">
            Religious Significance
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-bold text-xl mb-3 text-ochre">Four Dhams (Pilgrimage Sites)</h3>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Jagannath Temple in Puri is one of the four most sacred pilgrimage sites in Hinduism.
                The Rath Yatra festival held here annually attracts millions of devotees.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-xl mb-3 text-ochre">UNESCO World Heritage</h3>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Konark Sun Temple stands as a testament to ancient Indian architecture and is
                recognized as a UNESCO World Heritage Site for its exceptional craftsmanship.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
