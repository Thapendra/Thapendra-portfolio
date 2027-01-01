import { useEffect, useRef, useState } from "react";
import { FiMapPin, FiPlay, FiRotateCcw } from "react-icons/fi";
import type { Project } from "../data/projects";

export function GuidoPreview({ project }: { project: Project }) {
  const video = useRef<HTMLVideoElement>(null);
  const [route, setRoute] = useState(0);
  const [reduced, setReduced] = useState(false);
  const [watching, setWatching] = useState(false);
  const [search, map] = project.gallery ?? [];

  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      setReduced(media.matches);
      if (media.matches) setRoute(1);
    };
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  if (!search || !map || !project.video) return null;

  function watch() {
    setWatching(true);
    const player = video.current;
    if (player) {
      // Set the source in the user gesture so the homepage never preloads the movie.
      if (!player.src && project.video) player.src = project.video;
      void player.play().catch(() => player.focus());
    }
  }

  function showRoute() {
    video.current?.pause();
    setWatching(false);
    setRoute(n => reduced && n && !watching ? 0 : n + 1);
  }

  return (
    <figure className="guido-preview">
      <div className="guido-stage" data-route={!!route} data-watching={watching}>
        <img className="guido-search" aria-hidden={!!route || watching} src={search.src} alt={search.caption} width={1280} height={720} loading="lazy" />
        <img className="guido-map" aria-hidden={!route || watching} src={map.src} alt="Guido guiding a visitor from the main gate to S Block" width={1280} height={720} loading="lazy" />
        {route > 0 && !watching && (
          <svg key={route} className="map-trace" viewBox="0 0 1280 720" aria-hidden="true">
            <path d="M666 552 L675 504 Q681 470 645 465 L586 458 Q557 454 568 420 L604 296" pathLength="1" />
            <circle className="map-stop" cx="604" cy="296" r="17" />
            <circle className="map-locator" cx="0" cy="0" r="15" />
          </svg>
        )}
        <video ref={video} hidden={!watching} controls playsInline preload="none"
          aria-label="Guido illustrated prototype walkthrough" />
      </div>
      <div className="preview-controls">
        <button type="button" onClick={showRoute}>
          {route && !watching ? <><FiRotateCcw /> {reduced ? "Show search" : "Replay route"}</> : <><FiMapPin /> Show route</>}
        </button>
        {watching ? (
          <button type="button" onClick={() => { video.current?.pause(); setWatching(false); }}>Back to stills</button>
        ) : (
          <button type="button" onClick={watch}><FiPlay /> Watch walkthrough</button>
        )}
      </div>
      <figcaption aria-live="polite">{watching ? "Illustrated prototype walkthrough" :
        route ? "Route illustration · Main gate → S Block" : "Illustrated prototype · Main gate → S Block"}</figcaption>
    </figure>
  );
}
