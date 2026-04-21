import React from 'react';
import { Heart, MapPin, Clock, DollarSign, Users } from 'lucide-react';
import { Destination } from '../../types';
import { useGlobal } from '../../context/GlobalContext';
import { getCrowdColor, getRatingColor } from '../../utils/helpers';

interface DestinationCardProps {
  destination: Destination;
  onViewDetails?: (id: number) => void;
}

export const DestinationCard: React.FC<DestinationCardProps> = ({ destination, onViewDetails }) => {
  const { isFavorite, addFavorite, removeFavorite } = useGlobal();
  const [isHovered, setIsHovered] = React.useState(false);
  const favorite = isFavorite(destination.id);

  const handleFavoriteToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (favorite) {
      removeFavorite(destination.id);
    } else {
      addFavorite(destination.id);
    }
  };

  return (
    <div
      className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onViewDetails?.(destination.id)}
    >
      {/* Image Container */}
      <div className="relative h-48 overflow-hidden bg-gray-200">
        <img
          src={destination.image_url}
          alt={destination.name}
          className={`w-full h-full object-cover transition-transform duration-300 ${
            isHovered ? 'scale-110' : 'scale-100'
          }`}
        />

        {/* Favorite Button */}
        <button
          onClick={handleFavoriteToggle}
          className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-md hover:bg-gray-100 transition"
        >
          <Heart
            size={20}
            className={favorite ? 'fill-red-500 text-red-500' : 'text-gray-500'}
          />
        </button>

        {/* Category Badge */}
        <div className="absolute top-3 left-3 bg-ochre text-white px-3 py-1 rounded-full text-sm font-semibold capitalize">
          {destination.category}
        </div>

        {/* Rating Badge */}
        <div className="absolute bottom-3 right-3 bg-black bg-opacity-70 text-white px-3 py-1 rounded-full flex items-center gap-1">
          <span className={`font-bold ${getRatingColor(destination.rating)}`}>
            ★
          </span>
          <span>{destination.rating}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-bold text-lg mb-2 text-gray-900 dark:text-white">
          {destination.name}
        </h3>

        {/* District */}
        <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400 mb-3 text-sm">
          <MapPin size={16} className="text-teal" />
          <span>{destination.district}</span>
        </div>

        {/* Description */}
        <p className="text-gray-700 dark:text-gray-300 text-sm mb-3 line-clamp-2">
          {destination.description}
        </p>

        {/* Info Grid */}
        <div className="grid grid-cols-2 gap-3 mb-4 text-xs">
          {/* Timings */}
          <div className="flex gap-2 items-start">
            <Clock size={14} className="text-terracotta mt-0.5" />
            <div>
              <div className="font-semibold text-gray-900 dark:text-white">Timings</div>
              <div className="text-gray-600 dark:text-gray-400">{destination.timings}</div>
            </div>
          </div>

          {/* Fee */}
          <div className="flex gap-2 items-start">
            <DollarSign size={14} className="text-terracotta mt-0.5" />
            <div>
              <div className="font-semibold text-gray-900 dark:text-white">Entry Fee</div>
              <div className="text-gray-600 dark:text-gray-400">{destination.entry_fee}</div>
            </div>
          </div>
        </div>

        {/* Crowd Level */}
        <div className="flex items-center gap-2 mb-4">
          <Users size={14} />
          <span className={`px-2 py-1 rounded text-xs font-semibold ${getCrowdColor(destination.crowd_level)}`}>
            {destination.crowd_level.charAt(0).toUpperCase() + destination.crowd_level.slice(1)}
          </span>
          <span className="text-xs text-gray-500">Crowd Level</span>
        </div>

        {/* Best Time */}
        <div className="bg-stone dark:bg-gray-700 p-2 rounded text-xs">
          <span className="font-semibold text-gray-900 dark:text-white">Best Time: </span>
          <span className="text-gray-700 dark:text-gray-300">{destination.best_time}</span>
        </div>

        {/* CTA Button */}
        <button className="w-full mt-4 bg-ochre hover:bg-orange-600 text-white font-bold py-2 rounded-lg transition">
          Plan My Trip
        </button>
      </div>
    </div>
  );
};
