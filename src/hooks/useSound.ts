import { useCallback, useEffect, useRef } from 'react';

interface UseSoundOptions {
  volume?: number;
  preload?: boolean;
}

/**
 * Plays a short audio file on demand.
 *
 * Multiple rapid clicks overlap cleanly by cloning the audio element each
 * play, so the second meow doesn't have to wait for the first to finish.
 *
 * If the file isn't found a console warning fires once on mount so the
 * failure is visible rather than silent.
 */
export function useSound(
  src: string,
  { volume = 1, preload = true }: UseSoundOptions = {}
) {
  const baseRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = new Audio(src);
    audio.preload = preload ? 'auto' : 'none';
    audio.volume = volume;
    audio.addEventListener('error', () => {
      // eslint-disable-next-line no-console
      console.warn(
        `[useSound] failed to load "${src}". Drop the file into public/sounds/.`
      );
    });
    baseRef.current = audio;
    return () => {
      audio.pause();
      baseRef.current = null;
    };
  }, [src, preload, volume]);

  const play = useCallback(() => {
    const base = baseRef.current;
    if (!base) return;
    const instance = base.cloneNode() as HTMLAudioElement;
    instance.volume = volume;
    instance.play().catch((err) => {
      // eslint-disable-next-line no-console
      console.warn(`[useSound] play failed for "${src}":`, err.message);
    });
  }, [src, volume]);

  return play;
}
