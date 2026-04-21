import React, { useState } from 'react';
import { Search, Filter } from 'lucide-react';

interface SearchFilterProps {
  onSearch: (query: string) => void;
  onFilterChange?: (filters: FilterOptions) => void;
  categories?: string[];
}

export interface FilterOptions {
  category?: string;
  priceRange?: string;
  crowdLevel?: string;
  rating?: number;
}

export const SearchFilter: React.FC<SearchFilterProps> = ({ 
  onSearch, 
  onFilterChange,
  categories = ['spiritual', 'beach', 'wildlife', 'cultural', 'food'],
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState<FilterOptions>({});

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);
    onSearch(query);
  };

  const handleFilterChange = (newFilters: FilterOptions) => {
    setFilters(newFilters);
    onFilterChange?.(newFilters);
  };

  const handleCategoryChange = (category: string) => {
    const newFilters = { ...filters, category: filters.category === category ? undefined : category };
    handleFilterChange(newFilters);
  };

  const handleCrowdLevelChange = (level: string) => {
    const newFilters = { ...filters, crowdLevel: filters.crowdLevel === level ? undefined : level };
    handleFilterChange(newFilters);
  };

  const handleRatingChange = (rating: number) => {
    const newFilters = { ...filters, rating: filters.rating === rating ? undefined : rating };
    handleFilterChange(newFilters);
  };

  const clearFilters = () => {
    setFilters({});
    onFilterChange?.({});
  };

  return (
    <div className="mb-8">
      <div className="flex gap-2 mb-4">
        {/* Search Bar */}
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-3 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search destinations, districts..."
            value={searchQuery}
            onChange={handleSearchChange}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-ochre dark:bg-gray-800 dark:text-white"
          />
        </div>

        {/* Filter Toggle */}
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="p-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition"
        >
          <Filter size={20} className="text-ochre" />
        </button>
      </div>

      {/* Filter Panel */}
      {showFilters && (
        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-lg">Filters</h3>
            <button
              onClick={clearFilters}
              className="text-ochre hover:underline text-sm"
            >
              Clear All
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Category */}
            <div>
              <h4 className="font-semibold mb-3">Category</h4>
              <div className="space-y-2">
                {categories.map((category) => (
                  <label key={category} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={filters.category === category}
                      onChange={() => handleCategoryChange(category)}
                      className="rounded"
                    />
                    <span className="capitalize">{category}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Crowd Level */}
            <div>
              <h4 className="font-semibold mb-3">Crowd Level</h4>
              <div className="space-y-2">
                {['low', 'medium', 'high'].map((level) => (
                  <label key={level} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={filters.crowdLevel === level}
                      onChange={() => handleCrowdLevelChange(level)}
                      className="rounded"
                    />
                    <span className="capitalize">{level}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Rating */}
            <div>
              <h4 className="font-semibold mb-3">Minimum Rating</h4>
              <div className="space-y-2">
                {[5, 4.5, 4, 3.5].map((rating) => (
                  <label key={rating} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="rating"
                      checked={filters.rating === rating}
                      onChange={() => handleRatingChange(rating)}
                      className="rounded"
                    />
                    <span className="text-yellow-500">★</span>
                    <span>{rating}+</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
