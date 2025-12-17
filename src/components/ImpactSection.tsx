'use client';
import React, { useState, useEffect, useRef } from 'react';

const ImpactSection = () => {
  const [counters, setCounters] = useState({
    bachelor: 0,
    highSchool: 0,
    masterPhd: 0,
    professionals: 0
  });
  
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  // Animation function for counting up
  const animateCounter = (key: keyof typeof counters, target: number, duration = 2000) => {
    const startTime = Date.now();
    const startValue = 0;
    
    const updateCounter = () => {
      const currentTime = Date.now();
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing function for smooth animation
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      const currentValue = Math.floor(startValue + (target - startValue) * easeOutQuart);
      
      setCounters(prev => ({
        ...prev,
        [key]: currentValue
      }));
      
      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      }
    };
    
    requestAnimationFrame(updateCounter);
  };

  // Intersection Observer to trigger animation when section is visible
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
          
          // Start all counter animations with slight delays
          setTimeout(() => animateCounter('bachelor', 4600, 2500), 200);
          setTimeout(() => animateCounter('highSchool', 320, 2000), 400);
          setTimeout(() => animateCounter('masterPhd', 14, 1800), 600);
          setTimeout(() => animateCounter('professionals', 20, 1600), 800);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [isVisible]);

  return (
    <div 
      ref={sectionRef}
      className="w-full bg-black py-32 px-4 lg:px-8 bg-cover bg-center bg-no-repeat relative"
      style={{
        backgroundImage: "url('/Impact.svg')"
      }}
    >
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col items-center justify-center my-24">
          {/* Header */}
          <div className="text-center mb-24">
            <h2 className="text-6xl md:text-7xl font-bold text-white tracking-wider">
              IMPACT
            </h2>
          </div>

        {/* Counter Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4">
          {/* Bachelor Students */}
          <div className="text-center">
            <div className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-cyan-400 to-white bg-clip-text text-transparent mb-4 font-mono">
              {(counters.bachelor)}<span className="text-[#FFB972]">+</span>
            </div>
            <div className="text-xl text-gray-300 font-medium">
              Bachelor Students
            </div>
          </div>

          {/* High School Students */}
          <div className="text-center">
            <div className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-cyan-400 to-white bg-clip-text text-transparent mb-4 font-mono">
              {(counters.highSchool)}<span className="text-[#FFB972]">+</span>
            </div>
            <div className="text-xl text-gray-300 font-medium">
              High School Students
            </div>
          </div>

          {/* Master & PhD Students */}
          <div className="text-center">
            <div className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-cyan-400 to-white bg-clip-text text-transparent mb-4 font-mono">
              {counters.masterPhd}<span className="text-[#FFB972]">+</span>
            </div>
            <div className="text-xl text-gray-300 font-medium">
              Master & PhD Students
            </div>
          </div>

          {/* Professionals */}
          <div className="text-center">
            <div className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-cyan-400 to-white bg-clip-text text-transparent mb-4 font-mono">
              {counters.professionals}<span className="text-[#FFB972]">+</span>
            </div>
            <div className="text-xl text-gray-300 font-medium">
              Professionals
            </div>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
};

export default ImpactSection;