import React, { useState, useEffect } from 'react';

const SPLINE_URL = ""; // Paste your Spline embed URL here to enable 3D background

const SplineBackground: React.FC = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    const timer = setTimeout(() => setIsLoaded(true), 500);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', checkMobile);
    };
  }, []);

  // On mobile or when no Spline URL, show a simple gradient background
  if (isMobile || !SPLINE_URL) {
    return (
      <div className="fixed inset-0 -z-10 w-full h-full bg-[#030303]">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a1a] via-[#030303] to-[#030303]" />
      </div>
    );
  }

  return (
    <div
      className="fixed inset-0 -z-10 w-full h-full overflow-hidden bg-[#030303]"
      style={{ isolation: 'isolate', contain: 'strict' }}
    >
      <div className={`relative w-full h-full transition-opacity duration-1000 ease-in-out ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
        <iframe
          src={SPLINE_URL}
          frameBorder="0"
          width="100%"
          height="100%"
          className="absolute inset-0 w-full h-[110%] scale-[1.3] md:scale-[1.4] origin-center translate-y-[-2%] pointer-events-none"
          title="Spline 3D Scene"
          style={{ willChange: 'transform' }}
          onLoad={() => setIsLoaded(true)}
        ></iframe>
      </div>

      {/* Cinematic Overlays */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#030303] via-transparent to-[#030303] opacity-50"></div>
        <div className="absolute inset-0 shadow-[inset_0_0_150px_rgba(0,0,0,0.8)]"></div>
      </div>
    </div>
  );
};

export default SplineBackground;
