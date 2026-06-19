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
  const unlockBoundRef = useRef(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [volume, setVolumeState] = useState(0.35);
  const [mounted, setMounted] = useState(false);

  const playAudio = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio || userStoppedRef.current) return false;
    try {
      if (!audio.paused) return true;
      audio.muted = false;
      await audio.play();
      return true;
    } catch {
      try {
        audio.muted = true;
        await audio.play();
        audio.muted = false;
        audio.volume = volume;
        return true;
      } catch {
        return false;
      }
    }
  }, [volume]);

  const bindUnlock = useCallback(() => {
    if (unlockBoundRef.current) return;
    unlockBoundRef.current = true;

    const tryUnlock = () => {
      if (isPlayingRef.current && !userStoppedRef.current) {
        void playAudio();
      }
    };

    const events = ["click", "keydown", "touchstart", "pointerdown"] as const;
    events.forEach((event) => {
      document.addEventListener(event, tryUnlock, { once: true, passive: true });
    });
  }, [playAudio]);

  useEffect(() => {
    setMounted(true);
    const shouldPlay = localStorage.getItem(STORAGE_KEY) !== "false";
    userStoppedRef.current = !shouldPlay;
    isPlayingRef.current = shouldPlay;
    setIsPlaying(shouldPlay);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    const audio = new Audio(AUDIO_SRC);
    audio.loop = true;
    audio.preload = "auto";
    audio.volume = volume;
    audioRef.current = audio;

    const resumeIfNeeded = () => {
      if (isPlayingRef.current && !userStoppedRef.current) {
        void playAudio();
      }
    };

    const handleVisibility = () => {
      if (document.visibilityState === "visible") resumeIfNeeded();
    };

    audio.addEventListener("ended", resumeIfNeeded);
    audio.addEventListener("canplaythrough", resumeIfNeeded);
    document.addEventListener("visibilitychange", handleVisibility);

    bindUnlock();

    const handleAudioUnlock = () => {
      if (isPlayingRef.current && !userStoppedRef.current) {
        void playAudio();
      }
    };
    window.addEventListener("portfolio:audio-unlock", handleAudioUnlock);

    if (isPlayingRef.current && !userStoppedRef.current) {
      void playAudio().then((started) => {
        if (!started) bindUnlock();
      });
    }

    return () => {
      audio.removeEventListener("ended", resumeIfNeeded);
      audio.removeEventListener("canplaythrough", resumeIfNeeded);
      document.removeEventListener("visibilitychange", handleVisibility);
      window.removeEventListener("portfolio:audio-unlock", handleAudioUnlock);
      audio.pause();
      audio.src = "";
      audioRef.current = null;
    };
  }, [mounted, playAudio, bindUnlock]);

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
