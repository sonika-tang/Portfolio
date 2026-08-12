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
  gallery?: { src: string; caption: string; pending?: boolean }[];
}

export const experiences: Experience[] = [
  {
    id: "japan-internship",
    role: "Software Engineer Intern",
    company: "Internship in Japanese company",
    location: "Japan",
    period: "3 months",
    type: "internship",
    summary:
      "Selected for a three-month engineering Internship in Japanese companyese company, contributing production features to an enterprise Automobile Management System within an international team.",
    overview:
      "This was the point where I stopped being a student who codes and started being an engineer who ships. For three months in Japanese company I worked inside a real engineering team on an Automobile Management System — a live business platform, not a class project.",
    responsibilities: [
      "Built and shipped production features for an enterprise automobile management platform",
      "Worked in TypeScript across a NestJS API and a React Admin frontend",
      "Queried data through Prisma against a relational schema",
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
      "Delivered production features that shipped into a live business system",
      "Became productive in a previously unfamiliar TypeScript stack within the internship",
      "Returned with a professional engineering standard I now apply to every project",
    ],
    achievements: [
      "Contributed production-grade features to a real enterprise platform",
      "Learned NestJS, Prisma, React Admin and Material UI on the job",
      "Adapted quickly to a Japanese professional engineering environment",
    ],
    tech: ["TypeScript", "NestJS", "Prisma", "React Admin", "Material UI", "MySQL", "Git"],
    lessons: [
      "How real engineering teams plan, review and ship software",
      "Read the codebase before writing code",
      "Clear communication matters",
    ],
    gallery: [
      { src: "/experience/japan-1.jpg", caption: "Internship in Japan" }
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
