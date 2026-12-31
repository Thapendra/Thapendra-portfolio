import { useEffect, useRef, useState } from "react";
import { FiPause, FiPlay } from "react-icons/fi";
import { createPuzzle } from "./neuralPuzzle";

export function NeuralCube() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  const elapsed = useRef(0);
  const puzzle = useRef<ReturnType<typeof createPuzzle>>();
  useEffect(() => {
    const node = canvas.current;
    if (!node) return;
    let frame = 0;
    let last = 0;
    const render = (now: number) => {
      puzzle.current ??= createPuzzle(node);
      if (last) elapsed.current += Math.min(64, now - last);
      last = now;
      puzzle.current(elapsed.current, reduced);
      if (!paused && !reduced) frame = requestAnimationFrame(render);
    };
    const visibility = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      last = 0;
      if (entry.isIntersecting) frame = requestAnimationFrame(render);
    });
    visibility.observe(node);
    return () => {
      visibility.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [paused, reduced]);

  return (
    <div className="stats-cube-prop" data-detect="AI_NEURAL_CUBE" data-conf="0.97">
      <canvas width="640" height="640" ref={canvas} role="img" aria-label="A self-solving cube of glowing circuits" />
      {!reduced && (
        <button type="button" onClick={() => setPaused(p => !p)} aria-label={paused ? "Play cube animation" : "Pause cube animation"}>
          {paused ? <FiPlay /> : <FiPause />} {paused ? "Play" : "Pause"}
        </button>
      )}
    </div>
  );
}
