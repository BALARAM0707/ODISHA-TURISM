import React, { useState } from 'react';
import { MapPin, Calendar, DollarSign, Download, Share2 } from 'lucide-react';
import { saveTravelPlan, getDestinations } from '../../utils/database';
import { generateItinerary } from '../../utils/helpers';

interface TravelPlannerProps {
  onPlanCreated?: (plan: any) => void;
}

export const TravelPlanner: React.FC<TravelPlannerProps> = ({ onPlanCreated }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    duration: 3,
    budget: 'mid-range',
    interests: [] as string[],
    selectedDestinations: [] as number[],
  });

  const [generatedItinerary, setGeneratedItinerary] = useState<string[] | null>(null);

  const interestOptions = [
    { value: 'spiritual', label: '🏛️ Spiritual' },
    { value: 'beach', label: '🏖️ Beaches' },
    { value: 'wildlife', label: '🦁 Wildlife' },
    { value: 'cultural', label: '🎭 Cultural' },
    { value: 'food', label: '🍛 Food' },
  ];

  const destinations = getDestinations();
  const interestDestinations = destinations.filter((d) =>
    formData.interests.includes(d.category)
  );

  const handleInterestToggle = (interest: string) => {
    setFormData((prev) => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter((i) => i !== interest)
        : [...prev.interests, interest],
    }));
  };

  const handleDestinationToggle = (id: number) => {
    setFormData((prev) => ({
      ...prev,
      selectedDestinations: prev.selectedDestinations.includes(id)
        ? prev.selectedDestinations.filter((d) => d !== id)
        : [...prev.selectedDestinations, id],
    }));
  };

  const handleGenerateItinerary = () => {
    if (formData.selectedDestinations.length === 0) {
      alert('Please select at least one destination');
      return;
    }
    const itinerary = generateItinerary(formData.selectedDestinations, formData.duration);
    setGeneratedItinerary(itinerary);
  };

  const handleSavePlan = () => {
    const plan = saveTravelPlan({
      duration: formData.duration,
      budget: formData.budget,
      interests: formData.interests,
      destinations: formData.selectedDestinations,
    });
    onPlanCreated?.(plan);
    alert('Travel plan saved successfully!');
  };

  const downloadItinerary = () => {
    if (!generatedItinerary) return;
    const content = `Odisha Travel Itinerary\n${'='.repeat(50)}\n\nDuration: ${formData.duration} days\nBudget: ${formData.budget}\nInterests: ${formData.interests.join(', ')}\n\n${generatedItinerary.join('\n')}\n\nEnjoy your trip!`;
    const element = document.createElement('a');
    element.setAttribute('href', `data:text/plain;charset=utf-8,${encodeURIComponent(content)}`);
    element.setAttribute('download', 'odisha_itinerary.txt');
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 max-w-2xl mx-auto">
      <h2 className="text-3xl font-bold mb-6 text-center">Plan Your Odisha Trip</h2>

      {/* Step Indicator */}
      <div className="flex justify-between mb-8">
        {[1, 2, 3, 4].map((num) => (
          <div
            key={num}
            className={`flex-1 h-2 rounded-full mx-1 transition ${
              num <= step ? 'bg-ochre' : 'bg-gray-300 dark:bg-gray-600'
            }`}
          />
        ))}
      </div>

      {/* Step 1: Duration & Budget */}
      {step === 1 && (
        <div className="space-y-6">
          <h3 className="text-xl font-bold mb-4">Trip Duration & Budget</h3>

          <div>
            <label className="block font-semibold mb-2">Duration (days)</label>
            <input
              type="range"
              min="1"
              max="14"
              value={formData.duration}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, duration: parseInt(e.target.value) }))
              }
              className="w-full"
            />
            <div className="text-center text-lg font-bold text-ochre mt-2">
              {formData.duration} days
            </div>
          </div>

          <div>
            <label className="block font-semibold mb-2">Budget Range</label>
            <div className="space-y-2">
              {['budget', 'mid-range', 'premium'].map((budget) => (
                <label key={budget} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="budget"
                    value={budget}
                    checked={formData.budget === budget}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, budget: e.target.value }))
                    }
                  />
                  <span className="capitalize">{budget}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Step 2: Interests */}
      {step === 2 && (
        <div className="space-y-6">
          <h3 className="text-xl font-bold mb-4">What interests you?</h3>
          <div className="grid grid-cols-2 gap-3">
            {interestOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => handleInterestToggle(option.value)}
                className={`p-4 rounded-lg font-semibold transition ${
                  formData.interests.includes(option.value)
                    ? 'bg-ochre text-white'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-600'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Step 3: Select Destinations */}
      {step === 3 && (
        <div className="space-y-6">
          <h3 className="text-xl font-bold mb-4">Choose Destinations</h3>
          {interestDestinations.length === 0 ? (
            <p className="text-gray-600 dark:text-gray-400">
              Please select interests first
            </p>
          ) : (
            <div className="space-y-3 max-h-64 overflow-y-auto">
              {interestDestinations.map((destination) => (
                <label
                  key={destination.id}
                  className="flex items-start gap-3 p-3 border border-gray-200 dark:border-gray-700 rounded-lg cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 transition"
                >
                  <input
                    type="checkbox"
                    checked={formData.selectedDestinations.includes(destination.id)}
                    onChange={() => handleDestinationToggle(destination.id)}
                    className="mt-1"
                  />
                  <div className="flex-1">
                    <p className="font-semibold">{destination.name}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {destination.district} • Rating: {destination.rating}
                    </p>
                  </div>
                </label>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Step 4: Review & Generate */}
      {step === 4 && (
        <div className="space-y-6">
          <h3 className="text-xl font-bold mb-4">Your Travel Plan</h3>
          <div className="bg-gray-100 dark:bg-gray-700 p-4 rounded-lg space-y-3">
            <p>
              <strong>Duration:</strong> {formData.duration} days
            </p>
            <p>
              <strong>Budget:</strong> {formData.budget}
            </p>
            <p>
              <strong>Interests:</strong> {formData.interests.join(', ')}
            </p>
            <p>
              <strong>Destinations:</strong> {formData.selectedDestinations.length}
            </p>
          </div>

          {!generatedItinerary && (
            <button
              onClick={handleGenerateItinerary}
              className="w-full bg-ochre hover:bg-orange-600 text-white font-bold py-3 rounded-lg transition"
            >
              Generate Itinerary
            </button>
          )}

          {generatedItinerary && (
            <div className="bg-stone dark:bg-gray-700 p-4 rounded-lg space-y-3">
              <h4 className="font-bold text-lg">Your Itinerary</h4>
              {generatedItinerary.map((day, idx) => (
                <p key={idx} className="text-sm">
                  {day}
                </p>
              ))}
              <div className="flex gap-2 pt-4">
                <button
                  onClick={downloadItinerary}
                  className="flex-1 flex items-center justify-center gap-2 bg-terracotta hover:bg-red-600 text-white font-bold py-2 rounded-lg transition"
                >
                  <Download size={18} />
                  Download
                </button>
                <button className="flex-1 flex items-center justify-center gap-2 bg-teal hover:bg-teal-700 text-white font-bold py-2 rounded-lg transition">
                  <Share2 size={18} />
                  Share
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Navigation Buttons */}
      <div className="flex gap-4 mt-8">
        {step > 1 && (
          <button
            onClick={() => setStep(step - 1)}
            className="flex-1 bg-gray-300 dark:bg-gray-700 hover:bg-gray-400 dark:hover:bg-gray-600 text-gray-900 dark:text-white font-bold py-2 rounded-lg transition"
          >
            Previous
          </button>
        )}
        {step < 4 && (
          <button
            onClick={() => setStep(step + 1)}
            disabled={
              (step === 2 && formData.interests.length === 0) ||
              (step === 3 && formData.selectedDestinations.length === 0)
            }
            className="flex-1 bg-ochre hover:bg-orange-600 disabled:opacity-50 text-white font-bold py-2 rounded-lg transition"
          >
            Next
          </button>
        )}
        {step === 4 && (
          <button
            onClick={handleSavePlan}
            className="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold py-2 rounded-lg transition"
          >
            Save Plan
          </button>
        )}
      </div>
    </div>
  );
};
