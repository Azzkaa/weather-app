import { useMemo } from 'react';

interface RainOverlayProps {
  count?: number;
  intensity?: 'light' | 'normal' | 'heavy';
}

function mulberry32(a: number) {
  return function () {
    let t = (a += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function RainOverlay({ count, intensity = 'normal' }: RainOverlayProps) {
  const totalDrops =
    count ?? (intensity === 'light' ? 22 : intensity === 'heavy' ? 70 : 42);

  const drops = useMemo(() => {
    const rng = mulberry32(91);
    return Array.from({ length: totalDrops }, (_, i) => ({
      id: i,
      left: rng() * 100,
      delay: rng() * 1.6,
      duration: 0.6 + rng() * 0.8,
      length: 6 + Math.floor(rng() * 6),
    }));
  }, [totalDrops]);

  return (
    <div className="rain-layer" aria-hidden>
      {drops.map((d) => (
        <span
          key={d.id}
          className="raindrop"
          style={{
            left: `${d.left}%`,
            animationDelay: `${d.delay}s`,
            animationDuration: `${d.duration}s`,
            height: d.length,
          }}
        />
      ))}
    </div>
  );
}
