
import React, { useState, useEffect } from 'react';

const SplineBackground: React.FC = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div 
      className="fixed inset-0 -z-10 w-full h-full overflow-hidden bg-[#030303]"
      style={{ isolation: 'isolate' }}
    >
      {/* 
          Clipper Layer: 
          We scale the iframe and translate it slightly to hide the branding 
          usually located at the bottom right.
      */}
      <div className={`relative w-full h-full transition-opacity duration-1000 ease-in-out ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
        <iframe 
          src="https://my.spline.design/aidatamodelinteraction-hqk3yu3oZgocYgqkG610yAMP/" 
          frameBorder="0" 
          width="100%" 
          height="100%"
          className="absolute inset-0 w-full h-[110%] scale-[1.3] md:scale-[1.4] origin-center translate-y-[-2%] pointer-events-auto"
          title="Spline 3D Scene"
          onLoad={() => setIsLoaded(true)}
        ></iframe>
      </div>

      {/* Cinematic Overlays - ensure they don't block interaction */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#030303] via-transparent to-[#030303] opacity-50"></div>
        <div className="absolute inset-0 shadow-[inset_0_0_150px_rgba(0,0,0,0.8)]"></div>
      </div>
    </div>
  );
};

export default SplineBackground;
