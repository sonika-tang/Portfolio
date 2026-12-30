export const bio = {
  short:
    "Full-stack software engineer and Software Engineering student at CADT, building practical software with modern web technologies, mobile development and user-centered design.",
  long: [
    "I build software for people who don't get built for very often.",
    "That sentence took me a few years to arrive at. I'm a Bachelor of Computer Science student majoring in Software Engineering at the Cambodia Academy of Digital Technology, and a trainee in the Japanese IT Pathway at the American University of Phnom Penh. But the thing that actually shaped how I work wasn't a class — it was noticing how much software in Cambodia asks people to adapt to it, rather than the other way around. English-first interfaces for Khmer-speaking users. Apps that assume a stable connection. Systems that ignore how the work is actually done.",
    "So my projects keep circling the same idea from different angles. A marketplace where farmers and buyers trade in Khmer, because translating an English interface isn't the same as designing for someone. A trilingual technical lexicon, because you shouldn't need English to learn computer science. A risk-analysis app that works with no connection at all, because assuming connectivity excludes the people who need it most.",
    "Then Japan changed the other half of the equation. Three months inside a real engineering team, contributing production features to a live automobile management system in a TypeScript stack I'd never touched — NestJS, Prisma, React Admin. I learned that caring about users is necessary but not sufficient: you also have to write code that survives review, that another engineer can maintain, that holds up when you're no longer there. That standard is the thing I brought home.",
    "The third thread is people. As co-team leader and trainer in the Next Gen Engagement Program, I spent six months teaching a cohort of junior students and guiding them through a real project — which turned out to be the fastest way to find every gap in my own understanding.",
  ],
};

/** What I believe about building software. */
export const values = [
  {
    title: "Localisation is a design decision",
    detail:
      "Not a translation step at the end. If the people using something think in Khmer, the product should be designed in Khmer from the first wireframe — roles, flows, payment methods and all.",
  },
  {
    title: "Constraints sharpen architecture",
    detail:
      "Fully offline. No state library. An unfamiliar stack I'm not allowed to replace. Every real constraint I've worked under produced a better structure than an open brief would have.",
  },
  {
    title: "Write for the next maintainer",
    detail:
      "Code that runs is the low bar. Code that a colleague can read, review and safely change six months later is the actual job — and code review is where I learned the difference.",
  },
  {
    title: "Understand before you build",
    detail:
      "In a new codebase, conventions are the real specification. In a new problem, the users are. Both deserve reading before I write a line.",
  },
];

/** How I approach a problem. */
export const problemSolving = [
  {
    step: "Understand the person, not just the ticket",
    detail:
      "Who is actually going to use this, in what conditions, in what language? Bromoul began with two concrete roles — farmer and buyer — rather than an abstract 'user', and that decision shaped every screen after it.",
  },
  {
    step: "Find the constraint that matters most",
    detail:
      "Usually one constraint dominates and the architecture follows from it. For Domra Tech Mobile it was unreliable connectivity, which made offline-first non-negotiable and settled a dozen smaller decisions at once.",
  },
  {
    step: "Model the data before the interface",
    detail:
      "On Domra Tech I designed the schema and API contract first so four people could work in parallel. Get the model right and the UI becomes straightforward; get it wrong and no amount of frontend work saves it.",
  },
  {
    step: "Ship small, review honestly",
    detail:
      "Narrow changes get real review instead of a rubber stamp. Japan taught me that feedback landing on my code is not criticism of me — it's the mechanism that makes the code good.",
  },
  {
    step: "Then simplify",
    detail:
      "The last pass is removing what isn't earning its place — a screen, an abstraction, a decorative flourish. What's left is usually the actual product.",
  },
];

export const mission =
  "To build practical, human-centred software that makes technology more accessible — especially for Khmer-speaking communities — while growing into a well-rounded, internationally-minded software engineer.";

export const vision =
  "To become a software engineer who bridges Cambodia and the world: shipping products that respect local language and context, and mentoring the next generation of Cambodian developers along the way.";

export const careerGoals = [
  "Grow into a versatile full-stack engineer with production experience",
  "Deepen expertise in scalable web and mobile architecture",
  "Contribute to products with real, measurable user impact",
  "Keep working across cultures — building on my internship with a Japanese company",
  "Mentor and uplift junior developers in Cambodia's tech community",
];

export const languages = [
  { name: "Khmer", level: "Mother Tongue", pct: 100 },
  { name: "English", level: "Upper-Intermediate", pct: 78 },
  { name: "Japanese", level: "Learning (IT Pathway)", pct: 45 },
];

export interface SkillGroup {
  category: string;
  skills: { name: string; level: number }[]; // level 0-100
}

export const skillGroups: SkillGroup[] = [
  {
    category: "Machine Learning, Data & Quantum",
    skills: [
      { name: "Python", level: 60 },
      { name: "scikit-learn", level: 60 },
      { name: "Pandas", level: 60 },
      { name: "Jupyter Notebook", level: 60 },
      { name: "Khmer NLP (khmer-nltk)", level: 60 },
      { name: "Web Scraping (BeautifulSoup)", level: 60 },
      { name: "Gradio", level: 60 },
      { name: "Streamlit", level: 60 },
      { name: "Qiskit", level: 60 },
    ],
  },
  {
    category: "Frontend",
    skills: [
      { name: "React", level: 88 },
      { name: "TypeScript", level: 84 },
      { name: "JavaScript", level: 60 },
      { name: "Next.js", level: 76 },
      { name: "React Admin", level: 78 },
      { name: "Material UI", level: 78 },
      { name: "Tailwind CSS", level: 84 },
      { name: "HTML & CSS", level: 90 },
    ],
  },
  {
    category: "Backend",
    skills: [
      { name: "NestJS", level: 78 },
      { name: "Node.js & Express", level: 82 },
      { name: "Prisma", level: 78 },
      { name: "REST APIs & JWT", level: 80 },
      { name: "Sequelize ORM", level: 78 },
    ],
  },
  {
    category: "Mobile",
    skills: [
      { name: "Flutter & Dart", level: 82 },
      { name: "Provider / State Mgmt", level: 76 },
      { name: "GoRouter", level: 76 },
      { name: "Firebase", level: 74 },
    ],
  },
  {
    category: "Database",
    skills: [
      { name: "MySQL", level: 82 },
      { name: "PostgreSQL", level: 78 },
      { name: "SQLite", level: 80 },
    ],
  },
  {
    category: "Testing, Tools & Cloud",
    skills: [
      { name: "Git & GitHub", level: 88 },
      { name: "Docker", level: 60 },
      { name: "GitHub Actions", level: 60 },
      { name: "Pytest & Vitest", level: 60 },
      { name: "AWS", level: 60 },
      { name: "Vercel / Render", level: 80 },
      { name: "Figma", level: 82 },
      { name: "Swagger / Postman", level: 76 },
    ],
  },
];

export const softSkills = [
  "Leadership",
  "Project Management",
  "Critical Thinking",
  "Analytical Thinking",
  "Team Collaboration",
  "Mentoring & Training",
  "Communication",
  "Adaptability",
];

export const interests = [
  "UX/UI Design",
  "Khmer Localisation & Language Tech",
  "Fintech (Bakong KHQR)",
  "Mobile Development",
  "Community & Education",
  "Learning Japanese",
];

export const funFacts = [
  "I build products Khmer-first — localisation is a design choice, not an afterthought.",
  "I interned remotely with a software company in Osaka, Japan.",
  "I integrated Cambodia's Bakong KHQR into a mobile app.",
  "I've trained and mentored an entire cohort of junior students.",
  "I code across three language stacks: web (JS/TS), mobile (Dart), and systems (C++).",
];

/** Career journey timeline — student → leader → intern → engineer */
export interface TimelineItem {
  year: string;
  title: string;
  org: string;
  detail: string;
  kind: "education" | "project" | "leadership" | "internship" | "volunteer";
}

export const journey: TimelineItem[] = [
  {
    year: "2017 - 2023",
    title: "High School",
    org: "American Intercon School (AIS)",
    detail: "Completed high school, building the English foundation and curiosity that led me into computer science.",
    kind: "education",
  },
  {
    year: "2024 - Present",
    title: "Bachelor of Computer Science — Software Engineering",
    org: "Cambodia Academy of Digital Technology (CADT)",
    detail: "Specialising in Software Engineering, with a focus on usable, user-oriented digital solutions.",
    kind: "education",
  },
  {
    year: "2024 - Present",
    title: "Japanese IT Pathway x NEXTMAKE",
    org: "American University of Phnom Penh",
    detail: "Studying Japanese and IT to prepare for working in Japan's software industry.",
    kind: "education",
  },
  {
    year: "2025",
    title: "Full-Stack Projects Begin",
    org: "CADT",
    detail: "Shipped the Blood Donation System and started Domra Tech — my first real full-stack and API work.",
    kind: "project",
  },
  {
    year: "May - Oct 2025",
    title: "Co-Team Leader & Trainer",
    org: "Next Gen Engagement Program — Batch II",
    detail: "Led and mentored junior students through a real-world problem-solving project.",
    kind: "leadership",
  },
  {
    year: "Dec 2025",
    title: "Volunteer",
    org: "Digital Government Forum (DGF)",
    detail: "Supported a national digital-government event as hospitality and contest assistant.",
    kind: "volunteer",
  },
  {
    year: "Dec 2025 - Jan 2026",
    title: "Bromoul & Everyday Risk Analyzer",
    org: "CADT",
    detail: "Built a Khmer-first marketplace and an offline Flutter risk-analysis app back to back.",
    kind: "project",
  },
  {
    year: "Recent",
    title: "Software Engineer Intern",
    org: "Internship in Japanese company",
    detail: "Contributed to an Automobile Management System in an international engineering team — my first professional role.",
    kind: "internship",
  },
];

export const education = [
  {
    school: "Cambodia Academy of Digital Technology (CADT)",
    degree: "Bachelor of Computer Science — Software Engineering",
    period: "2024 - Present",
    detail: "Specialising in Software Engineering with a focus on user-oriented digital solutions.",
  },
  {
    school: "American University of Phnom Penh",
    degree: "Japanese IT Pathway x NEXTMAKE",
    period: "2024 - Present",
    detail: "Studying Japanese and IT — preparing to work in Japan's technology industry.",
  },
];

export const references = [
  {
    name: "Ms. Monirath Sokchovy",
    role: "Lecturer - Researcher at CADT",
    phone: "(+855) 17 432 976",
    email: "sokchovy.monirath@cadt.edu.kh",
  },
];
