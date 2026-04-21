import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserPreferences } from '../types';

interface GlobalContextType {
  preferences: UserPreferences;
  setLanguage: (lang: 'en' | 'or' | 'hi') => void;
  setTheme: (theme: 'light' | 'dark') => void;
  addFavorite: (destinationId: number) => void;
  removeFavorite: (destinationId: number) => void;
  isFavorite: (destinationId: number) => boolean;
}

const GlobalContext = createContext<GlobalContextType | undefined>(undefined);

export const GlobalProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [preferences, setPreferences] = useState<UserPreferences>(() => {
    const saved = localStorage.getItem('odisha_tourism_user_prefs');
    return saved
      ? JSON.parse(saved)
      : {
          language: 'en',
          theme: 'light',
          favoriteDestinations: [],
        };
  });

  useEffect(() => {
    localStorage.setItem('odisha_tourism_user_prefs', JSON.stringify(preferences));
    // Apply theme
    if (preferences.theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [preferences]);

  const setLanguage = (lang: 'en' | 'or' | 'hi') => {
    setPreferences((prev) => ({ ...prev, language: lang }));
  };

  const setTheme = (theme: 'light' | 'dark') => {
    setPreferences((prev) => ({ ...prev, theme }));
  };

  const addFavorite = (destinationId: number) => {
    setPreferences((prev) => ({
      ...prev,
      favoriteDestinations: [...new Set([...prev.favoriteDestinations, destinationId])],
    }));
  };

  const removeFavorite = (destinationId: number) => {
    setPreferences((prev) => ({
      ...prev,
      favoriteDestinations: prev.favoriteDestinations.filter((id) => id !== destinationId),
    }));
  };

  const isFavorite = (destinationId: number) => {
    return preferences.favoriteDestinations.includes(destinationId);
  };

  return (
    <GlobalContext.Provider
      value={{
        preferences,
        setLanguage,
        setTheme,
        addFavorite,
        removeFavorite,
        isFavorite,
      }}
    >
      {children}
    </GlobalContext.Provider>
  );
};

export const useGlobal = () => {
  const context = useContext(GlobalContext);
  if (!context) {
    throw new Error('useGlobal must be used within GlobalProvider');
  }
  return context;
};
