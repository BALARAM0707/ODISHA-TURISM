import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Globe, Moon, Sun } from 'lucide-react';
import { useGlobal } from '../../context/GlobalContext';

export const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { preferences, setLanguage, setTheme } = useGlobal();

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/spiritual', label: 'Spiritual' },
    { path: '/beaches', label: 'Beaches' },
    { path: '/wildlife', label: 'Wildlife' },
    { path: '/culture', label: 'Culture' },
    { path: '/food', label: 'Food' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white dark:bg-gray-900 shadow-md">
      <nav className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-ochre rounded-full flex items-center justify-center text-white font-bold">
              🏛️
            </div>
            <span className="hidden sm:inline font-bold text-lg text-ochre">
              Odisha Tourism
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="text-gray-700 dark:text-gray-300 hover:text-ochre dark:hover:text-terracotta transition"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Controls */}
          <div className="flex gap-4 items-center">
            {/* Language Selector */}
            <div className="relative group">
              <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition">
                <Globe size={20} className="text-ochre" />
              </button>
              <div className="absolute right-0 mt-2 w-32 bg-white dark:bg-gray-800 rounded-lg shadow-lg hidden group-hover:block">
                <button
                  onClick={() => setLanguage('en')}
                  className={`block w-full px-4 py-2 text-left hover:bg-gray-100 dark:hover:bg-gray-700 ${
                    preferences.language === 'en' ? 'text-ochre font-bold' : ''
                  }`}
                >
                  English
                </button>
                <button
                  onClick={() => setLanguage('or')}
                  className={`block w-full px-4 py-2 text-left hover:bg-gray-100 dark:hover:bg-gray-700 ${
                    preferences.language === 'or' ? 'text-ochre font-bold' : ''
                  }`}
                >
                  ଓଡ଼ିଆ
                </button>
                <button
                  onClick={() => setLanguage('hi')}
                  className={`block w-full px-4 py-2 text-left hover:bg-gray-100 dark:hover:bg-gray-700 ${
                    preferences.language === 'hi' ? 'text-ochre font-bold' : ''
                  }`}
                >
                  हिंदी
                </button>
              </div>
            </div>

            {/* Theme Toggle */}
            <button
              onClick={() => setTheme(preferences.theme === 'light' ? 'dark' : 'light')}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition"
            >
              {preferences.theme === 'light' ? (
                <Moon size={20} className="text-ochre" />
              ) : (
                <Sun size={20} className="text-terracotta" />
              )}
            </button>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="block px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded transition"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
};
