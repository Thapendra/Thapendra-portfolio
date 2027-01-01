export interface CareerStep {
  code: string;
  verb: string;
  org: string;
  roleLabel: string;
  role: string;
  from: string;
  to: string;
  note: string;
  isFuture?: boolean;
}

// Verified timeline straight from Thapendra Donepudi's PDF Resume
export const CAREER_STEPS: CareerStep[] = [
  {
    code: "LEAD 01",
    verb: "Serving as",
    org: "Vritti Entrepreneurship Club",
    roleLabel: "role",
    role: "Research & Development Lead",
    from: "VJIT",
    to: "LEAD",
    note: "Led innovation-focused technical research initiatives and guided students in AI-based product development.",
  },
  {
    code: "LEAD 02",
    verb: "Serving as",
    org: "DevUp Society (VJIT)",
    roleLabel: "role",
    role: "Executive Director",
    from: "VJIT",
    to: "LEAD",
    note: "Managed execution of technical events and startup collaborations; coordinated developer programs and innovation initiatives.",
  },
  {
    code: "STEP 01",
    verb: "Completed",
    org: "St. Joseph's School",
    roleLabel: "track",
    role: "Secondary School",
    from: "2009",
    to: "2021",
    note: "Foundational schooling and early curiosity for science, mathematics, and computing.",
  },
  {
    code: "STEP 02",
    verb: "Completed",
    org: "Narayana Junior College",
    roleLabel: "stream",
    role: "Intermediate (MPC)",
    from: "2021",
    to: "2023",
    note: "Mathematics, Physics, and Chemistry focus building analytical and problem-solving discipline.",
  },
  {
    code: "STEP 03",
    verb: "Pursuing",
    org: "Vidya Jyothi Institute of Technology",
    roleLabel: "degree",
    role: "B.Tech in Artificial Intelligence",
    from: "2023",
    to: "PRESENT",
    note: "Building AI, Computer Vision, Automation, and Embedded AI systems — including Smart India Hackathon participation on government AI problem statements.",
  },
  {
    code: "FUTURE STEP",
    verb: "Next chapter",
    org: "Your team or product",
    roleLabel: "could be",
    role: "AI Engineer / Full Stack Developer",
    from: "NOW",
    to: "NEXT →",
    note: "I’m looking for a team where I can build AI systems and the interfaces people use to work with them.",
    isFuture: true,
  },
];
