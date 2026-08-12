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
    title: "Software Engineering Internship in Japanese company",
    category: "Professional",
    date: "Recent",
    org: "Internship in Japanese company",
    description:
      "Selected for an international software-engineering Internship in Japanese companyese company, contributing to an enterprise Automobile Management System and learning production-grade engineering practices in a cross-cultural team.",
    media: [{ src: "/achievements/japan.jpg", caption: "Internship in Japan" }],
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
    date: "2025",
    org: "CADT",
    description:
      "Backend developer on a trilingual (Khmer-English-French) technical lexicon built for the academic community, with authentication, contributions and moderation.",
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
      "Proven track record of leading and participating in various technology and innovation contests. (Add specific competition names, placements and photos.)",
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
