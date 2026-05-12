import { useSound } from '../hooks/useSound';

interface SpeechBubbleProps {
  text: string;
}

export function SpeechBubble({ text }: SpeechBubbleProps) {
  const pop = useSound('./sounds/bubble.wav', { volume: 0.6 });

  return (
    <button type="button" className="speech-bubble" onClick={pop}>
      <img
        src="./bubble.png"
        alt=""
        className="speech-bubble__heart speech-bubble__heart--left"
        draggable={false}
      />
      <span className="speech-bubble__text">{text}</span>
      <img
        src="./bubble.png"
        alt=""
        className="speech-bubble__heart speech-bubble__heart--right"
        draggable={false}
      />
    </button>
  );
}
