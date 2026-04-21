// Helper utilities
export const formatDate = (date: string): string => {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

export const formatCurrency = (amount: string): string => {
  if (amount.includes('₹')) return amount;
  return `₹${amount}`;
};

export const getCrowdColor = (level: 'low' | 'medium' | 'high'): string => {
  switch (level) {
    case 'low':
      return 'bg-green-100 text-green-800';
    case 'medium':
      return 'bg-yellow-100 text-yellow-800';
    case 'high':
      return 'bg-red-100 text-red-800';
  }
};

export const getRatingColor = (rating: number): string => {
  if (rating >= 4.5) return 'text-yellow-500';
  if (rating >= 4) return 'text-yellow-400';
  if (rating >= 3) return 'text-yellow-300';
  return 'text-gray-300';
};

export const truncateText = (text: string, limit: number): string => {
  if (text.length > limit) {
    return text.substring(0, limit) + '...';
  }
  return text;
};

export const generateItinerary = (
  destinations: number[],
  duration: number
): string[] => {
  const itemsPerDay = Math.ceil(destinations.length / duration);
  const itinerary: string[] = [];

  for (let day = 1; day <= duration; day++) {
    const startIdx = (day - 1) * itemsPerDay;
    const endIdx = Math.min(day * itemsPerDay, destinations.length);
    itinerary.push(
      `Day ${day}: Visit destinations ${destinations
        .slice(startIdx, endIdx)
        .join(', ')}`
    );
  }

  return itinerary;
};
