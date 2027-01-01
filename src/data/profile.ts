export interface EducationEntry {
  school: string;
  degree: string;
  period: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface LeadershipEntry {
  role: string;
  org: string;
  bullets: string[];
}

export interface Profile {
  brandWord: string;
  brandTld: string;
  fullName: string;
  shortName: string;
  initials: string;
  role: string;
  location: string;
  timezoneLabel: string;
  email: string;
  phone: string;
  education: string;
  summary: string;
  educationList: EducationEntry[];
  skillGroups: SkillGroup[];
  leadership: LeadershipEntry[];
  achievements: string[];
  interests: string[];
  availabilityLabel: string;
  resumeUrl: string;
  socials: {
    label: string;
    short: string;
    href: string;
  }[];
  openTo: string[];
  stats: {
    value: string;
    label: string;
    glyph: "arcs" | "dots" | "star4";
  }[];
  proofPills: {
    label: string;
    count: string;
  }[];
  techStack: string[];
}

export const PROFILE: Profile = {
  brandWord: "thapendra",
  brandTld: ".dev",
  fullName: "Thapendra Donepudi",
  shortName: "Thapendra",
  initials: "TD",
  role: "AI Engineer & Full Stack Developer",
  location: "Hyderabad, India",
  timezoneLabel: "IST · GMT+5:30",
  email: "thapendra.donepudi@gmail.com",
  phone: "+91 6303447534",
  education: "B.Tech in Artificial Intelligence · VJIT (2023 – Present)",
  summary:
    "AI Engineer focused on building real-world, scalable AI systems across Computer Vision, Automation, and Embedded AI. Experienced in developing autonomous systems, AI chatbots, and IoT-based intelligent solutions under real-world constraints. Strong product mindset with leadership experience in startup ecosystems. Passionate about deploying AI systems that solve practical problems at scale.",
  educationList: [
    {
      school: "Vidya Jyothi Institute of Technology",
      degree: "Bachelor of Technology in Artificial Intelligence",
      period: "2023 – till date",
    },
    {
      school: "Narayana Junior College",
      degree: "Intermediate (MPC) — Mathematics, Physics, Chemistry",
      period: "2021 – 2023",
    },
    {
      school: "St. Joseph's School",
      degree: "Secondary School",
      period: "2009 – 2021",
    },
  ],
  skillGroups: [
    {
      category: "Languages",
      items: ["Python", "JavaScript", "TypeScript", "C", "SQL"],
    },
    {
      category: "AI / ML",
      items: ["YOLOv8", "OpenCV", "TensorFlow", "Object Detection", "Computer Vision"],
    },
    {
      category: "Backend & Automation",
      items: ["Node.js", "Flask", "FastAPI", "Next.js", "n8n", "REST APIs", "Webhooks"],
    },
    {
      category: "Frontend",
      items: ["React.js", "HTML", "CSS", "Tailwind CSS", "Three.js / R3F"],
    },
    {
      category: "Tools & Data",
      items: ["MongoDB", "PostgreSQL", "Git", "GitHub", "Roboflow", "QGIS"],
    },
  ],
  leadership: [
    {
      role: "Research & Development Lead",
      org: "Vritti Entrepreneurship Club",
      bullets: [
        "Led innovation-focused technical research initiatives",
        "Guided students in AI-based product development",
      ],
    },
    {
      role: "Executive Director",
      org: "DevUp Society (VJIT)",
      bullets: [
        "Managed execution of technical events and startup collaborations",
        "Coordinated developer programs and innovation initiatives",
      ],
    },
  ],
  achievements: [
    "Developed 6+ AI & IoT systems across automation, robotics, and computer vision applications",
    "Built real-time detection systems using OpenCV, Dlib, and Roboflow APIs",
    "Participated in Smart India Hackathon and worked on government AI problem statements",
    "Created automation tools for extracting structured business data from websites",
  ],
  interests: [
    "Artificial Intelligence",
    "Computer Vision",
    "Autonomous Systems",
    "AI Products",
    "Automation",
    "Embedded AI & IoT",
    "Startup Innovation",
  ],
  availabilityLabel: "AVAILABLE FOR WORK  •  HYDERABAD IST  •  ",
  resumeUrl: "/resume",
  socials: [
    {
      label: "GitHub",
      short: "GH",
      href: "https://github.com/Thapendra",
    },
    {
      label: "LinkedIn",
      short: "in",
      href: "https://www.linkedin.com/in/thapendra-donepudi-4670b628b/",
    },
    {
      label: "Instagram",
      short: "IG",
      href: "https://www.instagram.com/thapendra_donepudi/",
    },
    {
      label: "Email",
      short: "@",
      href: "mailto:thapendra.donepudi@gmail.com",
    },
  ],
  openTo: [
    "AI / ML Engineering roles",
    "Full-Stack roles",
    "Automation & CV builds",
    "Startup collaborations",
  ],
  stats: [
    { value: "6+", label: "AI & IOT SYSTEMS", glyph: "arcs" },
    { value: "4", label: "PROJECTS TO EXPLORE", glyph: "dots" },
    { value: "2023", label: "BTECH AI · VJIT HYD", glyph: "star4" },
  ],
  proofPills: [
    { label: "Python & AI/ML", count: "YOLOv8 · OpenCV" },
    { label: "React & Next.js", count: "TypeScript" },
    { label: "Node · Flask · FastAPI", count: "REST / Webhooks" },
    { label: "n8n Automation", count: "Webhooks · APIs" },
    { label: "Roboflow & QGIS", count: "Vision & Geo" },
    { label: "MongoDB & SQL", count: "Databases" },
  ],
  techStack: [
    "python",
    "yolov8",
    "opencv",
    "tensorflow",
    "react.js",
    "next.js",
    "typescript",
    "javascript",
    "node.js",
    "flask",
    "fastapi",
    "n8n",
    "mongodb",
    "sql",
    "roboflow",
    "qgis",
    "rest apis",
    "webhooks",
    "git & github",
  ],
};
