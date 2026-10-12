"use client";

import { useRef, useState } from "react";
import { Music, Pause } from "lucide-react";
import { profile } from "@/data/profile";

/**
 * Renders only when a track is configured via `profile.musicUrl`.
 * With no track, nothing renders, so there are no dead controls.
 */
export default function MusicToggle() {
  const url = profile.musicUrl;
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);

  if (!url) return null;

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      void audio.play().then(
        () => setPlaying(true),
        () => setPlaying(false),
      );
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause music" : "Play music"}
        aria-pressed={playing}
        className="inline-flex h-9 w-9 items-center justify-center rounded-full transition-colors hover:bg-muted"
      >
        {playing ? (
          <Pause className="h-[18px] w-[18px]" />
        ) : (
          <Music className="h-[18px] w-[18px]" />
        )}
      </button>
      <audio ref={audioRef} src={url} loop preload="none" />
    </>
  );
}
