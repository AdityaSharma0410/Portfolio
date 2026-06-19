"use client";

import { useState, useEffect } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { useAudio } from "@/components/providers/AudioProvider";

export default function MusicToggle() {
  const { isPlaying, toggle } = useAudio();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  return (
    <button
      onClick={toggle}
      className="liquid-glass relative p-2 rounded-xl text-muted-foreground hover:text-foreground transition-colors overflow-hidden"
      aria-label={isPlaying ? "Mute music" : "Play music"}
      title={isPlaying ? "Turn off ambient music" : "Turn on ambient music"}
    >
      {isPlaying ? (
        <Volume2 size={18} className="text-foreground" />
      ) : (
        <VolumeX size={18} />
      )}
      {isPlaying && (
        <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-white/60 animate-pulse" />
      )}
    </button>
  );
}
