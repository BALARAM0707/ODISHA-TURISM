// Database Models
export interface Destination {
  id: number;
  name: string;
  category: 'spiritual' | 'beach' | 'wildlife' | 'cultural' | 'food';
  district: string;
  description: string;
  location: string;
  best_time: string;
  entry_fee: string;
  timings: string;
  crowd_level: 'low' | 'medium' | 'high';
  rating: number;
  image_url: string;
  created_at: string;
}

export interface Event {
  id: number;
  name: string;
  category: string;
  date_start: string;
  date_end: string;
  location: string;
  description: string;
  significance: string;
  created_at: string;
}

export interface Restaurant {
  id: number;
  name: string;
  location: string;
  cuisine_type: string;
  specialty_dish: string;
  rating: number;
  price_range: 'budget' | 'mid-range' | 'premium';
  contact: string;
  created_at: string;
}

export interface Review {
  id: number;
  destination_id: number;
  user_name: string;
  rating: number;
  comment: string;
  created_at: string;
}

export interface TravelPlan {
  id: string;
  duration: number;
  budget: string;
  interests: string[];
  destinations: number[];
  created_at: string;
}

export interface UserPreferences {
  language: 'en' | 'or' | 'hi';
  theme: 'light' | 'dark';
  favoriteDestinations: number[];
}
