export type WorkMetric = {
  value: string;
  label: string;
};

export type WorkVisual = "fleet" | "cost" | "billing" | "telemetry";

export type WorkItem = {
  id: string;
  visual: WorkVisual;
  title: string;
  org: string;
  period: string;
  summary: string;
  metrics: WorkMetric[];
  stack: string[];
};

export const work: WorkItem[] = [
  {
    id: "verification-fleets",
    visual: "fleet",
    title: "Autonomous agent fleet and CI/CD",
    org: "VybeOS",
    period: "Dec 2025 - Present",
    summary:
      "Built a shared fleet of 20 autonomous coding agents plus a dedicated verification and self-diagnostic fleet. Automated pre-merge regression catch and post-deployment golden sets cut verification time 60% and shipped 1,000+ PRs with zero manual QA steps.",
    metrics: [
      { value: "20", label: "Coding agents" },
      { value: "60%", label: "Faster verification" },
      { value: "1,000+", label: "PRs shipped" },
    ],
    stack: ["Agents", "Verification", "Golden sets", "CI/CD"],
  },
  {
    id: "inference-cost",
    visual: "cost",
    title: "AI inference cost architecture",
    org: "VybeOS",
    period: "Dec 2025 - Present",
    summary:
      "Moved engineering inference from Claude and GPT tokens at more than $10,000 a month to serverless open-weight APIs, ending near a few hundred dollars a month.",
    metrics: [{ value: ">90%", label: "Spend cut" }],
    stack: ["Open-weight inference", "H100", "Scale-to-zero", "Serverless"],
  },
  {
    id: "retail-billing",
    visual: "billing",
    title: "Global 3P retail and billing",
    org: "Amazon",
    period: "Dec 2020 - Nov 2025",
    summary:
      "Built billing for 10 large third-party sellers and directed 30+ engineers across the U.S. and India to launch 3 warehouses.",
    metrics: [
      { value: "85%", label: "Lower latency" },
      { value: ">65%", label: "Efficiency gain" },
    ],
    stack: ["Distributed systems", "AWS", "DynamoDB"],
  },
  {
    id: "fault-telemetry",
    visual: "telemetry",
    title: "Real-time IoT fault detection",
    org: "Locbit Inc.",
    period: "Dec 2018 - Nov 2020",
    summary:
      "Built automated fault detection for grocery and commercial equipment, and sped up queries across more than a billion telemetry rows.",
    metrics: [
      { value: "5% to 30%", label: "Energy saved" },
      { value: "50%", label: "Faster queries" },
    ],
    stack: ["Node.js", "Redis", "MySQL", "WebSockets"],
  },
];
