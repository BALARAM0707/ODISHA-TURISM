import { Destination, Event, Restaurant, Review, TravelPlan } from '../types';

// Database keys for localStorage
const DB_KEYS = {
  DESTINATIONS: 'odisha_tourism_destinations',
  EVENTS: 'odisha_tourism_events',
  RESTAURANTS: 'odisha_tourism_restaurants',
  REVIEWS: 'odisha_tourism_reviews',
  TRAVEL_PLANS: 'odisha_tourism_travel_plans',
  USER_PREFS: 'odisha_tourism_user_prefs',
};

// Initialize database with seed data
export const initializeDatabase = () => {
  // Check if data already exists
  if (localStorage.getItem(DB_KEYS.DESTINATIONS)) {
    return;
  }

  // Seed destinations
  const destinations: Destination[] = [
    // Spiritual Tourism
    {
      id: 1,
      name: 'Jagannath Temple',
      category: 'spiritual',
      district: 'Puri',
      description: 'One of the Four Dhams in India, famous for the annual Rath Yatra festival. Ancient temple with intricate stone carvings.',
      location: '19.8124°N, 85.8313°E',
      best_time: 'October to February',
      entry_fee: 'Free',
      timings: '5:30 AM - 9:00 PM',
      crowd_level: 'high',
      rating: 4.8,
      image_url: 'https://images.unsplash.com/photo-1569163139394-de4798aa62b6?w=800',
      created_at: new Date().toISOString(),
    },
    {
      id: 2,
      name: 'Konark Sun Temple',
      category: 'spiritual',
      district: 'Konark',
      description: 'UNESCO World Heritage Site built in the 13th century in the form of a chariot. Marvel of ancient Indian architecture.',
      location: '19.8877°N, 86.0945°E',
      best_time: 'October to February',
      entry_fee: '₹40 (Indians), ₹600 (Foreigners)',
      timings: '6:00 AM - 6:00 PM',
      crowd_level: 'medium',
      rating: 4.9,
      image_url: 'https://images.unsplash.com/photo-1548013146-72424faed767?w=800',
      created_at: new Date().toISOString(),
    },
    {
      id: 3,
      name: 'Lingaraj Temple',
      category: 'spiritual',
      district: 'Bhubaneswar',
      description: '11th century temple dedicated to Lord Shiva. One of the largest temples in Odisha with intricate sculptures.',
      location: '20.2359°N, 85.8281°E',
      best_time: 'October to February',
      entry_fee: 'Free',
      timings: '5:00 AM - 9:00 PM',
      crowd_level: 'medium',
      rating: 4.7,
      image_url: 'https://images.unsplash.com/photo-1569163139211-46e24d41f0e8?w=800',
      created_at: new Date().toISOString(),
    },

    // Beach Tourism
    {
      id: 4,
      name: 'Puri Beach',
      category: 'beach',
      district: 'Puri',
      description: 'Golden sandy beach with calm waters. Perfect for swimming and beach activities. Part of the Golden Triangle tourism.',
      location: '19.8047°N, 85.8355°E',
      best_time: 'October to March',
      entry_fee: 'Free',
      timings: '6:00 AM - 6:00 PM',
      crowd_level: 'high',
      rating: 4.5,
      image_url: 'https://images.unsplash.com/photo-1503803548695-659e2f17b50d?w=800',
      created_at: new Date().toISOString(),
    },
    {
      id: 5,
      name: 'Chandrabhaga Beach',
      category: 'beach',
      district: 'Konark',
      description: 'Scenic beach near Konark Sun Temple, ideal for sunrise viewing. Less crowded than Puri Beach.',
      location: '19.9000°N, 86.1000°E',
      best_time: 'October to March',
      entry_fee: 'Free',
      timings: '5:30 AM - 6:30 PM',
      crowd_level: 'low',
      rating: 4.6,
      image_url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800',
      created_at: new Date().toISOString(),
    },
    {
      id: 6,
      name: 'Gopalpur Beach',
      category: 'beach',
      district: 'Ganjam',
      description: 'Peaceful beach with water sports facilities. Known as "Queen of Beaches" of Odisha.',
      location: '19.1728°N, 84.7852°E',
      best_time: 'October to March',
      entry_fee: 'Free',
      timings: '6:00 AM - 6:00 PM',
      crowd_level: 'low',
      rating: 4.4,
      image_url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
      created_at: new Date().toISOString(),
    },

    // Wildlife
    {
      id: 7,
      name: 'Chilika Lake',
      category: 'wildlife',
      district: 'Khordha',
      description: "Asia's largest brackish water lagoon. Famous for dolphin watching and migratory birds.",
      location: '19.7333°N, 85.3667°E',
      best_time: 'October to February',
      entry_fee: '₹100 (per person for boat ride)',
      timings: '6:00 AM - 5:00 PM',
      crowd_level: 'medium',
      rating: 4.7,
      image_url: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800',
      created_at: new Date().toISOString(),
    },
    {
      id: 8,
      name: 'Simlipal Tiger Reserve',
      category: 'wildlife',
      district: 'Mayurbhanj',
      description: 'Wildlife sanctuary with Bengal tigers, elephants, and diverse flora. Safari and trekking available.',
      location: '22.5522°N, 87.3500°E',
      best_time: 'November to June',
      entry_fee: '₹100 (entry), Safari prices vary',
      timings: '6:00 AM - 12:00 PM, 3:00 PM - 6:00 PM',
      crowd_level: 'low',
      rating: 4.6,
      image_url: 'https://images.unsplash.com/photo-1516426122078-8023e26fdaf1?w=800',
      created_at: new Date().toISOString(),
    },
    {
      id: 9,
      name: 'Bhitarkanika National Park',
      category: 'wildlife',
      district: 'Kendrapara',
      description: 'Home to saltwater crocodiles and mangrove forests. Unique ecosystem with diverse wildlife.',
      location: '20.7000°N, 87.5000°E',
      best_time: 'November to May',
      entry_fee: '₹150 (entry), Boat rides: ₹300-500',
      timings: '6:00 AM - 5:00 PM',
      crowd_level: 'low',
      rating: 4.5,
      image_url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
      created_at: new Date().toISOString(),
    },
  ];

  const events: Event[] = [
    {
      id: 1,
      name: 'Rath Yatra',
      category: 'spiritual',
      date_start: '2024-07-15',
      date_end: '2024-07-15',
      location: 'Puri',
      description: 'The festival of chariots where the deities are taken out in grand processions.',
      significance: 'One of the four most sacred Hindu pilgrimages',
      created_at: new Date().toISOString(),
    },
    {
      id: 2,
      name: 'Konark Dance Festival',
      category: 'cultural',
      date_start: '2024-12-01',
      date_end: '2024-12-05',
      location: 'Konark',
      description: 'Classical dance performances by renowned artists from across India.',
      significance: 'Celebration of Indian classical dance and culture',
      created_at: new Date().toISOString(),
    },
    {
      id: 3,
      name: 'Puri Beach Festival',
      category: 'cultural',
      date_start: '2024-11-01',
      date_end: '2024-11-05',
      location: 'Puri Beach',
      description: 'Beach festival with art, culture, music, and food experiences.',
      significance: 'Promoting tourism and local culture',
      created_at: new Date().toISOString(),
    },
  ];

  const restaurants: Restaurant[] = [
    {
      id: 1,
      name: 'Jagannath Temple Restaurant',
      location: 'Puri',
      cuisine_type: 'Odia',
      specialty_dish: 'Dalma, Pakhala Bhata, Prasad',
      rating: 4.4,
      price_range: 'budget',
      contact: '+91-6752-XXX-XXX',
      created_at: new Date().toISOString(),
    },
    {
      id: 2,
      name: 'Konark Traditional Foods',
      location: 'Konark',
      cuisine_type: 'Odia',
      specialty_dish: 'Chhena Poda, Local Fish Curry',
      rating: 4.5,
      price_range: 'mid-range',
      contact: '+91-6756-XXX-XXX',
      created_at: new Date().toISOString(),
    },
    {
      id: 3,
      name: 'Bhubaneswar Heritage Foods',
      location: 'Bhubaneswar',
      cuisine_type: 'Odia',
      specialty_dish: 'Dalma, Machcha Besara, Khichdi',
      rating: 4.6,
      price_range: 'mid-range',
      contact: '+91-6754-XXX-XXX',
      created_at: new Date().toISOString(),
    },
  ];

  // Save to localStorage
  localStorage.setItem(DB_KEYS.DESTINATIONS, JSON.stringify(destinations));
  localStorage.setItem(DB_KEYS.EVENTS, JSON.stringify(events));
  localStorage.setItem(DB_KEYS.RESTAURANTS, JSON.stringify(restaurants));
  localStorage.setItem(DB_KEYS.REVIEWS, JSON.stringify([]));
  localStorage.setItem(DB_KEYS.TRAVEL_PLANS, JSON.stringify([]));
};

// Get all destinations
export const getDestinations = (): Destination[] => {
  const data = localStorage.getItem(DB_KEYS.DESTINATIONS);
  return data ? JSON.parse(data) : [];
};

// Get destinations by category
export const getDestinationsByCategory = (category: string): Destination[] => {
  return getDestinations().filter((d) => d.category === category);
};

// Get single destination
export const getDestinationById = (id: number): Destination | undefined => {
  return getDestinations().find((d) => d.id === id);
};

// Search destinations
export const searchDestinations = (query: string): Destination[] => {
  const lowerQuery = query.toLowerCase();
  return getDestinations().filter(
    (d) =>
      d.name.toLowerCase().includes(lowerQuery) ||
      d.description.toLowerCase().includes(lowerQuery) ||
      d.district.toLowerCase().includes(lowerQuery)
  );
};

// Get all events
export const getEvents = (): Event[] => {
  const data = localStorage.getItem(DB_KEYS.EVENTS);
  return data ? JSON.parse(data) : [];
};

// Get all restaurants
export const getRestaurants = (): Restaurant[] => {
  const data = localStorage.getItem(DB_KEYS.RESTAURANTS);
  return data ? JSON.parse(data) : [];
};

// Get reviews for a destination
export const getReviewsByDestination = (destinationId: number): Review[] => {
  const reviews: Review[] = JSON.parse(localStorage.getItem(DB_KEYS.REVIEWS) || '[]');
  return reviews.filter((r) => r.destination_id === destinationId);
};

// Add a review
export const addReview = (review: Omit<Review, 'id' | 'created_at'>): Review => {
  const reviews: Review[] = JSON.parse(localStorage.getItem(DB_KEYS.REVIEWS) || '[]');
  const newReview: Review = {
    ...review,
    id: Math.max(0, ...reviews.map((r) => r.id)) + 1,
    created_at: new Date().toISOString(),
  };
  reviews.push(newReview);
  localStorage.setItem(DB_KEYS.REVIEWS, JSON.stringify(reviews));
  return newReview;
};

// Get average rating for destination
export const getDestinationAverageRating = (destinationId: number): number => {
  const reviews = getReviewsByDestination(destinationId);
  if (reviews.length === 0) return 0;
  const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
  return sum / reviews.length;
};

// Get travel plans
export const getTravelPlans = (): TravelPlan[] => {
  const data = localStorage.getItem(DB_KEYS.TRAVEL_PLANS);
  return data ? JSON.parse(data) : [];
};

// Save travel plan
export const saveTravelPlan = (plan: Omit<TravelPlan, 'id' | 'created_at'>): TravelPlan => {
  const plans: TravelPlan[] = JSON.parse(localStorage.getItem(DB_KEYS.TRAVEL_PLANS) || '[]');
  const newPlan: TravelPlan = {
    ...plan,
    id: Math.random().toString(36).substr(2, 9),
    created_at: new Date().toISOString(),
  };
  plans.push(newPlan);
  localStorage.setItem(DB_KEYS.TRAVEL_PLANS, JSON.stringify(plans));
  return newPlan;
};
