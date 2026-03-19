
import React from 'react';

interface LogoProps {
  className?: string;
  color?: string;
}

const Logo: React.FC<LogoProps> = ({ className = "w-10 h-10", color = "#FFFEF4" }) => {
  return (
    <svg 
      viewBox="0 0 100 100" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg" 
      className={className}
    >
      {/* Stylized 'N' formed by interlacing threads */}
      <path 
        d="M30 20V80" 
        stroke={color} 
        strokeWidth="4" 
        strokeLinecap="round"
      />
      <path 
        d="M70 20V80" 
        stroke={color} 
        strokeWidth="4" 
        strokeLinecap="round"
      />
      {/* The weaving diagonal */}
      <path 
        d="M30 20L70 80" 
        stroke={color} 
        strokeWidth="4" 
        strokeLinecap="round"
        strokeDasharray="15 5"
      />
      {/* Decorative weave elements */}
      <path 
        d="M20 40H80" 
        stroke={color} 
        strokeWidth="1" 
        strokeOpacity="0.3"
      />
      <path 
        d="M20 60H80" 
        stroke={color} 
        strokeWidth="1" 
        strokeOpacity="0.3"
      />
    </svg>
  );
};

export default Logo;
