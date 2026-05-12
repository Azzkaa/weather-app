import { useSound } from '../hooks/useSound';

export function Character() {
  const meow = useSound('./sounds/meow.wav', { volume: 0.7 });

  return (
    <div className="character">
      <img
        src="./kitty.png"
        alt="Weather buddy"
        className="character__img"
        draggable={false}
        onClick={meow}
      />
    </div>
  );
}
