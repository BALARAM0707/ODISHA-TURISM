import React, { useState } from 'react';
import { MapPin, X } from 'lucide-react';
import { TravelPlanner } from './forms/TravelPlanner';

export const FloatingPlannerButton: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-ochre hover:bg-orange-600 text-white rounded-full shadow-lg flex items-center justify-center transition-transform hover:scale-110 z-40"
        title="Plan My Trip"
      >
        <MapPin size={28} />
      </button>

      {/* Modal */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto relative">
            {/* Close Button */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition z-10"
            >
              <X size={24} />
            </button>

            {/* Content */}
            <div className="pt-4">
              <TravelPlanner onPlanCreated={() => setIsOpen(false)} />
            </div>
          </div>
        </div>
      )}
    </>
  );
};
