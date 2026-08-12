export const site = {
  name: "Tang Sonika",
  firstName: "Sonika",
  title: "Full-Stack Software Engineer",
  intro:
    "Building practical software with modern web technologies, mobile development, and user-centered design.",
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
  { label: "Available for Software Engineering", detail: "Internships & graduate roles", available: true },
] as const;

/** Quick overview highlights — the ten-second read. */
export const highlights = [
  {
    title: "Three months Internship in Japanese companyese company",
    detail:
      "Completed an international internship, contributing production features to a live business system alongside senior engineers.",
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
  "TypeScript",
  "JavaScript",
  "React",
  "Next.js",
  "NestJS",
  "Node.js",
  "React Admin",
  "Prisma",
  "Material UI",
  "Flutter",
  "Firebase",
  "AWS",
  "PostgreSQL",
  "MySQL",
  "Figma",
  "Dokcer",
  "Git",
  "GitHub",
] as const;

export const stats = [
  { value: "3", label: "Months engineering in Japan", hint: "International internship" },
  { value: "6+", label: "Projects shipped", hint: "Web, mobile & enterprise" },
  { value: "20+", label: "Certificates earned", hint: "Technical & leadership" },
  { value: "3", label: "Languages spoken", hint: "Khmer, English, Japanese" },
] as const;
