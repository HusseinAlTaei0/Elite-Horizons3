import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import LightweightBackground from './components/LightweightBackground';
import BackgroundPaths from './components/BackgroundPaths';
import Home from './pages/Home';
import Properties from './pages/Properties';
import Services from './pages/Services';
import Contact from './pages/Contact';
import PropertyDetail from './pages/PropertyDetail';

function BackgroundManager() {
  const location = useLocation();
  const isImageBgRoute = location.pathname === '/' || location.pathname.startsWith('/property/');

  return (
    <>
      {isImageBgRoute ? (
        <div className="fixed inset-0 z-[-10] bg-[#FDFCF8]">
          {/* Fallback color or subtle base for image routes */}
          <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-transparent to-white/40 z-10 pointer-events-none" />
        </div>
      ) : (
        <BackgroundPaths />
      )}
    </>
  );
}

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/properties" element={<Properties />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/property/:id" element={<PropertyDetail />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <div className="relative z-10 min-h-screen bg-[#FDFCF8] text-[#1e293b] font-[family-name:var(--font-family-cairo)] selection:bg-accent-gold/30">
      <Router>
        <BackgroundManager />
        <ScrollToTop />
        <Navbar />
        <main className="relative z-10">
          <AnimatedRoutes />
        </main>
        <Footer />
      </Router>
    </div>
  );
}
