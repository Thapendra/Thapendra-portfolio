export interface Capability {
  id: string;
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
    title: "UI Engineering & Perf",
    shortTitle: "PERFORMANCE & UX",
    glyph: "star4",
    summary: "Fast, accessible, motion-polished interfaces across devices.",
    details:
      "Strict CSP, WebP asset compression, keyboard-first ergonomics, Core Web Vitals optimization, and responsive mobile-first layouts.",
    deliverables: ["Web Vitals", "Responsive UX", "CSP / Privacy", "Motion"],
  },
];
