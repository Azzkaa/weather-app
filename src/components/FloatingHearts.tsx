import { useMemo } from 'react';
import type React from 'react';

interface FloatingHeartsProps {
  seed?: number;
}

function mulberry32(a: number) {
  return function () {
    let t = (a += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const SOURCES = ['./bubble.png', './bubble2.png'];

// Deliberately placed positions — feels more designed than random scatter.
// Each anchor is paired with a small jitter so it doesn't look stamped.
const ANCHORS = [
  { left: 58, top: 8 },
  { left: 75, top: 22 },
  { left: 30, top: 32 },
  { left: 68, top: 40 },
];

export function FloatingHearts({ seed = 42 }: FloatingHeartsProps) {
  const hearts = useMemo(() => {
    const rng = mulberry32(seed);
    return ANCHORS.map((anchor, i) => ({
      id: i,
      src: SOURCES[i % SOURCES.length],
      left: anchor.left + (rng() - 0.5) * 6,
      top: anchor.top + (rng() - 0.5) * 4,
      size: 22 + Math.floor(rng() * 10),
      delay: rng() * 3,
      duration: 4.5 + rng() * 2,
      rotate: -12 + rng() * 24,
      opacity: 0.7 + rng() * 0.2,
    }));
  }, [seed]);

  return (
    <div className="floating-hearts" aria-hidden>
      {hearts.map((h) => (
        <img
          key={h.id}
          src={h.src}
          alt=""
          className="floating-heart"
          draggable={false}
          style={
            {
              left: `${h.left}%`,
              top: `${h.top}%`,
              width: h.size,
              height: h.size,
              opacity: h.opacity,
              animationDelay: `${h.delay}s`,
              animationDuration: `${h.duration}s`,
              ['--rot' as string]: `${h.rotate}deg`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
