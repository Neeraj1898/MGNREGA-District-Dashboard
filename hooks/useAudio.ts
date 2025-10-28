
import { useState, useCallback } from 'react';

export const useAudio = (url: string): [boolean, () => void] => {
  const [audio] = useState(new Audio(url));
  const [playing, setPlaying] = useState(false);

  const toggle = useCallback(() => {
    // In a real app, you'd handle loading and errors.
    // This is simplified for the demo.
    if (playing) {
      audio.pause();
      audio.currentTime = 0;
      setPlaying(false);
    } else {
      audio.play().then(() => setPlaying(true)).catch(e => console.error("Audio play failed:", e));
    }
    audio.onended = () => {
      setPlaying(false);
    };
  }, [audio, playing]);

  return [playing, toggle];
};
