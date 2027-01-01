export type ProjectCategory =
  | "All"
  | "Featured"
  | "AI / CV"
  | "Robotics & IoT"
  | "Full-Stack"
  | "Platforms"
  | "Frontend"
  | "Backend";

export interface BentoCard {
  num: string;
  title: string;
  body: string;
  accent: "lime" | "dark";
  glyph: "starburst" | "square" | "clover" | "star4" | "pinwheel" | "dots";
}

export interface ProjectGalleryItem {
  src: string;
  caption: string;
  width: number;
  height: number;
}

export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  categories: ProjectCategory[];
  year: string;
  status: string;
  question: string;
  contribution: string;
  action: string;
  liveUrl?: string;
  repoUrl?: string;
  role: string;
  context: string;
  industry: string;
  tools: string[];
  image: string;
  video?: string;
  videoPoster?: string;
  gallery?: ProjectGalleryItem[];
  highlights?: string[];
  summary: string;
  problem: string;
  solutionLead: string;
  solutionCards: BentoCard[];
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "All",
  "Featured",
  "AI / CV",
  "Robotics & IoT",
  "Full-Stack",
  "Platforms",
  "Frontend",
  "Backend",
];

export const PROJECTS: Project[] = [
  {
    slug: "the-long-run",
    title: "The Long Run",
    subtitle: "VeloceFX — Local-First Forex & Crypto Trading Journal",
    category: "Trading Journal · FinTech",
    categories: ["Featured", "Full-Stack", "Frontend", "Platforms"],
    year: "2026",
    status: "Interactive example",
    question: "How do you keep deposits out of trading profit?",
    contribution: "I built a local-first trading journal that records cash transfers separately from closed trades.",
    action: "Try the sample ledger",
    role: "Creator & Full Stack Engineer",
    context: "Personal Product · React 19 + Express 5 + IndexedDB",
    industry: "FinTech / Productivity",
    tools: [
      "React 19",
      "TypeScript",
      "Vite",
      "Express 5",
      "IndexedDB",
      "Tailwind v4",
      "Neon PostgreSQL",
      "Vitest",
    ],
    image: "/images/opt/thelongrun.webp",
    summary:
      "A privacy-first Forex and Crypto trading journal built to track trades, inspect multi-account P&L without distorting returns on deposits/withdrawals, run Monte Carlo simulations, and review execution discipline over the long run.",
    problem:
      "Active traders juggle scattered broker spreadsheets and cloud journals that mix deposits with realized trading profits, lock personal trade history behind third-party servers, and introduce logging friction on mobile.",
    solutionLead:
      "Engineered a dual-mode architecture: visitor journals live 100% locally in IndexedDB with strict self-hosted CSP and atomic JSON backup/restore, paired with an optional single-admin PostgreSQL cloud ledger and live session/macro news radar.",
    solutionCards: [
      {
        num: "01",
        title: "Capital-Flow Integrity",
        body: "Deposits and withdrawals adjust account balances cleanly without distorting realized trading P&L, win rate, or expectancy metrics.",
        accent: "lime",
        glyph: "square",
      },
      {
        num: "02",
        title: "Analytics & Monte Carlo",
        body: "Candlestick trade replays, 16-week heatmaps, UTC-grouped calendars, world session maps, and Monte Carlo risk simulations.",
        accent: "dark",
        glyph: "starburst",
      },
      {
        num: "03",
        title: "CSV Import & Quick Entry",
        body: "Keyboard-first logging (N & Ctrl/Cmd+K), broker CSV mapping previews, duplicate detection, and full JSON snapshots with embedded screenshots.",
        accent: "dark",
        glyph: "clover",
      },
      {
        num: "04",
        title: "Zero-CDN Privacy & Tests",
        body: "Strict self-hosted fonts and CSP (no third-party tracking scripts), backed by comprehensive Vitest suites across metrics, storage, and auth.",
        accent: "lime",
        glyph: "star4",
      },
    ],
  },
  {
    slug: "traffiq",
    title: "TRAFFIQ V2.1",
    subtitle: "AI Urban Traffic Intelligence & Digital Twin Platform",
    category: "AI · Computer Vision · 3D Twin",
    categories: ["Featured", "AI / CV", "Full-Stack", "Platforms", "Backend"],
    year: "2026",
    status: "Traffic simulation",
    question: "Could an ambulance get through sooner?",
    contribution: "I built a traffic simulator that compares fixed signals with ambulance priority on the same route.",
    action: "Compare signal strategies",
    role: "Creator & AI / Full Stack Engineer",
    context: "City Command · Hyderabad Digital Twin",
    industry: "Smart Cities / Mobility AI",
    tools: [
      "Python",
      "FastAPI",
      "Eclipse SUMO",
      "React 19",
      "TypeScript",
      "Three.js / R3F",
      "Leaflet",
      "RF-DETR & YOLOX",
      "SQLAlchemy",
      "Playwright",
    ],
    image: "/images/opt/traffiq.webp",
    summary:
      "An offline-capable urban traffic command suite combining a real Hyderabad digital twin (Jubilee Hills & Himayat Nagar), native Eclipse SUMO emergency priority simulations, 3D WebGL2 replay, and RF-DETR/YOLOX computer vision evidence review.",
    problem:
      "Urban traffic tools often conflate experimental camera inference with real-world signal control, making it hard to validate emergency vehicle priority, downstream spillover, and baseline tradeoffs rigorously.",
    solutionLead:
      "Built a FastAPI + React/Three.js platform separating verified SUMO simulations, read-only movement intelligence, and experimental AI vision evidence behind strict safety classifications and deterministic replay.",
    solutionCards: [
      {
        num: "01",
        title: "Emergency Command",
        body: "I used paired 120-second SUMO scenarios across J01–J09 to compare ambulance priority with fixed-time signals.",
        accent: "lime",
        glyph: "starburst",
      },
      {
        num: "02",
        title: "3D City Simulator",
        body: "Interactive React Three Fiber & Leaflet twin of real Hyderabad road geometry (with 2D fallback) and synchronized source-clock replay.",
        accent: "dark",
        glyph: "dots",
      },
      {
        num: "03",
        title: "AI Traffic Vision",
        body: "Recorded traffic evidence inspection powered by RF-DETR Nano & YOLOX tracking pipelines, explicitly isolated from live signal actuation.",
        accent: "dark",
        glyph: "pinwheel",
      },
      {
        num: "04",
        title: "Deterministic Replay",
        body: "I replayed the same inputs to check whether the controller made the same decisions. I used pytest and Playwright to test the system.",
        accent: "lime",
        glyph: "star4",
      },
    ],
  },
  {
    slug: "guido",
    title: "Guido",
    subtitle: "AI Campus Assistant Robot — NLP & Real-Time Guidance",
    category: "Robotics · Conversational AI",
    categories: ["Featured", "AI / CV", "Robotics & IoT"],
    year: "2025",
    status: "Robot prototype",
    question: "Looking for a professor? Ask Guido.",
    contribution: "I built the conversation flow that turns a visitor’s question into campus directions.",
    action: "Read the case study",
    role: "AI & Robotics Developer",
    context: "Campus Assistant Prototype · VJIT Hyderabad",
    industry: "Robotics / Conversational AI",
    tools: ["Python", "NLP Pipelines", "REST APIs", "Speech / Audio", "Embedded Systems"],
    image: "/images/opt/guido-cover.webp",
    video: "/videos/guido-demo.mp4",
    videoPoster: "/images/opt/guido-cover.webp",
    gallery: [
      {
        src: "/images/opt/guido-frame-1.webp",
        caption: "Voice & touch NLP — live faculty search & audio waveform UI",
        width: 1280,
        height: 720,
      },
      {
        src: "/images/opt/guido-frame-2.webp",
        caption: "GPS positioning & pedestrian detection during campus escort",
        width: 1280,
        height: 720,
      },
      {
        src: "/images/opt/guido-frame-3.webp",
        caption: "Autonomous campus file pickup & secure rear compartment delivery",
        width: 1280,
        height: 720,
      },
    ],
    highlights: [
      "Designed an AI-powered campus assistant robot to guide visitors and students",
      "Built conversational system using NLP pipelines and API-based response handling",
      "Enabled real-time guidance to locations within campus environment",
      "Focused on improving user experience through AI-driven assistance",
    ],
    summary:
      "An AI-powered campus assistant robot designed to greet and guide visitors and students around campus using conversational NLP pipelines and API-driven response handling.",
    problem:
      "First-time visitors and new students often struggle to locate departments, labs, and offices across a large college campus without constantly stopping staff for directions.",
    solutionLead:
      "Engineered an interactive physical-and-conversational assistant combining natural-language intent understanding, API-backed campus location responses, and real-time guidance.",
    solutionCards: [
      {
        num: "01",
        title: "AI Campus Assistant",
        body: "Designed to welcome visitors and students directly in real-world campus environments with approachable robotics UX.",
        accent: "lime",
        glyph: "starburst",
      },
      {
        num: "02",
        title: "NLP Pipeline",
        body: "Conversational pipeline handling natural-language questions and API-based dynamic response routing.",
        accent: "dark",
        glyph: "dots",
      },
      {
        num: "03",
        title: "Real-Time Guidance",
        body: "GPS positioning and pedestrian detection escorting visitors directly to campus blocks, labs, and faculty offices.",
        accent: "dark",
        glyph: "pinwheel",
      },
      {
        num: "04",
        title: "Deliveries & Events",
        body: "Rear cargo bay for app-requested inter-department file deliveries plus interactive event-host guest greeting mode.",
        accent: "lime",
        glyph: "star4",
      },
    ],
  },
  {
    slug: "adas-campus-vehicle",
    title: "Autonomous Campus Vehicle",
    subtitle: "Low-Cost ADAS System — YOLOv8, ROS & OpenCV",
    category: "Autonomous Systems · ADAS",
    categories: ["Featured", "AI / CV", "Robotics & IoT"],
    year: "2025",
    status: "System design",
    question: "What can a campus vehicle see?",
    contribution: "I connected camera-based obstacle detection to a ROS navigation pipeline for a campus vehicle.",
    action: "Explore the vision pipeline",
    role: "AI & Embedded Systems Engineer",
    context: "Self-Driving Campus Mobility · < ₹1 Lakh Build",
    industry: "Autonomous Mobility / Embedded AI",
    tools: ["YOLOv8", "ROS", "OpenCV", "Python", "Mobile Booking App", "Embedded AI"],
    image: "/images/opt/adas.webp",
    highlights: [
      "Engineering a self-driving campus vehicle using YOLOv8, ROS, and OpenCV",
      "Developed real-time object detection + navigation pipeline using YOLOv8",
      "Designed mobile system for vehicle booking, tracking, and user interaction",
      "Optimized system for low-cost deployment (< ₹1 lakh)",
    ],
    summary:
      "A low-cost self-driving campus vehicle (ADAS) engineered under ₹1 lakh using YOLOv8, ROS, and OpenCV, with mobile booking and tracking.",
    problem:
      "Commercial autonomous shuttles and ADAS kits cost tens of lakhs, keeping practical self-driving research and affordable campus last-mile mobility out of reach for student innovators.",
    solutionLead:
      "Combined open-source ROS navigation, a YOLOv8 + OpenCV real-time perception pipeline, and a mobile booking/tracking interface — engineered carefully under a strict ₹1 lakh hardware budget.",
    solutionCards: [
      {
        num: "01",
        title: "YOLOv8 + OpenCV Vision",
        body: "I used OpenCV to prepare camera frames and YOLOv8 to locate obstacles in the vehicle’s path.",
        accent: "lime",
        glyph: "square",
      },
      {
        num: "02",
        title: "ROS Navigation Stack",
        body: "Sensor-driven autonomous routing and obstacle-aware navigation orchestrated via Robot Operating System (ROS).",
        accent: "dark",
        glyph: "starburst",
      },
      {
        num: "03",
        title: "Mobile Booking & Tracking",
        body: "Companion mobile interface designed for student ride booking, live location tracking, and interaction.",
        accent: "dark",
        glyph: "clover",
      },
      {
        num: "04",
        title: "Under ₹1 Lakh Budget",
        body: "Pragmatic component selection and lightweight inference pipelines optimized for low-cost campus deployment.",
        accent: "lime",
        glyph: "star4",
      },
    ],
  },
];
