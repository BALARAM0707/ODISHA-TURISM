import React, { useState, useEffect } from 'react';
import { DestinationCard } from '../components/cards/DestinationCard';
import { SearchFilter } from '../components/common/SearchFilter';
import { getDestinationsByCategory } from '../utils/database';
import { Destination } from '../types';
import { Waves, Sunset, Anchor } from 'lucide-react';

export const Beaches: React.FC = () => {
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [filteredDestinations, setFilteredDestinations] = useState<Destination[]>([]);

  useEffect(() => {
    const beachDestinations = getDestinationsByCategory('beach');
    setDestinations(beachDestinations);
    setFilteredDestinations(beachDestinations);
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

  const activities = [
    { icon: Waves, title: 'Swimming', description: 'Enjoy safe swimming in designated areas' },
    { icon: Sunset, title: 'Sunrise/Sunset', description: 'Witness beautiful coastal vistas' },
    { icon: Anchor, title: 'Water Sports', description: 'Thrilling activities like surfing and boating' },
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      {/* Header */}
      <section className="bg-gradient-to-r from-teal to-blue-600 text-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">Beautiful Beaches of Odisha</h1>
          <p className="text-lg max-w-2xl">
            Experience the pristine beauty of Odisha's golden beaches, from the bustling Puri Beach
            to the serene shores of Chandrabhaga and Gopalpur.
          </p>
        </div>
      </section>

      {/* Activities */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">Beach Activities</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {activities.map((activity, idx) => {
            const Icon = activity.icon;
            return (
              <div key={idx} className="bg-stone dark:bg-gray-800 p-6 rounded-lg text-center">
                <Icon className="w-12 h-12 mx-auto mb-4 text-teal" />
                <h3 className="font-bold text-lg mb-2">{activity.title}</h3>
                <p className="text-gray-700 dark:text-gray-300">{activity.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Best Time Info */}
      <section className="bg-gradient-to-r from-blue-50 to-teal-50 dark:from-gray-800 dark:to-gray-900 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">Best Time to Visit</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg">
              <h3 className="font-bold text-xl mb-3 text-teal">October to March</h3>
              <p className="text-gray-700 dark:text-gray-300">
                Ideal season with pleasant weather, calm seas, and minimal rainfall.
                Perfect for swimming and water sports.
              </p>
            </div>
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg">
              <h3 className="font-bold text-xl mb-3 text-teal">April to September</h3>
              <p className="text-gray-700 dark:text-gray-300">
                Monsoon season brings lush greenery and dramatic coastal views.
                Swimming not recommended during heavy rains.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Search & Filter */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <SearchFilter onSearch={handleSearch} onFilterChange={handleFilterChange} />
      </section>

      {/* Beaches Grid */}
      <section className="max-w-7xl mx-auto px-4 pb-16">
        <h2 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">
          Featured Beaches ({filteredDestinations.length})
        </h2>

        {filteredDestinations.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-xl text-gray-600 dark:text-gray-400">
              No beaches found matching your criteria.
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
    </div>
  );
};
