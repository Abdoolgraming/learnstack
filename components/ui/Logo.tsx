import React from 'react';

export const Logo = ({ className = "w-10 h-10" }: { className?: string }) => (
  <svg viewBox="0 0 200 200" className={className} xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="logo-cyan" x1="50" y1="0" x2="150" y2="200" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#3CE1F7" />
        <stop offset="100%" stopColor="#06b6d4" />
      </linearGradient>
      <linearGradient id="logo-dark" x1="50" y1="0" x2="150" y2="200" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#1e3a8a" />
        <stop offset="100%" stopColor="#172554" />
      </linearGradient>
      <filter id="glow-cyan" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="5" result="blur" />
        <feComposite in="SourceGraphic" in2="blur" operator="over" />
      </filter>
    </defs>
    
    {/* Background Network Mesh */}
    <g opacity="0.3">
      <circle cx="100" cy="100" r="90" stroke="url(#logo-cyan)" strokeWidth="0.5" fill="none" />
      <path d="M100 10 L100 190 M10 100 L190 100" stroke="url(#logo-cyan)" strokeWidth="0.5" />
      <circle cx="100" cy="10" r="2" fill="#3CE1F7" />
      <circle cx="190" cy="100" r="2" fill="#3CE1F7" />
      <circle cx="100" cy="190" r="2" fill="#3CE1F7" />
      <circle cx="10" cy="100" r="2" fill="#3CE1F7" />
      <path d="M36 36 L164 164 M36 164 L164 36" stroke="url(#logo-cyan)" strokeWidth="0.5" strokeDasharray="4 4" />
    </g>
    
    {/* Back Arrow (Dark Blue - Represents the 'L' Foundation) */}
    <path 
      d="M70 160 H130 V120 H150 L100 50 L50 120 H70 V160Z" 
      fill="url(#logo-dark)" 
      transform="translate(-15, 10)"
      opacity="0.9"
    />

    {/* Front Arrow (Cyan - Represents Growth/Stack) */}
    <path 
      d="M80 150 V100 H60 L110 30 L160 100 H140 V150 H80Z" 
      fill="url(#logo-cyan)" 
      filter="url(#glow-cyan)"
      transform="translate(0, 0)"
    />
    
    {/* Tech Node Accent */}
    <circle cx="110" cy="30" r="3" fill="#fff" />
  </svg>
);