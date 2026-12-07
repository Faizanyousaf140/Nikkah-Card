"use client";

import { useEffect, useRef, useState, type RefObject } from "react";

export type NasheedTrack = { title: string; artist: string; sources: readonly string[] };

export function useNasheed(
  track: NasheedTrack | null,
  delay: number,
  audioRef: RefObject<HTMLAudioElement | null>,
  paperSoundRef: RefObject<HTMLAudioElement | null>,
) {
  const timer = useRef(0);
  const fade = useRef(0);
  const [playing, setPlaying] = useState(false);
  const [available, setAvailable] = useState(Boolean(track?.sources.length));

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    function pauseHidden() {
      if (document.hidden && audio) {
        window.clearTimeout(timer.current);
        cancelAnimationFrame(fade.current);
        audio.pause();
        setPlaying(false);
      }
    }
    document.addEventListener("visibilitychange", pauseHidden);
    return () => {
      window.clearTimeout(timer.current);
      cancelAnimationFrame(fade.current);
      document.removeEventListener("visibilitychange", pauseHidden);
      audio.pause();
    };
  }, [audioRef]);

  function remember(muted: boolean) {
    try { sessionStorage.setItem("baraat-nasheed-muted", String(muted)); } catch {}
  }

  function ramp(audio: HTMLAudioElement, target: number, duration: number, end?: () => void) {
    cancelAnimationFrame(fade.current);
    const start = audio.volume;
    const begin = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - begin) / duration, 1);
      audio.volume = start + (target - start) * progress;
      if (progress === 1) end?.();
      else fade.current = requestAnimationFrame(tick);
    };
    fade.current = requestAnimationFrame(tick);
  }

  function start(fromEnvelope: boolean) {
    const audio = audioRef.current;
    if (!audio || !track) return;
    if (fromEnvelope) {
      try { if (sessionStorage.getItem("baraat-nasheed-muted") === "true") return; } catch {}
    }
    window.clearTimeout(timer.current);
    cancelAnimationFrame(fade.current);
    audio.volume = 0;
    audio.muted = fromEnvelope;
    void audio.play().then(() => {
      const fadeIn = () => {
        if (audio.paused || document.hidden) return;
        const paperSound = paperSoundRef.current;
        if (paperSound && !paperSound.paused && !paperSound.ended) {
          timer.current = window.setTimeout(fadeIn, 100);
          return;
        }
        audio.muted = false;
        setPlaying(true);
        ramp(audio, 0.35, 2000);
      };
      if (fromEnvelope) timer.current = window.setTimeout(fadeIn, delay);
      else fadeIn();
      if ("mediaSession" in navigator && typeof MediaMetadata === "function") {
        navigator.mediaSession.metadata = new MediaMetadata({ title: track.title, artist: track.artist });
      }
    }).catch((error: DOMException) => {
      if (error.name === "NotSupportedError") setAvailable(false);
    });
  }

  function toggle() {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing || !audio.paused) {
      window.clearTimeout(timer.current);
      setPlaying(false);
      remember(true);
      ramp(audio, 0, 600, () => { audio.muted = true; audio.pause(); });
    } else {
      remember(false);
      start(false);
    }
  }

  return { start, toggle, playing, available, onError: () => setAvailable(false) };
}
