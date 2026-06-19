"use client";

import {
  createContext,
  useContext,
  useState,
  useRef,
  useEffect,
  useCallback,
  ReactNode,
} from "react";

interface AudioContextType {
  isPlaying: boolean;
  toggle: () => void;
  volume: number;
  setVolume: (v: number) => void;
}

const AudioCtx = createContext<AudioContextType>({
  isPlaying: true,
  toggle: () => {},
  volume: 0.3,
  setVolume: () => {},
});

export function useAudio() {
  return useContext(AudioCtx);
}

const STORAGE_KEY = "portfolio-music-enabled";
const AUDIO_SRC = "/audio/ambient.mpeg";

export function AudioProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const isPlayingRef = useRef(true);
  const userStoppedRef = useRef(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [volume, setVolumeState] = useState(0.35);
  const [mounted, setMounted] = useState(false);

  const playAudio = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio || userStoppedRef.current) return;
    try {
      if (audio.paused) {
        await audio.play();
      }
    } catch {
      /* blocked until user clicks toggle */
    }
  }, []);

  useEffect(() => {
    setMounted(true);
    // On by default; only stay off if user explicitly turned it off before
    const shouldPlay = localStorage.getItem(STORAGE_KEY) !== "false";
    userStoppedRef.current = !shouldPlay;
    setIsPlaying(shouldPlay);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    let audio: HTMLAudioElement | null = null;
    let handleVisibility: (() => void) | null = null;
    let resumeIfNeeded: (() => void) | null = null;

    const init = () => {
      audio = new Audio(AUDIO_SRC);
      audio.loop = true;
      audio.preload = "auto";
      audio.volume = volume;
      audioRef.current = audio;

      resumeIfNeeded = () => {
        if (isPlayingRef.current && !userStoppedRef.current) {
          void playAudio();
        }
      };

      handleVisibility = () => {
        if (document.visibilityState === "visible") resumeIfNeeded?.();
      };

      audio.addEventListener("ended", resumeIfNeeded);
      document.addEventListener("visibilitychange", handleVisibility);

      if (isPlayingRef.current && !userStoppedRef.current) {
        void playAudio();
      }
    };

    const cleanup = () => {
      if (audio && resumeIfNeeded) {
        audio.removeEventListener("ended", resumeIfNeeded);
      }
      if (handleVisibility) {
        document.removeEventListener("visibilitychange", handleVisibility);
      }
      if (audio) {
        audio.pause();
        audio.src = "";
        audioRef.current = null;
      }
    };

    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(init, { timeout: 300 });
      return () => {
        window.cancelIdleCallback(id);
        cleanup();
      };
    }

    const id = window.setTimeout(init, 100);
    return () => {
      window.clearTimeout(id);
      cleanup();
    };
  }, [mounted, playAudio]);

  useEffect(() => {
    if (!audioRef.current) return;
    audioRef.current.volume = volume;
  }, [volume]);

  useEffect(() => {
    isPlayingRef.current = isPlaying;
    if (!audioRef.current || !mounted) return;

    localStorage.setItem(STORAGE_KEY, String(isPlaying));

    if (isPlaying) {
      userStoppedRef.current = false;
      void playAudio();
    } else {
      userStoppedRef.current = true;
      audioRef.current.pause();
    }
  }, [isPlaying, mounted, playAudio]);

  const toggle = useCallback(() => {
    setIsPlaying((prev) => !prev);
  }, []);

  const setVolume = useCallback((v: number) => {
    setVolumeState(Math.max(0, Math.min(1, v)));
  }, []);

  return (
    <AudioCtx.Provider value={{ isPlaying, toggle, volume, setVolume }}>
      {children}
    </AudioCtx.Provider>
  );
}
