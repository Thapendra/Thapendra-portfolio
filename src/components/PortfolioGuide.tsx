import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { challenge, pageCues, projects, stops, suggestLab, type Cue } from "../data/guide";
import { CAPABILITIES } from "../data/capabilities";
import { Pip } from "./Pip";
import { useGuideFlight } from "./useGuideFlight";

type Props = { hidden: boolean; scanning: boolean };

export function PortfolioGuide({ hidden, scanning }: Props) {
  const { pathname } = useLocation();
  const { guide, section } = useGuideFlight(pathname, hidden);
  const stop = stops[section];
  const [interests, setInterests] = useState<string[]>([]);
  const [reaction, setReaction] = useState<Cue>();

  function remember(id: string) {
    setInterests(prev => [id, ...prev.filter(item => item !== id)].slice(0, 4));
  }

  useEffect(() => {
    if (pathname.startsWith("/work/")) remember(pathname.slice(6));
  }, [pathname]);

  useEffect(() => {
    setReaction(undefined);
    if (hidden || scanning) return;
    const target = document.getElementById(stop.id);
    if (target && (stop.id === "simulator" || stop.id === "capabilities")) {
      const react = () => {
        const skill = CAPABILITIES.find(c => c.id === target.dataset.skill);
        if (skill) {
          remember(skill.id);
          setReaction({ look: "lab", lead: skill.title + ".", line: "Look for " + skill.deliverables.slice(0, 2).join(" and ") + "." });
        } else setReaction(challenge[target.dataset.challenge ?? ""]);
      };
      if (stop.id === "simulator") react();
      const observer = new MutationObserver(react);
      observer.observe(target, { attributeFilter: ["data-challenge", "data-skill"] });
      return () => observer.disconnect();
    }
    if (stop.id !== "work" && (pathname !== "/work" || stop.id !== "top")) return;

    // Skip pass-through hovers while the page is moving.
    let delay: number;
    const notice = (e: Event) => {
      const card = e.target instanceof Element && e.target.closest<HTMLAnchorElement>(".archive-card");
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

  return (
    <aside ref={guide} className="pip-guide no-print" data-stop={stop.id} data-look={cue.look} hidden={hidden} aria-label="Pip’s portfolio tour">
      <div className="pip-float">
        <Pip look={cue.look} />
      </div>
      {cue.lead && <span key={pathname + stop.id + cue.lead} className="pip-caption">
        <strong>{cue.lead}</strong>{" "}{cue.line}
      </span>}
    </aside>
  );
}
