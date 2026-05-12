import { useSound } from '../hooks/useSound';
import type { Unit } from '../types';

interface TitleBarProps {
  unit: Unit;
  onUnitChange: (unit: Unit) => void;
  onClose: () => void;
}

export function TitleBar({ unit, onUnitChange, onClose }: TitleBarProps) {
  const click = useSound('./sounds/click.wav', { volume: 0.5 });

  const handleUnit = (next: Unit) => {
    click();
    onUnitChange(next);
  };

  const handleClose = () => {
    click();
    onClose();
  };

  return (
    <div className="title-bar">
      <span className="title-bar__title">Weather</span>
      <div className="title-bar__controls">
        <button
          type="button"
          className={`unit-btn ${unit === 'C' ? 'unit-btn--active' : ''}`}
          onClick={() => handleUnit('C')}
          aria-label="Celsius"
        >
          C°
        </button>
        <button
          type="button"
          className={`unit-btn ${unit === 'F' ? 'unit-btn--active' : ''}`}
          onClick={() => handleUnit('F')}
          aria-label="Fahrenheit"
        >
          F°
        </button>
        <button
          type="button"
          className="close-btn"
          onClick={handleClose}
          aria-label="Close"
        >
          ×
        </button>
      </div>
    </div>
  );
}
