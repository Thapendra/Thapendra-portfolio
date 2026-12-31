import { useEffect, useRef, useState } from "react";

interface VisionScannerProps {
  active: boolean;
  onExit: () => void;
}

/**
 * Live Mini YOLOv8 Vision Scanner Lens.
 * Tracks pointer/tap over [data-detect] targets using ONE shared GPU-composited bounding box.
 * Zero page DOM mutation and zero overhead when inactive.
 */
export const VisionScanner = ({ active, onExit }: VisionScannerProps) => {
  const bboxRef = useRef<HTMLDivElement>(null);
  const reticleRef = useRef<HTMLDivElement>(null);
  const coordsRef = useRef<HTMLSpanElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const targetRef = useRef<HTMLElement | null>(null);
  const scannedSetRef = useRef<Set<string>>(new Set());

  const [scannedCount, setScannedCount] = useState(0);
  const [totalCount, setTotalCount] = useState(0);
  const [fps, setFps] = useState(60);
  const [allDone, setAllDone] = useState(false);

  // Sync html class & Escape key
  useEffect(() => {
    document.documentElement.classList.toggle("is-scan-mode", active);
    if (!active) {
      scannedSetRef.current.clear();
      setScannedCount(0);
      setAllDone(false);
      targetRef.current = null;
      return;
    }
    const countTargets = () => {
      const nodes = document.querySelectorAll<HTMLElement>("[data-detect]");
      const unique = new Set<string>();
      nodes.forEach((n) => {
        if (n.dataset.detect) unique.add(n.dataset.detect);
      });
      setTotalCount(unique.size || nodes.length);
    };
    countTargets();
    const id = window.setTimeout(countTargets, 250);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onExit();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(id);
      window.removeEventListener("keydown", onKey);
      document.documentElement.classList.remove("is-scan-mode");
    };
  }, [active, onExit]);

  // Single rAF loop active ONLY when scan mode is ON
  useEffect(() => {
    if (!active) return;

    let rafId = 0;
    let pointerX = -200;
    let pointerY = -200;
    let frames = 0;
    let lastFpsTime = performance.now();

    const lockTarget = (el: HTMLElement | null) => {
      targetRef.current = el;
      const bbox = bboxRef.current;
      const label = labelRef.current;
      if (!bbox || !label) return;
      if (!el) {
        bbox.classList.remove("is-locked");
        return;
      }
      const name = el.dataset.detect || "OBJECT";
      const conf = el.dataset.conf || "0.94";
      label.textContent = `${name}  ${conf}`;

      if (!scannedSetRef.current.has(name)) {
        scannedSetRef.current.add(name);
        const nextCount = scannedSetRef.current.size;
        setScannedCount(nextCount);
        const allNodes = document.querySelectorAll<HTMLElement>("[data-detect]");
        const unique = new Set<string>();
        allNodes.forEach((n) => {
          if (n.dataset.detect) unique.add(n.dataset.detect);
        });
        if (unique.size > 0 && nextCount >= unique.size) {
          setAllDone(true);
        }
      }
      bbox.classList.add("is-locked");
    };

    const inspectPoint = (x: number, y: number) => {
      pointerX = x;
      pointerY = y;
      const under = document.elementFromPoint(x, y) as HTMLElement | null;
      const detectEl = under?.closest?.("[data-detect]") as HTMLElement | null;
      lockTarget(detectEl);
    };

    const onMove = (e: PointerEvent) => {
      inspectPoint(e.clientX, e.clientY);
    };

    const onTouch = (e: PointerEvent) => {
      if (e.pointerType === "touch") {
        inspectPoint(e.clientX, e.clientY);
      }
    };

    const tick = (now: number) => {
      frames += 1;
      if (now - lastFpsTime >= 600) {
        setFps(Math.min(120, Math.round((frames * 1000) / (now - lastFpsTime))));
        frames = 0;
        lastFpsTime = now;
      }

      const reticle = reticleRef.current;
      const coords = coordsRef.current;
      if (reticle && pointerX >= 0) {
        reticle.style.transform = `translate3d(${pointerX}px, ${pointerY}px, 0)`;
        reticle.classList.add("is-visible");
        if (coords) {
          coords.textContent = `${Math.round(pointerX)},${Math.round(pointerY)}`;
        }
      }

      // Keep locked bbox glued smoothly to target even while scrolling
      const bbox = bboxRef.current;
      const label = labelRef.current;
      const el = targetRef.current;
      if (bbox && el) {
        if (!document.body.contains(el)) {
          targetRef.current = null;
          bbox.classList.remove("is-locked");
        } else {
          const r = el.getBoundingClientRect();
          const pad = 6;
          const top = r.top - pad;
          const left = r.left - pad;
          const w = Math.max(24, r.width + pad * 2);
          const h = Math.max(24, r.height + pad * 2);
          bbox.style.transform = `translate3d(${left}px, ${top}px, 0)`;
          bbox.style.width = `${w}px`;
          bbox.style.height = `${h}px`;
          if (label) {
            label.classList.toggle("flip-inside", top < 34);
          }
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onTouch, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onTouch);
    };
  }, [active]);

  if (!active) return null;

  return (
    <div className="vision-hud-root" aria-live="polite">
      <div className="vision-vignette" aria-hidden="true" />
      <span className="vision-corner tl" aria-hidden="true" />
      <span className="vision-corner tr" aria-hidden="true" />
      <span className="vision-corner bl" aria-hidden="true" />
      <span className="vision-corner br" aria-hidden="true" />

      {allDone && (
        <div className="vision-toast">
          ALL TARGETS DETECTED · {scannedCount}/{totalCount} · 100% RECALL ✓
        </div>
      )}

      {/* Single shared bounding box */}
      <div ref={bboxRef} className="vision-bbox" aria-hidden="true">
        <span className="vision-bbox-corners" />
        <span className="vision-scanline" />
        <span ref={labelRef} className="vision-bbox-label">
          OBJECT 0.98
        </span>
      </div>

      {/* Free crosshair reticle */}
      <div ref={reticleRef} className="vision-reticle" aria-hidden="true">
        <span ref={coordsRef} className="vision-coords">
          0,0
        </span>
      </div>

      {/* Bottom-left compact telemetry pill */}
      <div className="vision-strip" role="status">
        <span className="vision-strip-model">
          <span className="scan-btn-dot" />
          YOLOv8n SCAN
        </span>
        <span className="vision-strip-sep">|</span>
        <span>
          DETECTED: <strong>{scannedCount}</strong>/{totalCount}
        </span>
        <span className="vision-strip-sep">|</span>
        <span>{fps} FPS</span>
        <span className="vision-strip-sep">|</span>
        <span>Hover or tap targets</span>
        <button type="button" className="vision-strip-exit" onClick={onExit}>
          Exit [S]
        </button>
      </div>
    </div>
  );
};
