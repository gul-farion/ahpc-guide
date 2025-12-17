import { useState } from 'react';
import './App.css';
import DesktopBlocker from './components/DesktopBlocker';
import { Routes, Route } from 'react-router-dom';
import MobileNav from './components/MobileNav';
import Home from './pages/Home';
import Staff from './pages/Staff';
import Programs from './pages/Programs';
import Gallery from './pages/Gallery';
import TourGuide from './tour/TourGuide';

// function isMobile() {
//   return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
// }


function App() {
  // const [isMobileDevice] = useState(isMobile());

  // if (!isMobileDevice) {
  //   return <DesktopBlocker />;
  // }

  return (
    <div style={{ paddingBottom: 56 }}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/staff" element={<Staff />} />
        <Route path="/programs" element={<Programs />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/tour" element={<TourGuide />} />
      </Routes>
      <MobileNav />
    </div>
  );
}

export default App
