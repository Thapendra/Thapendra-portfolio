import { useState } from "react";
import type { Project } from "../data/projects";

const money = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });

function Ledger() {
  const [deposit, setDeposit] = useState(0);
  const opening = 1000;
  const profit = 100;
  return (
    <section className="lab-proof ledger">
      <span className="mono-label">Sample data · Local ledger</span>
      <h2>Is a deposit a profit?</h2>
      <p>Start with ₹1,000 and close a trade for a ₹100 profit. Now add your own money.</p>
      <dl aria-live="polite" aria-atomic="true">
        <div><dt>Balance</dt><dd>{money.format(opening + profit + deposit)}</dd></div>
        <div><dt>Deposits</dt><dd>{money.format(deposit)}</dd></div>
        <div><dt>Trading P&amp;L</dt><dd>+{money.format(profit)}</dd></div>
      </dl>
      <button className="pill pill-signal" type="button" onClick={() => setDeposit(deposit ? 0 : 500)}>
        {deposit ? "Reset example ↺" : "Add ₹500 deposit +"}
      </button>
      <p>Only closed trades change this profit figure. The extra deposit changes what’s in the account.</p>
    </section>
  );
}

function TrafficComparison() {
  const [priority, setPriority] = useState(false);
  return (
    <section className="lab-proof traffic-proof">
      <span className="mono-label">SUMO · Concept diagram</span>
      <h2>One route, two signal plans</h2>
      <p>Hold the route and arrivals constant in paired 120-second simulations. Change only the signal policy.</p>
      <div className="strategy">
        {["Fixed timing", "Ambulance priority"].map((name, i) => (
          <button key={name} type="button" aria-pressed={priority === !!i} onClick={() => setPriority(!!i)}>{name}</button>
        ))}
      </div>
      <div className="junctions" aria-label={priority ? "Green requested along the route" : "Fixed phases illustrated with three stop signals"} role="img" data-priority={priority}>
        {Array.from({ length: 9 }, (_, i) => <span key={i}>J0{i + 1}</span>)}
      </div>
      <p aria-live="polite">{priority
        ? "The approaching ambulance requests green along its route. Check whether it clears the junction sooner and how much cross traffic queues."
        : "Signals follow a timer. An approaching ambulance waits for the programmed green. This is the baseline for the comparison."}</p>
      <small>Illustrative signal states · Simulated traffic only. Measured travel times are unavailable.</small>
    </section>
  );
}

// This deliberately uses a drawn street scene. No inference or confidence values are simulated.
export function VisionExample() {
  const [overlay, setOverlay] = useState(true);
  return (
    <section id="vision" className="proof-layout vision-example">
      <div>
        <span className="evidence-tag">Computer vision · Illustration</span>
        <h2>What does the camera see?</h2>
        <p className="case-pitch">I use object detection to locate vehicles in an image. I keep those observations separate from signal decisions so I can inspect a frame without affecting the simulation.</p>
        <button className="pill pill-outline" type="button" aria-pressed={overlay} onClick={() => setOverlay(v => !v)}>
          {overlay ? "Hide detections" : "Show detections"}
        </button>
      </div>
      <figure>
        <svg viewBox="0 0 560 286" role="img" aria-label={`Two cars and a van seen from above, ${overlay ? "with" : "without"} illustrative detection boxes`}>
          <rect width="560" height="286" fill="#1c1e1c" />
          <path d="M0 18H560 M0 268H560" stroke="#888a7d" strokeWidth="3" />
          <path d="M0 143H560" stroke="#abaea2" strokeWidth="3" strokeDasharray="42 26" />
          {[418, 442, 466, 490, 514].map(x => <rect key={x} x={x} y="35" width="13" height="216" fill="#525550" />)}
          {[
            { x: 242, y: 73, color: "#c4a4fe", name: "Car" },
            { x: 75, y: 73, color: "#f9c85a", name: "Van" },
            { x: 143, y: 192, color: "#fcf5e8", name: "Car" },
          ].map(({x, y, color, name}) => (
            <g key={x} transform={`translate(${x} ${y})`}>
              <g transform={y > 150 ? "rotate(180 53 23)" : undefined}>
                <rect width="106" height="46" rx={name === "Van" ? 6 : 16} fill={color} />
                <path d="M71 4L84 8V38L71 42Z" fill="#242532" />
                {name === "Car" && <path d="M32 4L17 8V38L32 42Z" fill="#242532" />}
                <path d="M101 8V14 M101 32V38" stroke="white" strokeWidth="5" strokeLinecap="round" />
              </g>
              {overlay && <g className="detection">
                <rect x="-8" y="-8" width="122" height="62" fill="none" stroke="var(--signal)" strokeWidth="2" />
                <rect x="-9" y="-33" width="58" height="25" fill="var(--signal)" />
                <text x="1" y="-15" fill="#10110f" fontSize="17" fontFamily="var(--mono)">{name}</text>
              </g>}
            </g>
          ))}
        </svg>
        <figcaption>Illustrative labels on a drawn scene. Actual camera footage and accuracy results are unavailable here.</figcaption>
      </figure>
    </section>
  );
}

const cameraSteps = [
  ["Camera", "OpenCV prepares each frame from the vehicle’s field of view."],
  ["Detection", "YOLOv8 locates obstacles in the image. A detection alone cannot establish a safe path."],
  ["Navigation", "The ROS navigation layer uses sensor information to plan the next movement."],
];

function CameraPipeline() {
  const [step, setStep] = useState(0);
  return (
    <section className="lab-proof">
      <span className="mono-label">System diagram · Campus vehicle</span>
      <h2>From pixels to a path</h2>
      <div className="strategy">
        {cameraSteps.map(([name], i) => (
          <button key={name} type="button" aria-pressed={i === step} onClick={() => setStep(i)}>{name}</button>
        ))}
      </div>
      <p aria-live="polite">{cameraSteps[step][1]}</p>
      <small>Prototype architecture. Field validation and detection benchmarks are outside this walkthrough.</small>
    </section>
  );
}

export function ProjectEvidence({ project }: { project: Project }) {
  if (project.video) return (
    <figure className="demo-reel">
      <video src={project.video} poster={project.videoPoster} controls playsInline preload="none"
        aria-label="Guido illustrated prototype walkthrough" />
      <figcaption>Illustrated prototype walkthrough · Question → intent → campus directions</figcaption>
    </figure>
  );
  return (
    <div className="proof-layout">
      {project.slug === "traffiq" && <TrafficComparison />}
      {project.slug === "the-long-run" && <Ledger />}
      {project.slug === "adas-campus-vehicle" && <CameraPipeline />}
      <figure>
        <img src={project.image} width={1280} height={720} alt={project.title + " concept illustration"} />
        {project.slug === "traffiq" && <figcaption>
          <strong>Where vision fits</strong> · I review camera detections separately from SUMO. Only simulated vehicles request priority in this test.
        </figcaption>}
      </figure>
    </div>
  );
}
