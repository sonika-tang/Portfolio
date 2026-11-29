export interface Experience {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  type: "internship" | "leadership" | "volunteer" | "education";
  logo?: string; // path to logo — pending manual add
  /** Narrative overview — the story, not a bullet */
  overview: string;
  summary: string;
  responsibilities: string[];
  challenges: { title: string; detail: string }[];
  results: string[];
  achievements: string[];
  tech: string[];
  lessons: string[];
  gallery?: { src: string; caption: string; pending?: boolean; aspect?: string }[];
}

export const experiences: Experience[] = [
  {
    id: "japan-internship",
    role: "Web Developer Intern (Remote)",
    company: "NEXT MAKE Inc.",
    location: "Osaka, Japan (remote)",
    period: "Apr - Jul 2026",
    type: "internship",
    summary:
      "Completed 18 features, enhancements and bug fixes on a live system for a Japanese auto service shop, including multi-day scheduling, schedule-overlap warnings and frontend unit testing.",
    overview:
      "This was the point where I stopped being a student who codes and started being an engineer who ships. For three months I worked remotely with NEXT MAKE Inc., a software company in Osaka, on an Automobile Management System — a live business platform, not a class project.",
    responsibilities: [
      "Built multi-day scheduling, schedule-overlap warnings and list filters",
      "Worked in TypeScript across a NestJS API and a React Admin frontend",
      "Changed the database schema through Prisma migrations and fixed search and timeline bugs",
      "Collaborated daily within an international, cross-cultural engineering team",
    ],
    challenges: [
      {
        title: "An unfamiliar production stack",
        detail:
          "I arrived knowing React and Express, not NestJS, Prisma or React Admin. Rather than rebuild what I knew, I learned the team's conventions by reading their code first and writing my own only once I understood the patterns.",
      },
      {
        title: "Engineering to a review standard",
        detail:
          "Coursework rewards code that runs; production rewards code that others can maintain. Early reviews sent work back for naming, structure and error handling — and that feedback loop changed how I write software permanently.",
      },
      {
        title: "Working across language and culture",
        detail:
          "Communicating technical detail precisely across a language barrier meant over-communicating context, confirming understanding, and letting the code and diagrams carry meaning where words were harder.",
      },
    ],
    results: [
      "Completed 18 features, enhancements and bug fixes on a live business system",
      "Introduced frontend unit testing with Vitest",
      "Became productive in a previously unfamiliar TypeScript stack within the internship",
    ],
    achievements: [
      "Contributed production-grade features to a real enterprise platform",
      "Learned NestJS, Prisma, React Admin and Material UI on the job",
      "Adapted quickly to a Japanese professional engineering environment",
    ],
    tech: ["TypeScript", "NestJS", "Prisma", "MySQL", "React Admin", "Material UI", "Docker", "Vitest"],
    lessons: [
      "How real engineering teams plan, review and ship software",
      "Read the codebase before writing code",
      "Clear communication matters",
    ],
    gallery: [
      { src: "/experience/japan-1.jpg", caption: "With the internship team" }
    ],
  },
  {
    id: "nextgen-batch2",
    role: "Co-Team Leader & Trainer",
    company: "Next Gen Engagement Program — Batch II",
    location: "Cambodia",
    period: "May - Oct 2025",
    type: "leadership",
    summary:
      "Co-led the organisation of the Next Gen Engagement Program and served as a trainer, mentoring junior students through essential skills and a real-world problem-solving project.",
    overview:
      "Over six months I helped run the second batch of the Next Gen Engagement Program — not as a participant, but as one of the people responsible for it. I co-organised the program and trained the incoming cohort on the skills they would need for the year ahead, then guided them through building something real.",
    responsibilities: [
      "Co-organised the program as a co team leader across a six-month cycle",
      "Trained junior students on the essential skills for their coming year",
      "Coordinated tasks, timelines and support across the team",
    ],
    challenges: [
      {
        title: "Teaching without doing it for them",
        detail:
          "The instinct when a junior is stuck is to solve it yourself. Learning to ask the question that unlocks them instead and to let them struggle productively — was the hardest and most useful part of the role.",
      },
      {
        title: "Coordinating a cohort with mixed levels",
        detail:
          "Students arrived with very different starting points, so training had to work for both ends of the range without losing anyone or boring anyone.",
      },
    ],
    results: [
      "Delivered a full training cycle to the incoming cohort",
      "Guided the team to complete a real-world problem-solving project",
    ],
    achievements: [
      "Mentored the next cohort of students",
      "Co-led program organisation end to end",
      "Strengthened leadership, coordination and communication skills",
    ],
    tech: ["Leadership", "Mentoring", "Project Management", "Training"],
    lessons: [
      "Leadership is about enabling others, not doing the work yourself",
      "Teaching a skill is the fastest way to find the gaps in your own understanding",
      "Clear structure and explicit ownership keep a team moving",
    ],
    gallery: [{ src: "/experience/nextgen.jpg", caption: "Next Gen Engagement Program" }],
  },
  {
    id: "francotech-2026",
    role: "Volunteer — Protocol",
    company: "FrancoTech 2026",
    location: "Phnom Penh, Cambodia",
    period: "Nov 2026",
    type: "volunteer",
    summary:
      "Volunteered in a protocol role at FrancoTech 2026, the innovation fair held alongside the 20th Francophonie Summit in Phnom Penh.",
    overview:
      "FrancoTech 2026 was the innovation fair held alongside the 20th Francophonie Summit, from 14 to 16 November 2026 at the Koh Pich Convention and Exhibition Centre in Phnom Penh. Under the theme \"One Francophone Community, One Digital Future\", it opened with more than 200 exhibitors from 90 countries. I volunteered in a protocol role.",
    responsibilities: ["Served in a protocol role at an international innovation event"],
    challenges: [],
    results: [],
    achievements: ["Volunteered at an international event held alongside the 20th Francophonie Summit"],
    tech: ["Protocol", "International Events"],
    lessons: [],
    gallery: [
      { src: "/experience/francotech-protocol.jpg", caption: "At FrancoTech 2026, Phnom Penh", aspect: "aspect-[4/3]" },
      { src: "/experience/francotech-group.jpg", caption: "FrancoTech 2026 closing ceremony, 16 November 2026", aspect: "aspect-[4/3]" },
    ],
  },
  {
    id: "dgf-2025",
    role: "Volunteer — Hospitality & Contest Assistant",
    company: "Digital Government Forum (DGF)",
    location: "Phnom Penh, Cambodia",
    period: "Dec 2025",
    type: "volunteer",
    summary:
      "Volunteered at the Digital Government Forum as a hospitality team member and assisted in running the video-shooting contest.",
    overview:
      "The Digital Government Forum is a national-level event on Cambodia's digital future. I volunteered on the hospitality team and assisted with the video-shooting contest — unglamorous work that taught me how much invisible coordination sits behind an event that appears to run smoothly.",
    responsibilities: [
      "Supported guests and delegates as part of the hospitality team",
      "Assisted in organising and running the video-shooting contest",
    ],
    challenges: [
      {
        title: "Real-time problem solving",
        detail:
          "Events don't pause for problems. Handling changes calmly and finding a workable answer immediately is a different skill from debugging at a desk.",
      },
    ],
    results: [
      "Contributed to the smooth delivery of a national digital-government event",
      "Gained experience operating in a professional event environment",
    ],
    achievements: [
      "Supported a national digital-government event",
      "Built professional-event and teamwork experience",
    ],
    tech: ["Event Operations", "Teamwork", "Communication"],
    lessons: [
      "Large events run on coordination and calm problem-solving",
      "Every role affects the experience people actually have",
    ],
    gallery: [{ src: "/experience/dgf.jpg", caption: "Digital Government Forum" }],
  },
];
