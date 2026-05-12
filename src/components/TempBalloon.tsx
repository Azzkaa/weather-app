import { useSound } from '../hooks/useSound';

interface TempBalloonProps {
  value: number | null;
  className?: string;
}

export function TempBalloon({ value, className }: TempBalloonProps) {
  const pop = useSound('./sounds/bubble.wav', { volume: 0.5 });

  return (
    <button
      type="button"
      className={`temp-heart ${className ?? ''}`}
      onClick={pop}
      aria-label={`Temperature ${value ?? '--'}`}
    >
      <img
        src="./bubble.png"
        alt=""
        className="temp-heart__img"
        draggable={false}
      />
      <span className="temp-heart__value">{value ?? '--'}</span>
    </button>
  );
}
