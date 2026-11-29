export const site = {
  name: "Tang Sonika",
  firstName: "Sonika",
  title: "Software & Machine Learning Engineer",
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
  { label: "Available for Software Engineering & ML", detail: "Internships & graduate roles", available: true },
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
      "Built a Khmer text pipeline over 3,726 news articles and trained credit-risk models on 31,650 loan records.",
  },
  {
    title: "Leadership and mentoring",
    detail:
      "Co-team lead in Next Gen Engagement Program batch II and trained junior students.",
  },
  {
    title: "Building Khmer-first - Domra-Tech",
    detail:
      "Project designed around Khmer as the primary language which is a trilingual technical lexicon.",
  },
] as const;

/** Featured technologies — the stack I actually work in. */
export const featuredTech = [
  "Python",
  "TypeScript",
  "JavaScript",
  "scikit-learn",
  "Pandas",
  "Jupyter Notebook",
  "khmer-nltk",
  "BeautifulSoup",
  "Gradio",
  "React",
  "Next.js",
  "React Admin",
  "NestJS",
  "Node.js",
  "Express.js",
  "Prisma",
  "Material UI",
  "Flutter",
  "MySQL",
  "PostgreSQL",
  "SQLite",
  "Firebase",
  "Docker",
  "AWS",
  "GitHub Actions",
  "Git",
  "GitHub",
  "Pytest",
  "Vitest",
  "Figma",
] as const;

export const stats = [
  { value: "3", label: "Months at a Japanese company", hint: "Remote internship, NEXT MAKE Inc." },
  { value: "6+", label: "Projects shipped", hint: "Web, mobile, data & ML" },
  { value: "20+", label: "Certificates earned", hint: "Technical & leadership" },
  { value: "3", label: "Languages spoken", hint: "Khmer, English, Japanese" },
] as const;
