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

export interface Award {
  id: string;
  title: string;
  org: string;
  date: string;
  description: string;
  image: { src: string; caption: string };
}

export const awards: Award[] = [
  {
    id: "nextgen-first-place",
    title: "First Place Award — Team Domra",
    org: "Next Gen Engagement Program, Batch II",
    date: "2025",
    description:
      "Won first place with team Domra at the Next Gen Engagement Program, organised at the Institute of Digital Technology, CADT.",
    image: { src: "/experience/award-domra.jpg", caption: "Team Domra receiving the First Place Award" },
  },
];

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
      { src: "/experience/japan-1.jpg", caption: "With the internship team", aspect: "aspect-[16/9]" },
      { src: "/experience/japan-2.jpg", caption: "Internship group", aspect: "aspect-[16/9]" },
    ],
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
      "Co-organised the program as a co-team leader across a six-month cycle",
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
  {
    id: "cdc-digital-literacy-2026",
    role: "Volunteer — AI & Digital Safety Trainer",
    company: "Community Development Centre (CDC)",
    location: "Cambodia",
    period: "Dec 2026",
    type: "volunteer",
    summary:
      "Trained 15 community members in AI for education and digital safety over three sessions at a Community Development Centre.",
    overview:
      "Not everyone has equal access to digital knowledge, and people with limited digital literacy risk being left behind. Our team reached out to a Community Development Centre with one vision: bridging the digital gap through community collaboration to uplift Cambodia. As a trainer, I helped participants understand AI, use it in education and everyday tasks, and stay safe online.",
    responsibilities: [
      "Trained participants in AI in Education and Digital Safety",
      "Made AI education understandable to people of all backgrounds",
      "Helped participants use AI tools for education and everyday activities",
      "Built awareness of responsible AI use, privacy and online security",
    ],
    challenges: [
      {
        title: "Different digital literacy levels",
        detail:
          "Participants started from very different levels. The answer is to begin with fundamental concepts and give step-by-step guidance.",
      },
      {
        title: "Limited training time",
        detail:
          "Three sessions cannot cover everything. Essential topics have to come first, in well-organised lessons, with materials for self-learning between sessions.",
      },
      {
        title: "Limited digital equipment",
        detail:
          "There were not enough devices for everyone. Shared practice activities help, along with seeking additional equipment support.",
      },
    ],
    results: [
      "Completed 3 training sessions",
      "Reached 15 participants: teachers, administrators, volunteers, interns and students",
    ],
    achievements: ["Trained 15 community members in AI and digital safety"],
    tech: ["Training", "AI in Education", "Digital Safety", "Community Outreach"],
    lessons: [
      "Start with the fundamentals and go step by step",
      "Teach what matters most first, and leave materials people can study on their own",
      "Plan activities around the equipment people actually have",
    ],
    gallery: [
      { src: "/experience/CDC-Me.jpeg", caption: "Leading a session on AI chat assistants", aspect: "aspect-[4/3]" },
      { src: "/experience/CDC-Training.jpeg", caption: "With participants at the Community Development Centre", aspect: "aspect-[4/3]" },
    ],
  },
  {
    id: "ais-peer-2-peer",
    role: "Head of Peer 2 Peer Club",
    company: "American Intercon School (AIS)",
    location: "Phnom Penh, Cambodia",
    period: "Nov 2022 - Nov 2023",
    type: "leadership",
    summary:
      "Led the Peer 2 Peer club in high school and taught Grade 12 Math, in a student club focused on Math, Physics and Chemistry.",
    overview:
      "In high school I was head of the Peer 2 Peer club, where students help other students learn. The club focused on teaching core subjects: Math, Physics and Chemistry. I led it for a year and taught Grade 12 Math, as part of the third generation of the AIS Student Council.",
    responsibilities: [
      "Led the Peer 2 Peer club and its members for one year",
      "Taught Grade 12 Math to fellow students",
      "Guided the club's teaching in Math, Physics and Chemistry",
    ],
    challenges: [],
    results: [
      "Ran the club successfully for a full year",
      "Students improved in the subjects we taught",
    ],
    achievements: ["Led a student teaching club for one year"],
    tech: ["Leadership", "Peer Teaching", "Math", "Physics", "Chemistry"],
    lessons: [
      "Explaining a topic simply means understanding it well first",
      "Every student learns at a different pace, so patience matters",
      "Leading a club means planning ahead and supporting its members",
    ],
    gallery: [
      { src: "/experience/ais-certificate.jpg", caption: "Certificate of Achievement, AIS Student Council", aspect: "aspect-[7/5]" },
    ],
  },
];
