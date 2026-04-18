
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
import WhatsAppButton from './components/WhatsAppButton';

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div className="relative min-h-screen selection:bg-white selection:text-black bg-transparent overflow-x-hidden">
      <CustomCursor />
      
      {/* 3D Background - purely decorative, no interaction */}
      <SplineBackground />
      
      {/* Content Layer - fully interactive */}
      <div className="relative z-10 w-full">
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

      {/* Floating WhatsApp Button */}
      <WhatsAppButton />

      <style>{`
        body { background: #030303; }
      `}</style>
    </div>
  );
};

export default App;
