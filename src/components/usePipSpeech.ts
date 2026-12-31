import { useCallback, useEffect, useRef, useState } from "react";

const preference = "pip-voice";

export function usePipSound() {
  const supported = typeof window !== "undefined" &&
    !!window.speechSynthesis && typeof window.SpeechSynthesisUtterance === "function";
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
  const current = useRef<SpeechSynthesisUtterance>();
  const timer = useRef<number>();
  const [speaking, setSpeaking] = useState(false);

  const stop = useCallback(() => {
    window.clearTimeout(timer.current);
    if (!current.current) return;
    current.current = undefined;
    window.speechSynthesis.cancel();
    setSpeaking(false);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const synth = window.speechSynthesis;
    synth.getVoices(); // Some browsers load the voice list on first access.
    document.addEventListener("visibilitychange", stop);
    window.addEventListener("pagehide", stop);
    return () => {
      document.removeEventListener("visibilitychange", stop);
      window.removeEventListener("pagehide", stop);
      stop();
    };
  }, [enabled, stop]);

  useEffect(() => stop, [scene, stop]);

  // Speak tap reactions in the click handler so mobile browsers grant playback.
  const say = (line: string) => {
    stop();
    if (!enabled || document.hidden || !line) return;
    const synth = window.speechSynthesis;
    const message = new SpeechSynthesisUtterance(line);
    const english = synth.getVoices().filter(v => /^en(-|$)/i.test(v.lang) && v.localService);
    const voice = english.find(v => v.lang === "en-IN") ?? english.find(v => v.default) ?? english[0];
    if (voice) message.voice = voice;
    message.lang = voice?.lang ?? "en-IN";
    message.pitch = 1.18;
    message.rate = 1.04;
    message.volume = 1;
    message.onstart = () => {
      if (current.current === message) setSpeaking(true);
    };
    message.onend = message.onerror = () => {
      if (current.current !== message) return;
      current.current = undefined;
      setSpeaking(false);
    };
    current.current = message;
    synth.speak(message);
  };

  // Only read a caption that actually appears, once Pip has landed.
  function announce(caption: HTMLElement) {
    if (!enabled || document.hidden || navigator.userActivation?.hasBeenActive === false) return;
    window.clearTimeout(timer.current);
    const read = () => {
      if (!caption.isConnected || !caption.getClientRects().length || document.hidden) return;
      if (getComputedStyle(caption).visibility === "visible") say(caption.textContent?.trim() ?? "");
    };
    timer.current = window.setTimeout(read, 380);
  }

  return { say, announce, speaking };
}
