import React, { useState } from 'react';

interface LogoProps {
  size?: number; // rendered square size in px
  className?: string;
  alt?: string;
}

// Tries common logo filenames placed at project root or served statically by Vite (e.g., in /public)
const CANDIDATES = [
  '/logo.svg',
  '/logo.png',
  '/logo.jpg',
  '/logo.jpeg',
];

export const Logo: React.FC<LogoProps> = ({ size = 40, className, alt = '+' }) => {
  const [idx, setIdx] = useState(0);
  const src = CANDIDATES[idx] ?? '';

  if (!src) {
    return (
      <div
        className={className}
        style={{ width: size, height: size }}
        aria-label={alt}
      >
        <div className="w-full h-full rounded-xl bg-gradient-to-br from-pink-500 to-rose-600 text-white flex items-center justify-center text-xs font-bold">
          +
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      width={size}
      height={size}
      className={className + ' rounded-xl object-contain'}
      onError={() => setIdx((i) => i + 1)}
    />
  );
};
