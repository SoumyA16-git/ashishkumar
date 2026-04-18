
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Services from './components/Services';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import SplineBackground from './components/SplineBackground';

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    // Scroll Proxy Logic:
    // Since the content is pointer-events-none to let the 3D face follow the mouse,
    // the browser sends scroll/wheel events to the background iframe.
    // We catch them here and manually scroll the window.
    
    const handleWheel = (e: WheelEvent) => {
      // Don't intercept if we're scrolling inside a specific interactive element
      const target = e.target as HTMLElement;
      if (target.closest('.pointer-events-auto, a, button, input, textarea')) return;
      
      window.scrollBy({
        top: e.deltaY,
        behavior: 'auto'
      });
    };

    let touchStartY = 0;
    const handleTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0].pageY;
    };

    const handleTouchMove = (e: TouchEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest('.pointer-events-auto, a, button, input, textarea')) return;

      const touchY = e.touches[0].pageY;
      const deltaY = touchStartY - touchY;
      window.scrollBy(0, deltaY);
      touchStartY = touchY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: false });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
    };
  }, []);

  return (
    <div className="relative min-h-screen selection:bg-white selection:text-black bg-transparent overflow-x-hidden">
      <CustomCursor />
      
      {/* 3D Background - Interactive z-index 0 */}
      <SplineBackground />
      
      {/* Content Layer - Passthrough z-index 10 */}
      <div className="relative z-10 w-full pointer-events-none">
        <Navbar scrolled={scrolled} />
        
        <main>
          <Hero />
          <About />
          <Projects />
          <Skills />
          <Experience />
          <Services />
          <Achievements />
          <Contact />
        </main>

        <Footer />
      </div>

      <style>{`
        /* Global rules for interaction passthrough */
        main section, footer { pointer-events: none !important; }
        
        /* Re-enable for specific elements */
        .pointer-events-auto, 
        a, button, input, textarea, .glass, 
        [role="button"], #custom-cursor { 
          pointer-events: auto !important; 
        }

        /* Ensure smooth rendering */
        body { background: #030303; }
        iframe { pointer-events: auto !important; }
      `}</style>
    </div>
  );
};

export default App;
