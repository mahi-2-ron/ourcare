import React from 'react';

interface BrandMarqueeProps {
  labels: string[];
  speedSec?: number; // lower is faster
  direction?: 'left' | 'right';
  gapPx?: number;
  itemClassName?: string;
}

export const BrandMarquee: React.FC<BrandMarqueeProps> = ({
  labels,
  speedSec = 10,
  direction = 'left',
  gapPx = 24,
  itemClassName,
}) => {
  const items = labels.length ? labels : ['ನಮ್ಮ ಆರೈಕೆ', 'Our Care', 'हमारी देखभाल'];
  const dirClass = direction === 'left' ? 'marquee-left' : 'marquee-right';

  return (
    <div
      className={`marquee ${dirClass}`}
      style={{
        ['--marquee-duration' as any]: `${speedSec}s`,
        ['--marquee-gap' as any]: `${gapPx}px`,
      }}
      aria-label={items.join(' / ')}
    >
      <div className="marquee__track">
        {items.concat(items).map((label, i) => (
          <span key={i} className={`marquee__item ${itemClassName ?? 'brand-gradient-text'}`}>
            {label}
          </span>
        ))}
      </div>
    </div>
  );
};
