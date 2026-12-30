export const site = {
  name: "Tang Sonika",
  firstName: "Sonika",
  title: "Software Engineering",
  intro:
    "Building practical software and machine learning projects, from production web systems and mobile apps to Khmer-language data pipelines.",
  location: "Phnom Penh, Cambodia",
  email: "sonikatang630@gmail.com",
  phone: "+855 16 974 060",
  resumeUrl: "/Sonika_Tang-CV.pdf",
  url: "https://sonika-tang-portfolio.vercel.app",
  socials: {
    github: "https://github.com/sonika-tang",
    linkedin: "https://www.linkedin.com/in/sonika-tang/",
    email: "mailto:sonikatang630@gmail.com",
  },
  githubUser: "sonika-tang",
} as const;

/** Current standing — shown directly under the hero introduction. */
export const currentStatus = [
  { label: "Software Engineering Student", detail: "Bachelor of Computer Science, CADT" },
  { label: "Applied AI", detail: "Internship", available: true },
] as const;

/** Quick overview highlights — the ten-second read. */
export const highlights = [
  {
    title: "Three-month internship with a Japanese company",
    detail:
      "Worked remotely for NEXT MAKE Inc. (Osaka), completing 18 features, enhancements and bug fixes on a live business system.",
  },
  {
    title: "Machine learning and data",
    detail:
      "Built a Khmer news search engine over 3,726 articles, and trained Khmer text classifiers and credit-risk models.",
  },
  {
    title: "Leadership and mentoring",
    detail:
      "Co-team lead in Next Gen Engagement Program batch II and trained junior students.",
  },
  {
    title: "Building Khmer Lexicon - Domra-Tech",
    detail:
      "Project designed around Khmer as the primary language which is a trilingual technical lexicon (Khmer-English-French).",
  },
] as const;

/** Featured technologies — the stack I actually work in. */
export const featuredTech = [
  {
    category: "Languages",
    items: ["Python", "TypeScript", "JavaScript"],
  },
  {
    category: "Machine Learning, Data & Quantum",
    items: ["scikit-learn", "Pandas", "Jupyter Notebook", "khmer-nltk", "BeautifulSoup", "Gradio", "Streamlit", "Qiskit"],
  },
  {
    category: "Frontend",
    items: ["React", "Next.js", "React Admin", "Material UI"],
  },
  {
    category: "Backend",
    items: ["NestJS", "Node.js", "Express.js", "Prisma"],
  },
  {
    category: "Mobile",
    items: ["Flutter"],
  },
  {
    category: "Database",
    items: ["MySQL", "PostgreSQL", "SQLite", "Firebase"],
  },
  {
    category: "DevOps & Cloud",
    items: ["Docker", "GitHub Actions", "AWS"],
  },
  {
    category: "Testing & Tools",
    items: ["Pytest", "Vitest", "Git", "GitHub", "Figma"],
  },
] as const;

export const stats = [
  { value: "3", label: "Months at a Japanese company", hint: "Remote Internship, NEXT MAKE Inc." },
  { value: "6+", label: "Projects Shipped", hint: "Website, App, Data & ML" },
  { value: "3", label: "Languages Spoken", hint: "Khmer, English, Japanese" },
] as const;
