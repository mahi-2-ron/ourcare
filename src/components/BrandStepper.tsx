import React, { useEffect, useState } from 'react';

interface BrandStepperProps {
  labels: string[];
  intervalSec?: number; // how long each label is shown
  transitionMs?: number; // fade duration
  className?: string;
}

export const BrandStepper: React.FC<BrandStepperProps> = ({
  labels,
  intervalSec = 2.5,
  transitionMs = 500,
  className,
}) => {
  const items = labels.length ? labels : ['ನಮ್ಮ ಆರೈಕೆ', 'Our Care', 'हमारी देखभाल'];
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);
  const [enterPhase, setEnterPhase] = useState(true);

  useEffect(() => {
    // step timing: fade out, change, fade in
    const showTime = intervalSec * 1000;
    const fade = transitionMs;

    const timer = setInterval(() => {
      // start fade-out + slide-out left
      setVisible(false);
      setEnterPhase(false);
      // after fade duration, change text and slide-in from right
      const changeTimer = setTimeout(() => {
        setIndex((i) => (i + 1) % items.length);
        setEnterPhase(true);
        setVisible(true);
      }, fade);
      return () => clearTimeout(changeTimer);
    }, showTime);

    return () => clearInterval(timer);
  }, [items.length, intervalSec, transitionMs]);

  return (
    <div className={className} aria-label={items.join(' / ')}>
      <span
        className={`inline-block font-bold gradient-text`}
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? (enterPhase ? 'translateX(8px)' : 'translateX(-8px)') : 'translateX(-8px)',
          transitionProperty: 'opacity, transform',
          transitionDuration: `${transitionMs}ms`,
          transitionTimingFunction: 'ease',
        }}
      >
        {items[index]}
      </span>
    </div>
  );
};
