import type { Condition } from '../types';
import { RainOverlay } from './RainOverlay';

interface SkyBackgroundProps {
  isDay: boolean;
  condition: Condition;
}

export function SkyBackground({ isDay, condition }: SkyBackgroundProps) {
  const theme = isDay ? 'day' : 'night';
  const showRain = condition === 'rainy' || condition === 'stormy';
  const src = isDay ? './day.png' : './night.png';

  return (
    <div className={`sky sky--${theme}`} aria-hidden>
      <div
        className="sky__image"
        style={{ backgroundImage: `url(${src})` }}
      />
      {showRain && (
        <RainOverlay intensity={condition === 'stormy' ? 'heavy' : 'normal'} />
      )}
    </div>
  );
}
