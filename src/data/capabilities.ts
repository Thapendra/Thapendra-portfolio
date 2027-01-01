export interface Capability {
  id: string;
  evidence: { href: string; label: string };
  avatar: string;
  title: string;
  shortTitle: string;
  glyph: "starburst" | "square" | "clover" | "star4" | "pinwheel" | "atom";
  summary: string;
  details: string;
  deliverables: string[];
}

export const CAPABILITIES: Capability[] = [
  {
    id: "ai-cv",
    evidence: { href: "/work/traffiq#vision", label: "Explore traffic vision" },
    avatar: "/images/opt/thapendra-ai-cv.webp",
    title: "AI & Computer Vision",
    shortTitle: "AI & COMPUTER VISION",
    glyph: "atom",
    summary: "Real-time detection, tracking, and practical vision pipelines.",
    details:
      "Built with Python, YOLOv8, OpenCV, TensorFlow, and Roboflow — focused on high-accuracy inference, hazard/object detection, and real-world constraints.",
    deliverables: ["YOLOv8 / YOLOX", "OpenCV", "TensorFlow", "Roboflow"],
  },
  {
    id: "fullstack",
    evidence: { href: "/work/the-long-run", label: "Try the sample ledger" },
    avatar: "/images/opt/thapendra-coding.webp",
    title: "Full-Stack Web Apps",
    shortTitle: "FULL-STACK PRODUCTS",
    glyph: "starburst",
    summary: "Local-first and cloud-backed web products built end to end.",
    details:
      "Clean React.js, Next.js, TypeScript, Node.js, Flask, and FastAPI applications with dependable API contracts, IndexedDB/PostgreSQL/MongoDB storage, and test coverage.",
    deliverables: ["React / Next.js", "TypeScript", "Node / FastAPI", "SQL / Mongo"],
  },
  {
    id: "automation",
    evidence: { href: "/work/guido", label: "See how Guido answers" },
    avatar: "/images/opt/thapendra-automation.webp",
    title: "Automation & Chatbots",
    shortTitle: "AUTOMATION & AGENTS",
    glyph: "pinwheel",
    summary: "Modular n8n pipelines, webhooks, and AI reasoning workflows.",
    details:
      "Event-triggered automations, structured web extraction, and conversational APIs connecting LLMs and services into reliable production workflows.",
    deliverables: ["n8n Workflows", "Webhooks", "REST APIs", "AI Chatbots"],
  },
  {
    id: "embedded",
    evidence: { href: "/work/adas-campus-vehicle", label: "Trace the camera pipeline" },
    avatar: "/images/opt/thapendra-embedded.webp",
    title: "Embedded AI & IoT",
    shortTitle: "EMBEDDED AI & IOT",
    glyph: "clover",
    summary: "Lightweight edge inference deployed on constrained hardware.",
    details:
      "From real-time audio/sensor feedback to low-latency camera inference pipelines engineered to operate reliably outside heavyweight cloud rigs.",
    deliverables: ["Edge Inference", "Sensor Loops", "Low Latency", "Hardware APIs"],
  },
  {
    id: "simulation",
    evidence: { href: "/work/traffiq", label: "Compare signal strategies" },
    avatar: "/images/opt/thapendra-simulation.webp",
    title: "Simulation & Geo Data",
    shortTitle: "DIGITAL TWINS & GIS",
    glyph: "square",
    summary: "Interactive 3D simulations and real-world spatial networks.",
    details:
      "Pairing QGIS, Leaflet, Three.js / React Three Fiber, and Eclipse SUMO for deterministic simulation replay and urban mobility intelligence.",
    deliverables: ["Three.js / R3F", "Leaflet / QGIS", "Eclipse SUMO", "Replay UX"],
  },
  {
    id: "ux",
    evidence: { href: "https://github.com/Thapendra/Thapendra-portfolio", label: "Explore this site’s code" },
    avatar: "/images/opt/thapendra-ux.webp",
    title: "UI Engineering & Perf",
    shortTitle: "PERFORMANCE & UX",
    glyph: "star4",
    summary: "Fast, accessible, motion-polished interfaces across devices.",
    details:
      "Strict CSP, WebP asset compression, keyboard-first ergonomics, Core Web Vitals optimization, and responsive mobile-first layouts.",
    deliverables: ["Web Vitals", "Responsive UX", "CSP / Privacy", "Motion"],
  },
];
