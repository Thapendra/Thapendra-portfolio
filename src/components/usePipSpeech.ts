import { useCallback, useEffect, useRef, useState } from "react";
import { pipRecordings } from "../data/pipRecordings";

const preference = "pip-voice";

export function usePipSound() {
  const supported = typeof Audio !== "undefined";
  const [enabled, setEnabled] = useState(() => {
    try {
      return supported && localStorage.getItem(preference) !== "off";
    } catch {
      return supported;
    }
  });

  function toggle() {
    setEnabled(!enabled);
    try {
      localStorage.setItem(preference, enabled ? "off" : "on");
    } catch {
      // The switch still works when storage is disabled.
    }
  }

  return { supported, enabled, toggle };
}

export function usePipSpeech(enabled: boolean, scene: string) {
  const player = useRef<HTMLAudioElement>();
  const timer = useRef<number>();
  const [speaking, setSpeaking] = useState(false);

  const stop = useCallback(() => {
    window.clearTimeout(timer.current);
    const audio = player.current;
    if (!audio) return;
    audio.pause();
    audio.onplaying = audio.onended = audio.onerror = null;
    setSpeaking(false);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    document.addEventListener("visibilitychange", stop);
    window.addEventListener("pagehide", stop);
    return () => {
      document.removeEventListener("visibilitychange", stop);
      window.removeEventListener("pagehide", stop);
      stop();
    };
  }, [enabled, stop]);

  useEffect(() => stop, [scene, stop]);

  // Reuse the element unlocked by the visitor's first tap on mobile.
  function say(line: string) {
    stop();
    const clip = pipRecordings[line];
    if (!enabled || document.hidden || !clip) return;
    const audio = player.current ??= new Audio();
    audio.src = clip;
    audio.onplaying = () => setSpeaking(true);
    audio.onended = audio.onerror = () => setSpeaking(false);
    // A new tap can interrupt a pending play. Captions also work when audio is blocked.
    void audio.play().catch(() => {});
  }

  // Only read a caption that actually appears, once Pip has landed.
  function announce(caption: HTMLElement) {
    if (!enabled || document.hidden || navigator.userActivation?.hasBeenActive === false) return;
    window.clearTimeout(timer.current);
    const read = () => {
      if (!caption.isConnected || !caption.getClientRects().length || document.hidden) return;
      if (!caption.closest("[data-offscreen]") && getComputedStyle(caption).visibility === "visible") say(caption.textContent?.trim() ?? "");
    };
    timer.current = window.setTimeout(read, 380);
  }

  return { say, announce, speaking };
}
