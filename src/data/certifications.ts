export interface Certification {
  id: string;
  title: string;
  issuer: string;
  /** Month and year, e.g. "Jun 2026" */
  date: string;
  topic: string;
  description: string;
  image: string;
  /** The certificate itself (PDF or image), stored in /public/certifications */
  file: string;
  /** Public course page, if there is one */
  courseUrl?: string;
  /** Issuer page that confirms the certificate */
  verifyUrl?: string;
  /** Related case study on this site */
  project?: { slug: string; title: string };
}

export interface Badge {
  id: string;
  title: string;
  issuer: string;
  date: string;
  image: string;
  /** Public page that proves the badge, e.g. Credly */
  verifyUrl?: string;
}

/** Self-study courses only, newest first. */
export const certifications: Certification[] = [
  {
    id: "space-sustainability-guidelines",
    title: "Guidelines for the Long-term Sustainability of Outer Space Activities",
    issuer: "United Nations Office for Outer Space Affairs, on UNODC Global eLearning",
    date: "Dec 2026",
    topic: "Space Sustainability",
    description:
      "An introduction to the 21 United Nations guidelines that help countries and organisations keep outer space safe and usable in the long term.",
    image: "/certifications/space-sustainability-guidelines.png",
    file: "/certifications/space-sustainability-guidelines.pdf",
    verifyUrl: "https://elearningunodc.org/admin/tool/certificate/index.php?code=9431739318ST",
  },
  {
    id: "introduction-to-quantum-computing",
    title: "Introduction to Quantum Computing",
    issuer: "The Open University, OpenLearn",
    date: "Dec 2026",
    topic: "Quantum Computing",
    description:
      "An 8-hour course on qubits, quantum gates, entanglement and how quantum circuits work.",
    image: "/certifications/introduction-to-quantum-computing.png",
    file: "/certifications/introduction-to-quantum-computing.pdf",
    courseUrl:
      "https://www.open.edu/openlearn/science-maths-technology/introduction-quantum-computing/content-section-0",
    project: { slug: "quantum-route-optimization", title: "Quantum Route Optimization" },
  },
  {
    id: "introduction-to-mcp",
    title: "Introduction to Model Context Protocol",
    issuer: "Anthropic",
    date: "Jun 2026",
    topic: "Applied AI",
    description:
      "How to connect AI models to outside tools and data with MCP, including building a server and client in Python with tools, resources and prompts.",
    image: "/certifications/introduction-to-mcp.png",
    file: "/certifications/introduction-to-mcp.pdf",
  },
  {
    id: "claude-101",
    title: "Claude 101",
    issuer: "Anthropic",
    date: "Jun 2026",
    topic: "Applied AI",
    description: "An introduction to working with Claude, Anthropic's AI assistant.",
    image: "/certifications/claude-101.png",
    file: "/certifications/claude-101.pdf",
  },
  {
    id: "sustainable-development-goals",
    title: "Sustainable Development Goals Masterclass",
    issuer: "OSG Youth Alliance, with content from SDG Academy and UNITAR",
    date: "Aug 2025",
    topic: "Sustainability",
    description:
      "Passed five courses on sustainable cities, putting the Sustainable Development Goals into practice, environmental governance, climate cooperation and technology for climate action.",
    image: "/certifications/sustainable-development-goals.jpg",
    file: "/certifications/sustainable-development-goals.pdf",
    verifyUrl: "https://masterclass.osg.sg/admin/tool/certificate/index.php?code=7888991127ST",
  },
];

/** Add badges here; the section appears on the page once there is at least one. */
export const badges: Badge[] = [];
