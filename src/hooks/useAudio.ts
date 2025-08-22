import { useState, useRef, useCallback } from 'react';

export const useAudio = () => {
  const [currentlyPlaying, setCurrentlyPlaying] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const playAudio = useCallback(async (audioUrl: string, messageId: string) => {
    // Stop current audio if playing
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }

    if (currentlyPlaying === messageId) {
      setCurrentlyPlaying(null);
      return;
    }

    try {
      const audio = new Audio(audioUrl);
      audioRef.current = audio;
      
      audio.onended = () => {
        setCurrentlyPlaying(null);
        audioRef.current = null;
      };

      audio.onerror = () => {
        setCurrentlyPlaying(null);
        audioRef.current = null;
        console.error('Error playing audio');
      };

      await audio.play();
      setCurrentlyPlaying(messageId);
    } catch (error) {
      console.error('Error playing audio:', error);
      setCurrentlyPlaying(null);
    }
  }, [currentlyPlaying]);

  const stopAudio = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
    setCurrentlyPlaying(null);
  }, []);

  return { playAudio, stopAudio, currentlyPlaying };
};