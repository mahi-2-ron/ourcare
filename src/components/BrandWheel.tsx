import React from 'react';

interface BrandWheelProps {
  labels: string[];
  size?: number; // diameter in px
  durationSec?: number; // rotation duration
}

export const BrandWheel: React.FC<BrandWheelProps> = ({
  labels,
  size = 120,
  durationSec = 8,
}) => {
  const radius = size / 2 - 10; // padding from edge
  return (
    <div
      className="relative select-none"
      style={{ width: size, height: size }}
      aria-label={labels.join(' / ')}
    >
      {/* Outer circle visual */}
      <div
        className="absolute inset-0 rounded-full bg-gradient-to-br from-pink-200/60 to-rose-200/60 border border-pink-300/60 shadow-sm"
      />

      {/* Rotating labels */}
      <div
        className="absolute inset-0 animate-spin"
        style={{ animationDuration: `${durationSec}s` }}
      >
        {labels.map((label, idx) => {
          const angle = (idx / labels.length) * 360;
          return (
            <span
              key={idx}
              className="absolute text-sm font-bold gradient-text whitespace-nowrap"
              style={{
                left: '50%',
                top: '50%',
                transform: `rotate(${angle}deg) translate(${radius}px) rotate(-${angle}deg)`,
                transformOrigin: '0 0',
              }}
            >
              {label}
            </span>
          );
        })}
      </div>

      {/* Center icon/heart */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-pink-500 to-rose-600 flex items-center justify-center text-white shadow">
          ❤️
        </div>
      </div>
    </div>
  );
};
