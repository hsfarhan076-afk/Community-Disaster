import React from 'react';

interface ProjectLogoProps {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'light' | 'dark';
  className?: string;
}

export const ProjectLogo: React.FC<ProjectLogoProps> = ({
  size = 'md',
  variant = 'light',
  className = '',
}) => {
  const dimensions = {
    sm: 'w-8 h-8',
    md: 'w-9 h-9',
    lg: 'w-12 h-12',
  }[size];

  const shieldFill = variant === 'dark' ? '#0EA5E9' : '#0284C7';

  return (
    <div
      className={`relative inline-flex items-center justify-center shrink-0 select-none ${dimensions} ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        {/* Minimal Shield */}
        <path
          d="M32 5L11 14V29.5C11 43.6 20 55.6 32 59.5C44 55.6 53 43.6 53 29.5V14L32 5Z"
          fill={shieldFill}
        />
        {/* Signal Arc */}
        <path
          d="M21 22C24 19.2 27.8 17.6 32 17.6C36.2 17.6 40 19.2 43 22"
          stroke="#FFFFFF"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        {/* Location Pin */}
        <path
          d="M32 24.5C27.6 24.5 24 28.1 24 32.5C24 38.3 32 46.5 32 46.5C32 46.5 40 38.3 40 32.5C40 28.1 36.4 24.5 32 24.5ZM32 35.5C30.3 35.5 29 34.2 29 32.5C29 30.8 30.3 29.5 32 29.5C33.7 29.5 35 30.8 35 32.5C35 34.2 33.7 35.5 32 35.5Z"
          fill="#FFFFFF"
        />
      </svg>
    </div>
  );
};

/**
 * Soft aqua, mint green, and light cyan abstract liquid-gradient curved overlay
 * matching the uploaded reference image's organic flowing lobes and blurred transitions.
 */
export const SubtleHeroCurves: React.FC = () => {
  return (
    <div
      className="absolute inset-0 pointer-events-none overflow-hidden select-none"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 800"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute inset-0 w-full h-full object-cover opacity-55"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <radialGradient id="topRightCyan" cx="85%" cy="15%" r="55%">
            <stop offset="0%" stopColor="#7DF3F5" stopOpacity="0.85" />
            <stop offset="55%" stopColor="#9AEFF0" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#E6FBF8" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="upperLeftTealLobe" cx="28%" cy="14%" r="36%">
            <stop offset="0%" stopColor="#65CBC5" stopOpacity="0.65" />
            <stop offset="65%" stopColor="#A6E6DC" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#DCF7EE" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="centerMintSphere" cx="49%" cy="46%" r="34%">
            <stop offset="0%" stopColor="#E0FBF5" stopOpacity="0.75" />
            <stop offset="65%" stopColor="#8FD8CF" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#C8F0DF" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="bottomCreamMint" cx="56%" cy="86%" r="52%">
            <stop offset="0%" stopColor="#F7FDEC" stopOpacity="0.9" />
            <stop offset="60%" stopColor="#D6F3CE" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#97DCC8" stopOpacity="0.2" />
          </radialGradient>
        </defs>
        <rect width="1440" height="800" fill="url(#topRightCyan)" />
        <rect width="1440" height="800" fill="url(#bottomCreamMint)" />
        <ellipse cx="410" cy="110" rx="340" ry="210" fill="url(#upperLeftTealLobe)" />
        <ellipse cx="710" cy="370" rx="360" ry="250" fill="url(#centerMintSphere)" />
        <path
          d="M140 -20C210 190 420 245 640 80C760 -10 880 -40 960 -20Z"
          fill="#8CE4DF"
          fillOpacity="0.28"
        />
        <path
          d="M920 340C1140 310 1350 390 1395 570C1420 675 1355 760 1240 810L780 810C750 620 760 365 920 340Z"
          fill="#9CE7E0"
          fillOpacity="0.25"
        />
      </svg>
    </div>
  );
};
