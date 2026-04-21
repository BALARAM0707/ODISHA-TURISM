import React, { useState, useEffect } from 'react';
import { DestinationCard } from '../components/cards/DestinationCard';
import { SearchFilter } from '../components/common/SearchFilter';
import { getDestinationsByCategory } from '../utils/database';
import { Destination } from '../types';

export const Wildlife: React.FC = () => {
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [filteredDestinations, setFilteredDestinations] = useState<Destination[]>([]);

  useEffect(() => {
    const wildlifeDestinations = getDestinationsByCategory('wildlife');
    setDestinations(wildlifeDestinations);
    setFilteredDestinations(wildlifeDestinations);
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

  const species = [
    { name: 'Bengal Tigers', location: 'Simlipal Tiger Reserve', count: 'Limited population' },
    { name: 'Asian Elephants', location: 'Simlipal, Bhitarkanika', count: '200+ individuals' },
    { name: 'Saltwater Crocodiles', location: 'Bhitarkanika National Park', count: '1500+' },
    { name: 'Dolphins', location: 'Chilika Lake', count: 'Seasonal visitors' },
    { name: 'Migratory Birds', location: 'Chilika Lake', count: '160+ species' },
    { name: 'Mangrove Forests', location: 'Bhitarkanika', count: 'Unique ecosystem' },
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      {/* Header */}
      <section className="bg-gradient-to-r from-green-600 to-green-700 text-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">Wildlife & Nature in Odisha</h1>
          <p className="text-lg max-w-2xl">
            Explore diverse ecosystems including tiger reserves, crocodile sanctuaries, and migratory bird hotspots.
            Experience Odisha's incredible biodiversity.
          </p>
        </div>
      </section>

      {/* Wildlife Showcase */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">Flora & Fauna</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {species.map((specie, idx) => (
            <div key={idx} className="bg-stone dark:bg-gray-800 p-6 rounded-lg border-l-4 border-green-600">
              <h3 className="font-bold text-lg mb-2 text-green-700 dark:text-green-400">{specie.name}</h3>
              <p className="text-gray-700 dark:text-gray-300 text-sm mb-2">
                <span className="font-semibold">Location:</span> {specie.location}
              </p>
              <p className="text-gray-700 dark:text-gray-300 text-sm">
                <span className="font-semibold">Population:</span> {specie.count}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Safari Guide */}
      <section className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-gray-800 dark:to-gray-900 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">Safari Tips</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg">
              <h3 className="font-bold text-xl mb-3 text-green-700 dark:text-green-400">Best Time</h3>
              <ul className="space-y-2 text-gray-700 dark:text-gray-300 text-sm">
                <li>• <strong>November to June:</strong> Simlipal Tiger Reserve</li>
                <li>• <strong>October to March:</strong> Chilika Lake (bird watching)</li>
                <li>• <strong>November to May:</strong> Bhitarkanika National Park</li>
              </ul>
            </div>
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg">
              <h3 className="font-bold text-xl mb-3 text-green-700 dark:text-green-400">What to Bring</h3>
              <ul className="space-y-2 text-gray-700 dark:text-gray-300 text-sm">
                <li>• Binoculars for bird watching</li>
                <li>• Camera with good zoom</li>
                <li>• Sun protection and light clothing</li>
                <li>• Insect repellent</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Search & Filter */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <SearchFilter onSearch={handleSearch} onFilterChange={handleFilterChange} />
      </section>

      {/* Sanctuaries Grid */}
      <section className="max-w-7xl mx-auto px-4 pb-16">
        <h2 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">
          Wildlife Destinations ({filteredDestinations.length})
        </h2>

        {filteredDestinations.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-xl text-gray-600 dark:text-gray-400">
              No wildlife destinations found matching your criteria.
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
