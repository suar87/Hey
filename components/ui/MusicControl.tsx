"use client";

import { useState, useEffect } from "react";
import { audioManager } from "@/lib/audio-manager";

export function MusicControl() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    // Sync initial state
    setIsPlaying(audioManager.isPlaying());
    setIsMuted(audioManager.isMutedState());
  }, []);

  const togglePlay = () => {
    if (audioManager.isPlaying()) {
      audioManager.pause();
      setIsPlaying(false);
    } else {
      audioManager.play().catch(() => {
        // Handle autoplay restrictions gracefully
        setIsPlaying(false);
      });
      setIsPlaying(true);
    }
  };

  const toggleMute = () => {
    const newMuteState = audioManager.toggleMute();
    setIsMuted(newMuteState);
  };

  return (
    <div className="flex items-center gap-3">
      {/* Play/Pause Button */}
      <button
        onClick={togglePlay}
        className="group flex h-8 w-8 items-center justify-center transition-opacity duration-200 hover:opacity-60"
        aria-label={isPlaying ? "Pause music" : "Play music"}
      >
        {isPlaying ? (
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-neutral-950"
          >
            <rect x="5" y="3" width="2" height="10" fill="currentColor" />
            <rect x="9" y="3" width="2" height="10" fill="currentColor" />
          </svg>
        ) : (
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-neutral-950"
          >
            <path d="M5 3 L12 8 L5 13 Z" fill="currentColor" stroke="none" />
          </svg>
        )}
      </button>

      {/* Mute/Unmute Button */}
      <button
        onClick={toggleMute}
        className="group flex h-8 w-8 items-center justify-center transition-opacity duration-200 hover:opacity-60"
        aria-label={isMuted ? "Unmute" : "Mute"}
      >
        {isMuted ? (
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-neutral-950"
          >
            <path d="M8 3L5 6H2v4h3l3 3V3z" />
            <line x1="13" y1="6" x2="13" y2="10" />
          </svg>
        ) : (
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-neutral-950"
          >
            <path d="M8 3L5 6H2v4h3l3 3V3z" />
            <path d="M11 5.5c.5.5 1 1.2 1 2.5s-.5 2-1 2.5" />
            <path d="M12.5 3.5c1 1 1.5 2.3 1.5 4.5s-.5 3.5-1.5 4.5" />
          </svg>
        )}
      </button>
    </div>
  );
}
