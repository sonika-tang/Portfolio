export type AchievementCategory =
  | "Academic"
  | "Professional"
  | "Leadership"
  | "Volunteer"
  | "Competition";

export interface Achievement {
  id: string;
  title: string;
  category: AchievementCategory;
  date: string;
  org: string;
  description: string;
  /** Photo/certificate placeholders — replace src, keep pending until added */
  media?: { src: string; caption: string; pending?: boolean }[];
}

export const achievements: Achievement[] = [
  {
    id: "japan-internship",
    title: "Web Development Internship with a Japanese Company",
    category: "Professional",
    date: "Apr - Jul 2026",
    org: "NEXT MAKE Inc. (Osaka, Japan), remote",
    description:
      "Completed 18 features, enhancements and bug fixes on a live Automobile Management System, learning production engineering practices in a cross-cultural team.",
    media: [{ src: "/achievements/japan.jpg", caption: "Internship team" }],
  },
  {
    id: "francotech-volunteer",
    title: "FrancoTech 2026 — Protocol Volunteer",
    category: "Volunteer",
    date: "Nov 2026",
    org: "FrancoTech 2026, alongside the 20th Francophonie Summit",
    description:
      "Volunteered in a protocol role at the international innovation fair held alongside the 20th Francophonie Summit in Phnom Penh, which opened with more than 200 exhibitors from 90 countries.",
    media: [{ src: "/experience/francotech-protocol.jpg", caption: "FrancoTech 2026" }],
  },
  {
    id: "nextgen-leadership",
    title: "Co-Team Leader & Trainer — Next Gen Engagement Program",
    category: "Leadership",
    date: "May - Oct 2025",
    org: "Next Gen Engagement Program, Batch II",
    description:
      "Co-organised the program and trained junior students on essential skills, guiding them through a real-world problem-solving project.",
    media: [{ src: "/achievements/nextgen-leadership.jpg", caption: "Next Gen leadership" }],
  },
  {
    id: "domra-capstone",
    title: "Domra Tech — Trilingual Academic Lexicon",
    category: "Academic",
    date: "Aug 2025 - Apr 2026",
    org: "CADT",
    description:
      "Backend and mobile developer on a trilingual (Khmer-English-French) technical lexicon built by and for the academic community.",
    media: [{ src: "/achievements/domra-capstone.png", caption: "Domra Tech" }],
  },
  {
    id: "dgf-volunteer",
    title: "Digital Government Forum Volunteer",
    category: "Volunteer",
    date: "Dec 2025",
    org: "Digital Government Forum (DGF)",
    description:
      "Volunteered as hospitality team member and video-shooting contest assistant at a national digital-government event.",
    media: [{ src: "/achievements/dgf-volunteer.jpg", caption: "DGF volunteer" }],
  },
  {
    id: "tech-contests",
    title: "Technology & Innovation Contests",
    category: "Competition",
    date: "2024 - 2025",
    org: "Various",
    description:
      "Champion Award in Next-Gen Engagement Program-Batch II organized by department of Computer Science in Cambodia Academy of Digital Technology (CADT)",
    media: [{ src: "/achievements/competitions.jpg", caption: "Competitions" }],
  },
];

export const achievementCategories: (AchievementCategory | "All")[] = [
  "All",
  "Professional",
  "Academic",
  "Leadership",
  "Volunteer",
  "Competition",
];
