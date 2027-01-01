import { useLayoutEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { PROJECTS } from "../data/projects";

const pages: Record<string, string> = {
  "/": "Home", "/work": "My work", "/labs": "Labs", "/inquire": "Let’s talk", "/resume": "Résumé",
  "#capabilities": "What I build", "#about": "About me", "#work": "My work", "#contact": "Let’s talk", "#toolbox": "My toolbox",
};

const trail = "M 304 93 C 390 46 494 312 553 176 C 607 51 387 110 484 199 Q 568 276 656 81";

export function PageTransition() {
  const { key, pathname, hash } = useLocation();
  const previous = useRef(pathname);
  const [active, setActive] = useState<string>();
  const destination = pages[hash]
    ?? PROJECTS.find(p => "/work/" + p.slug === pathname)?.title
    ?? pages[pathname] ?? "Home";

  useLayoutEffect(() => {
    if (previous.current === pathname) return;
    previous.current = pathname;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setActive(key);
    // Fallback if the browser cancels the reveal animation.
    const timer = window.setTimeout(() => setActive(undefined), 2300);
    return () => window.clearTimeout(timer);
  }, [pathname, key]);

  if (active !== key) return null;

  return (
    <div key={key} className="flight-screen no-print" aria-hidden="true"
      onAnimationEnd={event => {
        if (event.animationName === "flightReveal") setActive(undefined);
      }}>
      <svg className="flight-scene" viewBox="0 0 740 390">
        <defs>
          <clipPath id="flight-palm">
            <path d="M40 55H269V115H308V108H340V355H40Z" />
          </clipPath>
          <clipPath id="flight-pip">
            <path d="M0 0H216V186H123L121 212H0Z" />
          </clipPath>
          <path id="flight-star" d="M0 -22Q2 -2 22 0Q2 2 0 22Q-2 2 -22 0Q-2 -2 0 -22Z" />
        </defs>
        <ellipse cx="185" cy="360" rx="114" ry="6" opacity=".13" />
        <g className="flight-avatar">
          <image href="/images/opt/thapendra-air.webp" x="40" y="55" width="300" height="300" clipPath="url(#flight-palm)" />
        </g>
        <path className="flight-line" d={trail} stroke="currentColor" fill="none" strokeWidth="4" strokeLinecap="round" pathLength="1" />
        <g className="flight-pip">
          <animateMotion path={trail} begin=".2s" dur="1.24s" fill="freeze" />
          <g transform="scale(-.39 .39) translate(-108 -108)" clipPath="url(#flight-pip)">
            <image href="/images/opt/thapendra-air.webp" x="-975" y="-38" width="1254" height="1254" />
          </g>
        </g>
        <g fill="currentColor">
          <use href="#flight-star" x="72" y="94" />
          <use href="#flight-star" x="387" y="238" />
          <use href="#flight-star" x="583" y="54" />
        </g>
        <use href="#flight-star" x="415" y="77" fill="white" />
        <use href="#flight-star" x="668" y="213" fill="white" />
      </svg>
      <div className="flight-footer">
        <strong>thapendra.dev</strong>
        <span className="flight-track" />
        <span className="flight-destination">{destination} ↗</span>
      </div>
    </div>
  );
}
