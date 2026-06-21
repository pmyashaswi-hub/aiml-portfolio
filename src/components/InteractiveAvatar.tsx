'use client';

import React, { useState, useRef } from 'react';

export function InteractiveAvatar() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  // Handle mouse movement for 3D tilt and sheen spotlight
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    
    // Mouse position relative to the container element
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Coordinates from -0.5 to 0.5 relative to center
    const tiltX = (y / rect.height) - 0.5;
    const tiltY = (x / rect.width) - 0.5;
    
    // Tilt angle multiplier (max tilt of 10 degrees)
    const maxTilt = 10;
    
    setCoords({ x, y });
    setTilt({
      x: -tiltX * maxTilt,
      y: tiltY * maxTilt,
    });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ x: 0, y: 0 });
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-3xl p-1 bg-gradient-to-tr from-accent-cyan via-accent-violet to-accent-emerald shadow-2xl overflow-hidden group select-none transition-all duration-300 ease-out animate-float"
      style={{
        transform: isHovered
          ? `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale3d(1.02, 1.02, 1.02)`
          : 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
        transformStyle: 'preserve-3d',
        boxShadow: isHovered 
          ? '0 25px 50px -12px rgba(6, 182, 212, 0.25), 0 0 40px -5px rgba(139, 92, 246, 0.2)'
          : '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
      }}
    >
      {/* Outer pulse neon border glow */}
      <div 
        className="absolute inset-0 bg-gradient-to-tr from-accent-cyan via-accent-violet to-accent-emerald opacity-0 group-hover:opacity-35 transition-opacity duration-500 animate-pulse" 
        style={{ transform: 'translateZ(10px)' }}
      />

      {/* Container wrapper for image */}
      <div 
        className="w-full h-full rounded-[22px] bg-slate-950 border border-white/10 relative overflow-hidden flex items-center justify-center transition-transform duration-300 ease-out"
        style={{ 
          transform: 'translateZ(20px)',
          transformStyle: 'preserve-3d',
        }}
      >
        {/* The original uploaded sketch image with its hand-drawn eyelashes and face intact */}
        <img
          src="/anime_cyber_avatar.png"
          alt="Anime Boy Avatar"
          className="w-full h-full object-cover select-none pointer-events-none transition-transform duration-300 ease-out"
          style={{ transform: isHovered ? 'scale(1.03) translateZ(10px)' : 'scale(1) translateZ(0px)' }}
        />

        {/* Dynamic Sheen/Spotlight reflection overlay */}
        {isHovered && (
          <div
            className="absolute inset-0 pointer-events-none transition-opacity duration-300 mix-blend-overlay"
            style={{
              background: `radial-gradient(circle 120px at ${coords.x}px ${coords.y}px, rgba(255, 255, 255, 0.18) 0%, rgba(255, 255, 255, 0) 80%)`,
              zIndex: 10,
            }}
          />
        )}

        {/* Ambient Grid overlay for tech look matching portfolio */}
        <div className="absolute inset-0 opacity-5 pointer-events-none grid-bg-pattern" />
      </div>
    </div>
  );
}
