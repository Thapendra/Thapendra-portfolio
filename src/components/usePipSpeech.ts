import { useCallback, useEffect, useRef, useState } from "react";

const preference = "pip-voice";

// Web Speech exposes names and locales, but no age or gender fields.
function pipVoice(voices: SpeechSynthesisVoice[]) {
  const english = voices.filter(v => /^en([-_]|$)/i.test(v.lang));
  const localFirst = (matches: SpeechSynthesisVoice[]) =>
    matches.find(v => v.localService) ?? matches[0];
  const boys = english.filter(({ name }) =>
    /\b(boy|justin|kevin|junior)\b/i.test(name) ||
    (/\bmale\b/i.test(name) && /\b(child|teen|teenager|kid)\b/i.test(name))
  );
  if (boys.length) return { voice: localFirst(boys), pitch: 1, rate: 1.04 };

  // Give the male fallback a lighter, quicker delivery. Prefer Indian English.
  const male = english.filter(({ name }) =>
    /\b(male|ravi|prabhat|aarav|arjun|kunal|rishi|arun|daniel|evan|aaron|alex|tom|fred|oliver|george|david|mark|guy|ryan|christopher|eric|brian|andrew|roger|james|matthew|joey)\b/i.test(name)
  );
  const indian = male.filter(v => /^en[-_]IN$/i.test(v.lang));
  const voice = localFirst(indian) ?? localFirst(male);
  if (voice) return { voice, pitch: 1.5, rate: 1.09 };

  return { voice: localFirst(english), pitch: 1.24, rate: 1.09 };
}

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
    const { voice, pitch, rate } = pipVoice(synth.getVoices());
    if (voice) message.voice = voice;
    message.lang = voice?.lang ?? "en-IN";
    message.pitch = pitch;
    message.rate = rate;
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
