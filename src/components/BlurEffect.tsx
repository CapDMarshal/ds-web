"use client";

import React from 'react';

type BlurEffectProps = {
  className?: string;
  intensity?: number;
  position?: 'top' | 'bottom' | 'left' | 'right';
};

const BlurEffect = ({
  className = '',
  intensity = 50,
  position = 'bottom'   
}: BlurEffectProps) => {
  const intensityFactor = intensity / 50;
  
  // Create progressive blur layers
  const blurLayers = [
    { blur: `${1 * intensityFactor}px`, maskStart: 0, maskEnd: 25, zIndex: 1 },
    { blur: `${3 * intensityFactor}px`, maskStart: 25, maskEnd: 75, zIndex: 2 },
    { blur: `${6 * intensityFactor}px`, maskStart: 75, maskEnd: 100, zIndex: 3 },
  ];

  const positionClasses = {
    bottom: 'bottom-0 left-0 right-0',
    top: 'top-0 left-0 right-0',
    left: 'left-0 top-0 bottom-0',
    right: 'right-0 top-0 bottom-0'
  };

  const gradientDirection = {
    bottom: 'to bottom',
    top: 'to top',
    left: 'to left',
    right: 'to right'
  };

  return (
    <div className={`absolute ${positionClasses[position]} z-10 ${className}`}>
      {blurLayers.map((layer, index) => (
        <div
          key={index}
          className="absolute inset-0 pointer-events-none"
          style={{
            zIndex: layer.zIndex,
            backdropFilter: `blur(${layer.blur})`,
            WebkitBackdropFilter: `blur(${layer.blur})`,
            maskImage: `linear-gradient(${gradientDirection[position]}, transparent ${layer.maskStart}%, black ${layer.maskEnd}%)`,
            WebkitMaskImage: `linear-gradient(${gradientDirection[position]}, transparent ${layer.maskStart}%, black ${layer.maskEnd}%)`
          }}
        />
      ))}
      
      {/* Fallback gradient overlay for browsers that don't support backdrop-filter */}
      <div
        className="absolute inset-0 pointer-events-none backdrop-filter-fallback"
        style={{
          background: `linear-gradient(${gradientDirection[position] === 'to bottom' ? 'to top' : 
                                      gradientDirection[position] === 'to top' ? 'to bottom' : 
                                      gradientDirection[position] === 'to left' ? 'to right' : 'to left'}, 
            rgba(0,0,0,${(intensity / 100) * 0.6}) 0%, 
            rgba(0,0,0,${(intensity / 100) * 0.3}) 50%,
            transparent 100%)`,
          zIndex: 0
        }}
      />
      
      <style jsx>{`
        /* Hide fallback when backdrop-filter is supported */
        @supports (backdrop-filter: blur(1px)) {
          .backdrop-filter-fallback {
            display: none;
          }
        }
        
        /* Show fallback when backdrop-filter is not supported */
        @supports not (backdrop-filter: blur(1px)) {
          .backdrop-filter-fallback {
            display: block !important;
          }
        }
      `}</style>
    </div>
  );
};

export default BlurEffect;
