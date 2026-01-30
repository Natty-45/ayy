import React, { useEffect, useState } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import SoftwarePage from './pages/SoftwarePage';
import ServicesPage from './pages/ServicesPage';
import WorkPage from './pages/WorkPage';
import ProjectDetailsPage from './pages/ProjectDetailsPage';
import ContactPage from './pages/ContactPage';
import PricingPage from './pages/PricingPage';
import { Division } from './types';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const AppContent = () => {
  const location = useLocation();
  const [division, setDivision] = useState<Division>(Division.MARKETING);

  // Determine division based on path
  useEffect(() => {
    if (location.pathname.startsWith('/software')) {
      setDivision(Division.SOFTWARE);
    } else {
      setDivision(Division.MARKETING);
    }
  }, [location.pathname]);

  return (
    <div className="font-sans antialiased selection:bg-brand-primary selection:text-white">
      <ScrollToTop />
      <Navigation currentDivision={division} />
      
      <main>
        <Routes>
          {/* Marketing Routes */}
          <Route path="/" element={<HomePage />} />
          <Route path="/services" element={<ServicesPage division={Division.MARKETING} />} />
          <Route path="/work" element={<WorkPage division={Division.MARKETING} />} />
          <Route path="/work/:id" element={<ProjectDetailsPage division={Division.MARKETING} />} />
          <Route path="/pricing" element={<PricingPage division={Division.MARKETING} />} />
          
          {/* Software Routes */}
          <Route path="/software" element={<SoftwarePage />} />
          <Route path="/software/services" element={<ServicesPage division={Division.SOFTWARE} />} />
          <Route path="/software/work" element={<WorkPage division={Division.SOFTWARE} />} />
          <Route path="/software/work/:id" element={<ProjectDetailsPage division={Division.SOFTWARE} />} />
          <Route path="/software/pricing" element={<PricingPage division={Division.SOFTWARE} />} />

          {/* Shared Routes */}
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </main>

      <Footer division={division} />
    </div>
  );
};

const App = () => {
  return (
    <Router>
      <AppContent />
    </Router>
  );
};

export default App;