import React, { useState, useEffect } from 'react';
import { getEvents, getRestaurants } from '../utils/database';
import { Event, Restaurant } from '../types';
import { Calendar, MapPin, ChefHat, DollarSign } from 'lucide-react';

export const Culture: React.FC = () => {
  const [events, setEvents] = useState<Event[]>([]);
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);

  useEffect(() => {
    setEvents(getEvents());
    setRestaurants(getRestaurants());
  }, []);

  const culturalInfo = [
    {
      title: 'Rath Yatra',
      image: '🚗',
      description: 'The chariot festival of Jagannath is one of the most significant events in Hindu culture.',
      date: 'June/July (annually)',
    },
    {
      title: 'Konark Dance Festival',
      image: '💃',
      description: 'Classical Indian dance performances showcase the rich cultural heritage of Odisha.',
      date: 'December 1-5 (annually)',
    },
    {
      title: 'Puri Beach Festival',
      image: '🎨',
      description: 'Celebration of art, music, and culture on the pristine Puri Beach.',
      date: 'November (annually)',
    },
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      {/* Header */}
      <section className="bg-gradient-to-r from-terracotta to-orange-600 text-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">Culture & Festivals of Odisha</h1>
          <p className="text-lg max-w-2xl">
            Experience the vibrant cultural traditions, ancient festivals, and artistic heritage
            that define the spirit of Odisha.
          </p>
        </div>
      </section>

      {/* Cultural Events */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">Major Events & Festivals</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {culturalInfo.map((info, idx) => (
            <div key={idx} className="bg-stone dark:bg-gray-800 p-6 rounded-lg hover:shadow-lg transition">
              <div className="text-4xl mb-4">{info.image}</div>
              <h3 className="font-bold text-xl mb-2">{info.title}</h3>
              <p className="text-gray-700 dark:text-gray-300 mb-3">{info.description}</p>
              <p className="text-sm text-terracotta font-semibold">{info.date}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Events List */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">Upcoming Events</h2>
        <div className="space-y-4">
          {events.map((event) => (
            <div key={event.id} className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700 hover:shadow-lg transition">
              <div className="flex items-start gap-4">
                <Calendar className="text-terracotta mt-1 flex-shrink-0" size={24} />
                <div className="flex-1">
                  <h3 className="font-bold text-xl mb-2 text-gray-900 dark:text-white">{event.name}</h3>
                  <p className="text-gray-700 dark:text-gray-300 mb-3">{event.description}</p>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="font-semibold">Date:</span> {event.date_start}
                    </div>
                    <div className="flex gap-2 items-center">
                      <MapPin size={16} />
                      {event.location}
                    </div>
                    <div className="col-span-2">
                      <span className="font-semibold">Significance:</span> {event.significance}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Traditional Cuisine */}
      <section className="bg-gradient-to-r from-orange-50 to-red-50 dark:from-gray-800 dark:to-gray-900 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">Traditional Odisha Cuisine</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {restaurants.map((restaurant) => (
              <div key={restaurant.id} className="bg-white dark:bg-gray-800 p-6 rounded-lg hover:shadow-lg transition">
                <div className="flex items-start gap-2 mb-3">
                  <ChefHat className="text-terracotta flex-shrink-0" size={24} />
                  <h3 className="font-bold text-lg text-gray-900 dark:text-white">{restaurant.name}</h3>
                </div>
                <p className="text-gray-700 dark:text-gray-300 mb-3">
                  <span className="font-semibold">Specialty:</span> {restaurant.specialty_dish}
                </p>
                <div className="space-y-2 text-sm">
                  <div className="flex gap-2 items-center">
                    <MapPin size={16} className="text-teal" />
                    {restaurant.location}
                  </div>
                  <div className="flex gap-2 items-center">
                    <DollarSign size={16} className="text-green-600" />
                    <span className="capitalize">{restaurant.price_range}</span>
                  </div>
                </div>
                <div className="mt-4 flex items-center">
                  <span className="text-yellow-500">★</span>
                  <span className="font-bold ml-1">{restaurant.rating}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Traditional Dishes Info */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">Must-Try Dishes</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-stone dark:bg-gray-800 p-6 rounded-lg">
            <h3 className="font-bold text-lg mb-2">🍲 Dalma</h3>
            <p className="text-gray-700 dark:text-gray-300">
              Traditional lentil and vegetable curry with toor dal, pumpkin, and raw banana.
              A staple comfort food of Odisha.
            </p>
          </div>
          <div className="bg-stone dark:bg-gray-800 p-6 rounded-lg">
            <h3 className="font-bold text-lg mb-2">🍚 Pakhala Bhata</h3>
            <p className="text-gray-700 dark:text-gray-300">
              Fermented rice served with fried fish and vegetables. Perfect for hot summers,
              it's both nutritious and delicious.
            </p>
          </div>
          <div className="bg-stone dark:bg-gray-800 p-6 rounded-lg">
            <h3 className="font-bold text-lg mb-2">🍮 Chhena Poda</h3>
            <p className="text-gray-700 dark:text-gray-300">
              Baked cheese dessert that originated in Nayagarh. A sweet treat with a unique texture
              and rich flavor.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
