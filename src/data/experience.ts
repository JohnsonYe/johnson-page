export type TimelineItem = {
  id: string;
  org: string;
  title: string;
  period: string;
  bullets: string[];
};

export const experience: TimelineItem[] = [
  {
    id: "vybeos",
    org: "VybeOS",
    title: "Principal Software Engineer",
    period: "Dec 2025 - Present",
    bullets: [
      "Built a shared fleet of 20 autonomous coding agents and a dedicated verification and self-diagnostic fleet.",
      "Automated pre-merge regression catch and post-deployment golden sets, cutting verification time 60%.",
      "Shipped 1,000+ PRs with zero manual QA steps.",
      "Cut monthly AI spend by >90%, from more than $10,000 to a few hundred dollars.",
    ],
  },
  {
    id: "amazon",
    org: "Amazon",
    title: "Software Development Engineer",
    period: "Dec 2020 - Nov 2025",
    bullets: [
      "Launched B2B third-party retail in India and cut billing latency by 85%.",
      "Shipped billing for 10 large third-party sellers at 2.5M transactions a day.",
      "Directed 30+ engineers in the U.S. and India to open 3 warehouses and raise supply chain efficiency by over 65%.",
      "Led internal AI review, triage, and test coverage, raising productivity 30% and cutting delivery time 25%.",
    ],
  },
  {
    id: "locbit",
    org: "Locbit Inc.",
    title: "Full Stack Engineer",
    period: "Dec 2018 - Nov 2020",
    bullets: [
      "Fault detection cut energy use 5% to 30% in grocery stores and commercial buildings.",
      "Improved MySQL query speed by 50% across 1B+ telemetry rows.",
      "Built Jenkins CI/CD and a Selenium visual regression tool for end-to-end tests.",
      "Shipped React and WebSocket features while managing 2 engineers.",
    ],
  },
];

export const education: TimelineItem[] = [
  {
    id: "ucsd",
    org: "University of California, San Diego",
    title: "B.S., Mathematics and Computer Science",
    period: "Sep 2016 - Jun 2018",
    bullets: [],
  },
];
