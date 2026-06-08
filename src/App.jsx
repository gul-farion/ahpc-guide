import './App.css';
import { useState, useEffect } from 'react';
import DesktopBlocker from './components/DesktopBlocker';
import { Routes, Route } from 'react-router-dom';
import MobileNav from './components/MobileNav';
import Home from './pages/Home';
import Staff from './pages/Staff';
import Programs from './pages/Programs';
import Gallery from './pages/Gallery';
import TourGuide from './tour/TourGuide';
// New pages
import Timeline from './pages/Timeline';
import Testimonials from './pages/Testimonials';
import Contact from './pages/Contact';
// Mobile detection hook
import { useIsMobile } from './hooks/useIsMobile';
import PageWrapper from './components/PageWrapper';

function App() {
  const isMobile = useIsMobile();
  const [isDark, setIsDark] = useState(() => {
    const stored = localStorage.getItem('theme');
    if (stored) return stored === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.setAttribute('data-theme', 'dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  if (!isMobile) {
    return <DesktopBlocker />;
  }

  return (
    <div className="app">
      <PageWrapper>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/staff" element={<Staff />} />
          <Route path="/programs" element={<Programs />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/tour" element={<TourGuide />} />
          <Route path="/timeline" element={<Timeline />} />
          <Route path="/testimonials" element={<Testimonials />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </PageWrapper>
      <MobileNav />
      {/* Dark mode toggle */}
      {/* <button
        className="dark-toggle"
        onClick={() => setIsDark(!isDark)}
        aria-label="Переключить тему"
      >
        {isDark ? '☀️' : '🌙'}
      </button> */}
    </div>
  );
}

export default App
