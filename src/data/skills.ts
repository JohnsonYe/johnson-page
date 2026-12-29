export type SkillGroup = {
  id: string;
  title: string;
  items: string[];
};

export const skills: SkillGroup[] = [
  {
    id: "languages",
    title: "Languages",
    items: ["C++", "Java", "Python", "Kotlin", "JavaScript", "SQL", "Bash"],
  },
  {
    id: "architecture",
    title: "Architecture & Systems",
    items: [
      "Distributed Systems",
      "High-Throughput Transactional Systems",
      "Autonomous Agent Fleets",
      "Self-Healing Systems",
      "System Design",
    ],
  },
  {
    id: "ai",
    title: "AI, Verification & Reliability",
    items: [
      "Open-Weight LLM Inference",
      "Verification Harnesses",
      "Golden-Set Testing",
      "Automated QA & Regression",
      "Alert-Driven Diagnostics & Auto-Repair",
    ],
  },
  {
    id: "cloud",
    title: "Cloud & Data",
    items: [
      "AWS",
      "Docker",
      "CI/CD",
      "Jenkins",
      "PostgreSQL",
      "MySQL",
      "DynamoDB",
      "Redis",
      "MongoDB",
    ],
  },
];
