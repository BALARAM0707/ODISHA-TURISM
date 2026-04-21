import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { GlobalProvider } from './context/GlobalContext';
import { Header } from './components/common/Header';
import { Footer } from './components/common/Footer';
import { FloatingPlannerButton } from './components/FloatingPlannerButton';
import { Home } from './pages/Home';
import { Spiritual } from './pages/Spiritual';
import { Beaches } from './pages/Beaches';
import { Wildlife } from './pages/Wildlife';
import { Culture } from './pages/Culture';
import { initializeDatabase } from './utils/database';
import './App.css';

function AppContent() {
  useEffect(() => {
    // Initialize database on app load
    initializeDatabase();
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
      <Header />
      
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/spiritual" element={<Spiritual />} />
          <Route path="/beaches" element={<Beaches />} />
          <Route path="/wildlife" element={<Wildlife />} />
          <Route path="/culture" element={<Culture />} />
          <Route path="/food" element={<Culture />} /> {/* Reuse Culture page for food */}
        </Routes>
      </main>

      <Footer />
      <FloatingPlannerButton />
    </div>
  );
}

function App() {
  return (
    <GlobalProvider>
      <Router>
        <AppContent />
      </Router>
    </GlobalProvider>
  );
}

export default App;
