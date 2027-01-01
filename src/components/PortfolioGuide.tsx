import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { challenge, pageCues, projects, stops, suggestLab, type Cue } from "../data/guide";
import { CAPABILITIES } from "../data/capabilities";
import { Pip } from "./Pip";
import { useGuideFlight } from "./useGuideFlight";
import { usePipSpeech } from "./usePipSpeech";

const tricks = [
  { move: "hop", mark: "✦", line: "Boop received. Altitude gained." },
  { move: "shimmy", mark: "♫", line: "Two left feet. Zero feet, actually." },
  { move: "bow", mark: "♥", line: "A tiny bow for excellent taste." },
  { move: "loop", mark: "✷", line: "Look, no propellers!" },
  { move: "hop", mark: "⚡", line: "That tap just charged my battery." },
  { move: "shimmy", mark: "♪", line: "My fans are humming in B flat." },
  { move: "bow", mark: "✦", line: "Thapendra builds. I take the credit." },
  { move: "loop", mark: "↻", line: "Back where I started. Nailed it." },
];

type Props = { hidden: boolean; scanning: boolean; voiceEnabled: boolean };

export function PortfolioGuide({ hidden, scanning, voiceEnabled }: Props) {
  const { pathname, key } = useLocation();
  const [playing, setPlaying] = useState(false);
  const [editing, setEditing] = useState(false);
  useEffect(() => {
    setPlaying(false);
    setEditing(false);
    const mediaChanged = () => setPlaying(Array.from(document.querySelectorAll<HTMLVideoElement>("main video")).some(v => !v.paused && !v.ended));
    const focusChanged = () => setEditing(!!document.activeElement?.matches(".madlibs-card input, .madlibs-card select"));
    document.addEventListener("play", mediaChanged, true);
    document.addEventListener("pause", mediaChanged, true);
    document.addEventListener("focusin", focusChanged);
    document.addEventListener("focusout", focusChanged);
    return () => {
      document.removeEventListener("play", mediaChanged, true);
      document.removeEventListener("pause", mediaChanged, true);
      document.removeEventListener("focusin", focusChanged);
      document.removeEventListener("focusout", focusChanged);
    };
  }, [pathname]);
  const { guide, section } = useGuideFlight(pathname, hidden);
  const stop = stops[section];
  const [interests, setInterests] = useState<string[]>([]);
  const [reaction, setReaction] = useState<Cue>();

  const count = useRef(0);
  const [tap, setTap] = useState(0);
  const trick = tap ? tricks[(tap - 1) % tricks.length] : undefined;

  useEffect(() => {
    if (!tap) return;
    const timer = window.setTimeout(() => setTap(0), 2900);
    return () => window.clearTimeout(timer);
  }, [tap]);

  function remember(id: string) {
    setInterests(prev => [id, ...prev.filter(item => item !== id)].slice(0, 4));
  }

  useEffect(() => {
    if (pathname.startsWith("/work/")) remember(pathname.slice(6));
  }, [pathname]);

  useEffect(() => {
    setTap(0);
    setReaction(undefined);
    if (hidden || scanning) return;
    const target = document.getElementById(stop.id);
    if (target && (stop.id === "simulator" || stop.id === "capabilities")) {
      const react = () => {
        const skill = CAPABILITIES.find(c => c.id === target.dataset.skill);
        if (skill) {
          remember(skill.id);
          setReaction({ look: "lab", lead: skill.title + ".", line: "Look for " + skill.deliverables.slice(0, 2).join(" and ") + "." });
        } else setReaction(challenge[target.querySelector<HTMLElement>("[data-challenge]")?.dataset.challenge ?? ""]);
      };
      if (stop.id === "simulator") react();
      const observer = new MutationObserver(react);
      observer.observe(target, { attributeFilter: ["data-challenge", "data-skill", "aria-expanded"], subtree: true });
      return () => observer.disconnect();
    }
    if (stop.id !== "work" && (pathname !== "/work" || stop.id !== "top")) return;

    // Skip pass-through hovers while the page is moving.
    let delay: number;
    const notice = (e: Event) => {
      const card = e.target instanceof Element && e.target.closest<HTMLAnchorElement>(".archive-card, .feature a[href^='/work/']");
      if (!card) return;
      const slug = card.pathname.slice(6);
      window.clearTimeout(delay);
      delay = window.setTimeout(() => {
        setReaction(projects[slug]);
        remember(slug);
      }, 650);
    };
    const cancel = () => window.clearTimeout(delay);
    document.addEventListener("pointerover", notice);
    document.addEventListener("focusin", notice);
    document.addEventListener("pointerout", cancel);
    document.addEventListener("focusout", cancel);
    return () => {
      cancel();
      document.removeEventListener("pointerover", notice);
      document.removeEventListener("focusin", notice);
      document.removeEventListener("pointerout", cancel);
      document.removeEventListener("focusout", cancel);
    };
  }, [stop, pathname, hidden, scanning]);

  const route = pageCues[pathname] ?? projects[pathname.slice(6)];
  const recommendation = stop.id === "labs" ? suggestLab(interests) : undefined;
  const cue: Cue = scanning ? { look: "pilot", lead: "Scanner on.", line: "Move over an object to identify it." }
    : reaction ?? recommendation ?? (stop.id === "contact" ? stop : route ?? stop);
  const scene = key + stop.id + cue.lead + cue.line;
  const voice = usePipSpeech(voiceEnabled && !hidden && !playing && !editing, scene);

  function tapPip() {
    const next = ++count.current;
    setTap(next);
    voice.say(tricks[(next - 1) % tricks.length].line);
  }

  return (
    <aside ref={guide} className="pip-guide no-print" data-stop={stop.id} data-look={cue.look} data-speaking={voice.speaking} data-busy={playing || editing} data-inquiry={pathname === "/inquire"} hidden={hidden} aria-label="Pip’s portfolio tour">
      <button className="pip-touch" type="button" aria-label="Give Pip a tap" title="Tap Pip"
        onClick={tapPip}>
        <span className="pip-float">
          <span key={tap} className="pip-gesture" data-move={trick?.move}>
            <Pip look={cue.look} />
            {trick && <span className="pip-pop" aria-hidden="true">{trick.mark}</span>}
          </span>
        </span>
      </button>
      <span role="status" className="pip-feedback">
        {trick && <span key={tap} className="pip-caption pip-remark">{trick.line}</span>}
      </span>
      {cue.lead && <span key={scene + voiceEnabled} className="pip-caption"
        onAnimationStart={event => {
          if (event.animationName === "pipCaption") voice.announce(event.currentTarget);
        }}>
        <strong>{cue.lead}</strong>{" "}{cue === stops[0] && voiceEnabled ? "Tap for sound!" : cue.line}
      </span>}
    </aside>
  );
}
