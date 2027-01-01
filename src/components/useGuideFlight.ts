import { useLayoutEffect, useRef, useState } from "react";
import { stops } from "../data/guide";

const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const smooth = (value: number) => {
  const t = Math.max(0, Math.min(1, value));
  return t * t * (3 - 2 * t);
};

// The palm moves independently of the page. Follow it every frame until takeoff,
// then only measure the sections on scroll or resize.
export function useGuideFlight(path: string, suspended: boolean) {
  const guide = useRef<HTMLElement>(null);
  const [section, setSection] = useState(0);

  useLayoutEffect(() => {
    const el = guide.current;
    if (!el || suspended) return;
    const palm = document.querySelector<HTMLElement>(".hero-palm");
    const dock = document.querySelector(".inquiry-dock");
    const walkthrough = document.querySelector(".case-dock");
    const stats = document.querySelector(".stats-wrapper");
    const sections = stops.map(s => document.getElementById(s.id));
    // Keep Pip clear of actions that remain interactive while the guide moves.
    const protectedAreas = document.querySelectorAll(
      ".preview-controls, .work-section .section-meta-row, .work-title, .feature-info, .lab-proof, .demo-reel, " +
      ".case-actions, .cap-showcase .example-link, .quest-toggle, .case-control-bar, .archive-tags"
    );
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let current = -1;
    let side = 1;
    let destination = 1;
    let elevation = 0;
    let last = performance.now();
    let scroll = window.scrollY;
    let lean = 0;
    let changed = true;
    let gameDock: number | undefined;
    let clearances: DOMRect[] = [];

    const update = (now: number) => {
      frame = 0;
      const w = document.documentElement.clientWidth;
      const h = window.innerHeight;
      const mobile = w <= 960;
      const dt = Math.max(0, Math.min(64, now - last));
      last = now;
      if (changed) {
        let next = 0;
        for (let i = 1; i < sections.length; i++) {
          const node = sections[i];
          if (node && node.getBoundingClientRect().top < h * 0.55) next = i;
        }
        if (next !== current) {
          current = next;
          setSection(next);
        }
        destination = !reduced.matches && palm && ["why", "capabilities", "career"].includes(stops[current].id) ? 0 : 1;
        // Park outside the playable area. On narrow screens the entire viewport
        // can be filled with parts, so stay quiet until there's room again.
        gameDock = undefined;
        if (stops[current].id === "simulator") {
          const game = sections[current];
          const top = game?.querySelector(".quest-slots")?.getBoundingClientRect().top;
          const bottom = game?.querySelector(".quest-actions")?.getBoundingClientRect().bottom;
          if (top !== undefined && bottom !== undefined) {
            if (bottom < h - 106) gameDock = bottom + 54;
            else if (top > 202) gameDock = top - 55;
            else gameDock = 0;
          }
        }
        const readingAbout = stops[current].id === "about" && stats && stats.getBoundingClientRect().top < h * 0.9;
        const collapsed = stops[current].id === "simulator" && !sections[current]?.querySelector("[data-challenge]");
        el.toggleAttribute("data-quiet", collapsed || gameDock === 0 || !!readingAbout || stops[current].id === "capabilities");
        clearances = Array.from(protectedAreas, node => node.getBoundingClientRect())
          .filter(box => box.width && box.bottom > 0 && box.top < h);
        changed = false;
      }

      // Bank slightly on a fast scroll and settle again when the visitor stops.
      const speed = (window.scrollY - scroll) / Math.max(dt, 1);
      scroll = window.scrollY;
      const targetLean = Math.max(-12, Math.min(12, speed * 6));
      lean = reduced.matches ? 0 : mix(lean, targetLean, 1 - Math.exp(-dt / 115));
      if (Math.abs(lean) < 0.05) lean = 0;
      const progress = palm ? window.scrollY / Math.max(280, h * 0.58) : 1;
      const flight = reduced.matches ? Number(progress > 0.22) : smooth(progress);
      const start = flight < 1 ? palm?.getBoundingClientRect() : null;
      const size = mobile ? 56 : Math.min(94, Math.max(76, w * 0.062));
      const diameter = mix(start?.width || size, size, flight);
      const edge = size / 2 + (mobile ? 12 : 15);
      // A short arc carries Pip between page margins without parking over the text.
      if (reduced.matches || flight < 1) side = 1;
      else side += Math.sign(destination - side) * Math.min(Math.abs(destination - side), dt / 720);
      const t = smooth(side);
      const xDock = mix(edge, w - edge, t);
      const depth = mobile || reduced.matches ? 0.88 : 0.69 + 0.12 * Math.sin(window.scrollY / h * 2);
      // Keep the speech bubble in the negative space above the pinned quote.
      const high = Number(!mobile && !reduced.matches && stops[current].id === "why");
      elevation += Math.sign(high - elevation) * Math.min(Math.abs(high - elevation), dt / 720);
      const rail = gameDock || mix(h * depth, Math.max(158, h * 0.21), smooth(elevation));
      const yDock = Math.min(h - edge - 14, rail + Math.sin(t * Math.PI) * h * 0.09);
      const x = mix(start ? start.left + start.width / 2 : xDock, xDock, flight);
      const lift = reduced.matches ? 0 : window.scrollY;
      const y = mix(start ? start.top + start.height / 2 + lift : yDock, yDock, flight);
      const arc = Math.sin(flight * Math.PI);
      const anchor = current === 0 && (dock ?? (mobile ? walkthrough : null))?.getBoundingClientRect();
      const cx = anchor ? anchor.right - diameter / 2 : Math.min(w - diameter / 2 - 4, x - arc * (mobile ? 20 : 46));
      let cy = anchor ? anchor.top + anchor.height / 2 : Math.min(h - diameter / 2 - 6, y - arc * (mobile ? 18 : 54));
      let noRoom = false;
      if (!anchor && flight === 1 && clearances.length) {
        const space = diameter / 2 + 18;
        const safe = (center: number) => center >= 100 + space && center <= h - space &&
          clearances.every(box => box.right < cx - 305 || box.left > cx + 305 ||
            center < box.top - space || center > box.bottom + space);
        if (!safe(cy)) {
          const options = clearances.flatMap(box => [box.top - space - 1, box.bottom + space + 1]);
          const nearest = options.filter(safe).sort((a, b) => Math.abs(a - cy) - Math.abs(b - cy))[0];
          noRoom = nearest === undefined;
          cy = nearest ?? cy;
        }
      }
      el.toggleAttribute("data-offscreen", noRoom || (!!anchor && cy < 108));
      el.style.transform = `translate3d(${cx - diameter / 2}px,${cy - diameter / 2}px,0)`;
      el.style.width = diameter + "px";
      el.style.setProperty("--pip-bank", (t > 0.5 ? -lean : lean) + "deg");
      el.dataset.side = t > 0.5 ? "right" : "left";
      el.dataset.pose = flight < 0.02 ? "palm" : flight < 1 || side !== destination || elevation !== high ? "flight" : "guide";
      if (lean || (start && !reduced.matches) || side !== destination || elevation !== high) frame = requestAnimationFrame(update);
    };

    const schedule = () => {
      changed = true;
      if (!frame) frame = requestAnimationFrame(update);
    };
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    reduced.addEventListener("change", schedule);
    update(performance.now());
    return () => {
      el.removeAttribute("data-offscreen");
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reduced.removeEventListener("change", schedule);
      cancelAnimationFrame(frame);
    };
  }, [path, suspended]);

  return { guide, section };
}
