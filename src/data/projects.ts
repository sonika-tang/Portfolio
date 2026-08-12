export type ProjectStatus = "production" | "academic" | "internship" | "research";

export interface ProjectLink {
  label: string;
  href: string;
  kind: "github" | "demo" | "slides" | "video";
}

export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  category: "Web" | "Mobile" | "Full-Stack" | "Research" | "Enterprise";
  role: string;
  period: string;
  status: ProjectStatus;
  featured: boolean;
  /** Ordering weight — lower shows first */
  weight: number;
  tech: string[];
  /** Short card blurb */
  summary: string;
  /** One-line role/context shown in the index */
  indexNote: string;
  /** Longer overview paragraph(s) */
  overview: string;
  problem: string;
  /** How I approached understanding the problem — users, constraints, prior art */
  research?: string;
  /** Product/UX design thinking */
  design?: string;
  /** Concrete engineering/product decisions and the reasoning behind them */
  decisions?: { choice: string; why: string }[];
  solution: string;
  /** Impact statement shown on the homepage featured block */
  impact?: string;
  /** Notable implementation details / engineering decisions */
  implementation?: string;
  /** Outcome / results statement */
  results?: string;
  features: string[];
  contribution: string[];
  challenges: string[];
  lessons: string[];
  architecture?: string;
  database?: string;
  timeline?: { date: string; title: string; detail: string }[];
  links: ProjectLink[];
  /**
   * Screenshot/gallery placeholders. Replace `src` with real assets in /public/projects.
   * `pending: true` renders a labelled placeholder in the UI.
   */
  gallery: { src: string; caption: string; pending?: boolean }[];
}

export const projects: Project[] = [
  {
    slug: "automobile-management-system",
    title: "Automobile Management System",
    subtitle: "Enterprise management platform built during an Internship in Japanese company",
    category: "Enterprise",
    role: "Software Engineer Intern",
    period: "3-month internship, Japan",
    status: "internship",
    featured: true,
    weight: 1,
    tech: ["TypeScript", "NestJS", "Prisma", "React Admin", "Material UI", "MySQL", "Git"],
    summary:
      "An enterprise platform for managing automobile operations — vehicle records, data and daily workflows — where I shipped production features during a three-month engineering Internship in Japanese companyese company.",
    indexNote: "Enterprise platform · Software Engineer Intern, Japan",
    impact:
      "Shipped production features into a live business system and became productive in an unfamiliar TypeScript stack within three months.",
    research:
      "Inside an established team, the research is the codebase. Before writing anything I read existing modules to understand how vehicle records were structured, how the NestJS services were organised, and what the team's review standards actually were. Understanding the conventions was the real specification — more useful than any document.",
    design:
      "The right instinct in a mature production system is restraint. Rather than introducing new interface patterns, I kept every screen consistent with what staff already knew, using the React Admin and Material UI conventions the platform was built on. Good enterprise software disappears into the workflow instead of announcing itself.",
    decisions: [
      {
        choice: "Learn the team's stack rather than reach for my own",
        why: "I arrived knowing React and Express. Rebuilding familiar patterns inside an unfamiliar codebase would have created a maintenance burden for the team after I left, so I learned NestJS, Prisma and React Admin on the job instead.",
      },
      {
        choice: "Enforce integrity at the schema, not the UI",
        why: "Validation patched into the interface leaks the moment another client touches the data. Constraints modelled through Prisma against the relational schema hold regardless of who writes to it.",
      },
      {
        choice: "Small, reviewable changes",
        why: "Large pull requests get shallow reviews. Keeping changes narrow meant reviewers could actually catch things — which is the entire point of the process.",
      },
    ],
    implementation:
      "Features were built end-to-end in TypeScript: NestJS services and controllers on the server, Prisma for data modelling and queries, and React Admin with Material UI on the client. Every change went through code review, and the emphasis throughout was maintainability — clear naming, narrow changes, and integrity enforced at the data layer.",
    results:
      "Delivered production features that shipped into a live business system, and became productive in a previously unfamiliar stack within the placement. By the end I was passing code review consistently — the clearest signal that I could contribute on a real team, not just in coursework.",
    overview:
      "During a three-month Internship in Japanese company I contributed to an Automobile Management System — an enterprise platform used to organise vehicle data, records and operational workflows for a real business. This was my first experience of professional software engineering: an unfamiliar TypeScript stack, senior engineers reviewing every change, and features that had to meet production expectations rather than a marking rubric.",
    problem:
      "Automobile operations depend on records that are easy to scatter across spreadsheets, paper and disconnected tools. Staff needed one reliable system to manage vehicles, records and daily operations accurately — and, critically, it had to fit the way the team already worked rather than forcing a new process on them.",
    solution:
      "A structured management platform built on a NestJS API with Prisma over a relational schema, and a React Admin interface using Material UI. Data integrity is enforced at the schema level, the interface follows patterns staff already recognise, and the codebase is written to be maintained by the team long after any one contributor leaves.",
    features: [
      "Centralised vehicle and operational record management",
      "Role-aware workflows matching existing staff processes",
      "Relational data model with integrity constraints enforced via Prisma",
      "Admin interface built on React Admin and Material UI conventions",
      "Type-safe end to end with TypeScript across API and client",
      "Delivered through Git-based version control and code review",
    ],
    contribution: [
      "Built and shipped production features end-to-end under senior-engineer mentorship",
      "Wrote NestJS services and controllers in TypeScript",
      "Modelled and queried data through Prisma against the relational schema",
      "Implemented admin screens with React Admin and Material UI",
      "Participated in code review and iterated on professional feedback",
    ],
    challenges: [
      "Learning NestJS, Prisma and React Admin from scratch inside a live codebase",
      "Meeting a production review standard rather than a coursework one",
      "Communicating technical detail precisely across language and culture",
      "Balancing delivery speed against maintainable, reviewable code",
    ],
    lessons: [
      "Read the codebase before writing code — conventions are the real specification",
      "Code review is the fastest way to level up, if you let the feedback land",
      "Write for the person who maintains it next, not just for the compiler",
      "Clear communication matters as much as correct code on an international team",
    ],
    architecture:
      "TypeScript throughout. A NestJS API layer exposing the domain, Prisma as the data-access layer over a MySQL relational schema, and a React Admin client using Material UI for the operational interface.",
    database:
      "A relational MySQL schema modelling vehicles, records and operational entities, accessed through Prisma. Integrity constraints are defined in the schema so they hold no matter which client writes to the data.",
    links: [],
    gallery: [
      { src: "/projects/automobile-management-system/cover.png", caption: "System overview" },
      { src: "/projects/automobile-management-system/dashboard.png", caption: "Dashboard" },
      { src: "/projects/automobile-management-system/team.png", caption: "Team & workplace, Japan" },
    ],
    timeline: [
      { date: "Onboarding", title: "Team & tooling", detail: "Set up the environment and learned the team's workflow." },
      { date: "Build", title: "Feature delivery", detail: "Shipped features under mentorship with code review." },
      { date: "Wrap-up", title: "Handover", detail: "Documented work and presented outcomes." },
    ],
  },
  {
    slug: "domra-tech",
    title: "Domra Tech",
    subtitle: "A trilingual (Khmer · English · French) technical lexicon for Cambodia",
    category: "Full-Stack",
    role: "Backend Developer",
    period: "Jul 2025 - Dec 2025",
    status: "academic",
    featured: true,
    weight: 3,
    tech: ["React", "Express.js", "MySQL", "Sequelize", "JWT", "Tailwind CSS", "Swagger"],
    summary:
      "Named after the Khmer word Domra (តម្រា), Domra Tech is a bilingual-to-trilingual technical lexicon bridging English, French and Khmer terminology across Computer Science, AI and emerging technologies.",
    indexNote: "Trilingual lexicon · Backend Developer",
    impact:
      "A working trilingual lexicon with authentication, contributions and moderation — plus an API the whole team could build against without guesswork.",
    decisions: [
      {
        choice: "Design the API contract and schema before any endpoint",
        why: "Four people needed to work in parallel. Agreeing the data model and contract up front meant the frontend team could build against a known shape instead of waiting on me.",
      },
      {
        choice: "Document everything in Swagger",
        why: "An API is only as good as its legibility to the people consuming it. Swagger made the contract testable and self-explanatory, which removed most integration back-and-forth.",
      },
      {
        choice: "Model moderation explicitly, not as an afterthought",
        why: "Community contributions without a review path become a liability fast. Building the contribution and moderation states into the schema kept the lexicon trustworthy.",
      },
    ],
    research:
      "Khmer-speaking learners lack trustworthy technical vocabulary in their own language. The hard question wasn't the UI — it was the data model: how to represent a term across three languages, with categories, contributions and moderation, in a way the frontend team could build against with confidence.",
    design:
      "As backend developer I designed the API contract and schema first, so the whole team could work in parallel. Authentication, contribution and moderation flows were modelled explicitly rather than improvised.",
    implementation:
      "A RESTful Express.js API with JWT auth and bcrypt hashing, over a MySQL schema accessed through Sequelize. Every endpoint is documented and testable via Swagger so the contract is legible to the whole team.",
    results:
      "A working trilingual lexicon with authentication, favourites, contributions, moderation and an admin dashboard — and, just as importantly, an API other developers could consume without guesswork.",
    overview:
      "Domra Tech is a community-driven technical dictionary that makes computing and AI vocabulary accessible to Khmer speakers. It harmonises modern technology with Khmer linguistic heritage — empowering learners, educators and professionals with reliable, localised terminology. As backend developer I focused on the API, authentication, and the data model that powers search, contributions and moderation.",
    problem:
      "Khmer-speaking learners and professionals lack accessible, trustworthy technical vocabulary in their own language, which creates a barrier to digital literacy and inclusion in Cambodia.",
    solution:
      "A full-stack lexicon portal with secure authentication, category browsing, favourites, and a contribution + moderation workflow. A REST API backed by MySQL and Sequelize serves term data, while an admin dashboard manages words and users.",
    features: [
      "Secure user authentication (JWT + bcrypt)",
      "Search terms and explore featured content",
      "Save favourite word cards to a personal list",
      "Browse terms by technical category",
      "Contribute new terms and request missing words",
      "Feedback directly on word cards",
      "Admin dashboard: manage words, users and platform activity",
      "Swagger-documented REST API",
    ],
    contribution: [
      "Built the RESTful backend with Express.js",
      "Implemented JWT authentication and bcrypt password hashing",
      "Designed the MySQL schema and Sequelize models",
      "Documented and tested the API with Swagger",
      "Coordinated with the frontend team on contracts and data flow",
    ],
    challenges: [
      "Modelling trilingual term relationships cleanly in a relational schema",
      "Designing a moderation flow for community contributions",
      "Keeping the API well-documented for a multi-person team",
    ],
    lessons: [
      "Designing an API other developers can consume with confidence",
      "Auth, hashing and validation are non-negotiable foundations",
      "Clear schema design pays off across the whole project",
    ],
    architecture:
      "React (Vite + Tailwind) client · Express.js REST API · JWT auth · MySQL via Sequelize ORM. API testing and docs with Swagger.",
    database:
      "Relational MySQL schema modelling Users, Terms, Categories, Favourites, Contributions and Feedback, accessed through Sequelize models.",
    links: [
      { label: "Live Demo", href: "https://domratechdemo.vercel.app", kind: "demo" },
      { label: "GitHub", href: "https://github.com/sonika-tang/Domra-Tech", kind: "github" },
    ],
    gallery: [
      { src: "/projects/domra-tech/cover.png", caption: "Home & search" },
      { src: "/projects/domra-tech/word-card.png", caption: "Word card with feedback" },
      { src: "/projects/domra-tech/admin.png", caption: "Admin dashboard" },
      { src: "/projects/domra-tech/swagger.png", caption: "Swagger API docs" },
    ],
    timeline: [
      { date: "Jul 2025", title: "API & schema", detail: "Designed the MySQL model and Express endpoints." },
      { date: "Sep 2025", title: "Auth & contributions", detail: "JWT auth and the contribution/moderation flow." },
      { date: "Dec 2025", title: "Polish & docs", detail: "Swagger documentation and integration." },
    ],
  },
  {
    slug: "domra-tech-app",
    title: "Domra Tech — Mobile App",
    subtitle: "Offline-first Flutter app bringing the Khmer tech lexicon to mobile",
    category: "Mobile",
    role: "Mobile Developer",
    period: "Dec 2025 - Apr 2026",
    status: "academic",
    featured: true,
    weight: 4,
    tech: ["Flutter", "Dart", "Provider", "SQLite", "Firebase", "GoRouter", "Bakong KHQR", "AWS"],
    summary:
      "The Capstone II mobile companion to Domra Tech — an offline-first Flutter app with real-time search, speech-to-text, Khmer localisation and native Bakong KHQR payments.",
    indexNote: "Offline-first mobile · Capstone II · Mobile Developer",
    impact:
      "An offline-first app with voice search, Khmer localisation and working Bakong KHQR fintech integration.",
    research:
      "Connectivity in Cambodia is inconsistent, so a network-dependent app would fail many of the people it's meant to serve. That single constraint drove the whole architecture toward offline-first.",
    implementation:
      "Provider for reactive state, GoRouter for navigation, SQLite for offline caching with Firebase-backed sync, plus speech-to-text and native Bakong KHQR generation. Status payloads use strict ENUM validation to protect data integrity.",
    results:
      "A reliable offline-first app with voice search, Khmer localisation and working fintech integration — demonstrating both academic rigour and production readiness.",
    overview:
      "Domra-Tech (mobile) is a community-driven technology resource built with Flutter, giving users seamless access to tech terminology, real-time search and the ability to contribute new terms or corrections. Built offline-first for reliability across varying network conditions, it features deep Khmer localisation and integrates the Cambodian Bakong KHQR payment standard — bridging academic rigour with real fintech readiness.",
    problem:
      "Khmer speakers lack accessible, localised tech resources on mobile, and connectivity is inconsistent — so a network-dependent app would fail many of the people it's meant to serve.",
    solution:
      "An offline-first architecture with SQLite caching and Firebase-backed sync. Provider drives reactive state, GoRouter handles navigation and deep links, speech-to-text powers voice search, and Bakong KHQR enables local micro-transactions for premium features.",
    features: [
      "Offline-first: SQLite caching for read access without a connection",
      "Real-time search with 500ms debounced throttling",
      "Speech-to-text voice search for accessibility",
      "Full Khmer localisation with NotoSansKhmer typography",
      "Community contribution flow with image uploads and validation",
      "Bakong KHQR payments for premium features",
      "Firebase authentication and cloud image storage",
    ],
    contribution: [
      "Built the Flutter app with Provider state management",
      "Implemented offline-first sync between SQLite and Firebase",
      "Integrated Bakong KHQR payments and speech-to-text",
      "Implemented Khmer localisation and the contribution workflow",
    ],
    challenges: [
      "Designing reliable offline-to-online synchronisation",
      "Enforcing data integrity with ENUM-based status validation",
      "Handling Khmer typography and localisation correctly",
    ],
    lessons: [
      "Offline-first changes how you think about state and sync",
      "Fintech integration demands strict data-integrity discipline",
      "Accessibility features (voice, language) widen real-world reach",
    ],
    architecture:
      "Flutter presentation layer (Provider + GoRouter) · SQLite offline cache · Firebase auth & storage · AWS-hosted backend APIs · Bakong KHQR + Speech-to-Text integrations.",
    links: [{ label: "GitHub", href: "https://github.com/sonika-tang/Domra-Tech-App", kind: "github" }],
    gallery: [
      { src: "/projects/domra-tech-app/cover.png", caption: "Search screen" },
      { src: "/projects/domra-tech-app/contribution.png", caption: "Contribution flow" },
      { src: "/projects/domra-tech-app/khqr.png", caption: "Bakong KHQR payment" },
    ],
  },
  
  {
    slug: "blood-donation-system",
    title: "Blood Donation Management System",
    subtitle: "Full-stack platform for blood donations, requests and inventory",
    category: "Full-Stack",
    role: "Frontend Developer",
    period: "2025",
    status: "academic",
    featured: true,
    weight: 5,
    tech: ["React", "Vite", "Node.js", "Express", "Sequelize", "PostgreSQL", "JWT"],
    summary:
      "A full-stack web application that streamlines blood-bank operations — appointment scheduling, real-time availability, donor dashboards, inventory management and role-based access.",
    indexNote: "Healthcare platform · Frontend Developer",
    impact:
      "A role-aware platform covering scheduling, live availability, eligibility screening and inventory for three distinct user groups.",
    research:
      "Blood-bank operations are often manual and fragmented — appointments, inventory and eligibility screening live in separate places, making it hard to match supply with urgent demand.",
    design:
      "Three distinct audiences — donors, medical staff, administrators — needed three coherent views over one system, so role-based access had to be designed into the UI from the start, not bolted on.",
    results:
      "A role-aware platform covering scheduling, real-time availability, eligibility screening, blood-bag tracking and inventory — with a clean React frontend wired to a secured API.",
    overview:
      "The Blood Donation Management System modernises how blood banks operate and how donors engage. It brings together a donor-facing portal, medical-staff tools and an admin back office into one platform, with secure authentication and role-based access control across donors, staff and administrators.",
    problem:
      "Blood-bank operations are often manual and fragmented — appointments, inventory and eligibility screening live in separate places, making it hard to match supply with urgent demand.",
    solution:
      "A role-aware platform: donors schedule appointments and track eligibility, staff run digital eligibility screening and blood-bag tracking, and admins manage inventory and roles — all backed by a PostgreSQL data model and JWT-secured API.",
    features: [
      "JWT authentication with RBAC (Admin, Staff, Donor)",
      "Appointment scheduling with calendar integration",
      "Real-time blood-type availability checks",
      "Donor dashboard: history and eligibility status",
      "Inventory management (CRUD) for blood stock",
      "Digital eligibility screening questionnaires",
      "Blood-bag tracking with barcode / UUID generation",
      "Educational hub for donation safety",
    ],
    contribution: [
      "Built the React (Vite) frontend and page-level layouts",
      "Implemented auth context and protected routes",
      "Wired the UI to the Express API via a service layer",
      "Designed donor and inventory-facing screens",
    ],
    challenges: [
      "Representing complex eligibility and cross-matching logic in the UI",
      "Keeping role-based views consistent and secure",
      "Coordinating frontend contracts with the backend team",
    ],
    lessons: [
      "RBAC has to be designed into the UI, not bolted on",
      "Health-domain apps demand careful, clear state handling",
      "Structuring a React app with layouts, context and services scales well",
    ],
    architecture:
      "React (Vite) client with Auth context, layouts and a service layer · Node.js + Express API · Sequelize ORM over PostgreSQL · JWT authentication.",
    links: [
      { label: "Live Demo", href: "https://blood-donation-topaz-kappa.vercel.app", kind: "demo" },
      { label: "GitHub", href: "https://github.com/sonika-tang/blood_donation", kind: "github" },
    ],
    gallery: [
      { src: "/projects/blood-donation-system/cover.png", caption: "Home" },
      { src: "/projects/blood-donation-system/scheduling.png", caption: "Donation scheduling" },
      { src: "/projects/blood-donation-system/inventory.png", caption: "Inventory dashboard" },
    ],
  },
  {
    slug: "everyday-risk-analyzer",
    title: "Everyday Risk Analyzer",
    subtitle: "A fully offline Flutter app that surfaces small, repeated daily risks",
    category: "Mobile",
    role: "Mobile Developer",
    period: "Dec 2025 - Jan 2026",
    status: "academic",
    featured: true,
    weight: 6,
    tech: ["Flutter", "Dart", "SQLite", "Shared Preferences", "Figma"],
    summary:
      "A 100% offline Flutter app that helps students and young adults notice micro-risks — skipping meals, sleeping late, forgetting a helmet — before they accumulate into real problems.",
    indexNote: "Offline mobile · Mobile Developer",
    impact:
      "Turns fuzzy 'risk' into concrete daily feedback — built fully offline under strict architectural constraints.",
    research:
      "People rarely recognise small repeated risky behaviours early. Each action looks minor, so the cumulative pattern goes unnoticed until it becomes a real problem — the design challenge was making the invisible visible.",
    design:
      "Designed in Figma around one job: log a risk in seconds. Habit apps live or die on friction, so the interface reduces logging to near-zero effort and reserves visual weight for the feedback.",
    implementation:
      "A strict layered architecture — UI, Logic, Data — using only Stateful Widgets (no external state libraries) and local storage, meeting the course's offline and architectural constraints.",
    results:
      "A working offline app that turns fuzzy 'risk' into concrete daily feedback — and a demonstration that tight constraints sharpen, rather than limit, architecture.",
    overview:
      "Everyday Risk Analyzer flips the usual safety-app framing: instead of extreme dangers, it focuses on micro-risks — habits that seem harmless but compound over time into health, safety or financial harm. Built as a Mobile Development final project under strict offline and layered-architecture requirements, it logs daily risk events, detects patterns, and gives gentle visual feedback.",
    problem:
      "People rarely recognise small repeated risky behaviours early. Each action looks minor, so the cumulative pattern goes unnoticed until it becomes a real problem.",
    solution:
      "A simple daily-logging app with a layered architecture. Users record risk events; basic decision logic detects frequent or increasing patterns; visual indicators and gentle reminders nudge safer choices — all fully offline with local storage.",
    features: [
      "Fast daily risk-event logging",
      "Pattern & trend analysis via decision logic",
      "Visual risk-feedback indicators",
      "Gentle, non-intrusive reminders",
      "100% offline — no backend, API or internet required",
      "Clean, consistent design system with reusable components",
    ],
    contribution: [
      "Designed the UI/UX in Figma and built it in Flutter",
      "Implemented the layered architecture (UI · Logic · Data)",
      "Built the risk-evaluation decision logic",
      "Handled local persistence with SQLite / Shared Preferences",
    ],
    challenges: [
      "Meeting strict offline & stateful-widgets-only constraints",
      "Turning fuzzy 'risk' into concrete, useful feedback",
      "Keeping daily logging fast enough to become a habit",
    ],
    lessons: [
      "Constraints (offline, no state libraries) sharpen architecture thinking",
      "Good UX for habit apps means reducing friction to near zero",
      "A clean layered structure keeps even a small app maintainable",
    ],
    architecture:
      "Layered Flutter architecture — UI layer (screens & reusable widgets), Logic layer (risk-evaluation rules), Data layer (SQLite / Shared Preferences). State via Stateful Widgets only.",
    links: [{ label: "GitHub", href: "https://github.com/sonika-tang/everyday_risk_analyzer", kind: "github" }],
    gallery: [
      { src: "/projects/everyday-risk-analyzer/cover.png", caption: "Daily risk dashboard" },
      { src: "/projects/everyday-risk-analyzer/add-risk.png", caption: "Add risk event" },
      { src: "/projects/everyday-risk-analyzer/history.png", caption: "History & analysis" },
    ],
  },
  {
    slug: "face-recognition-research",
    title: "Face Recognition Research",
    subtitle: "Applied research exploring face-recognition techniques",
    category: "Research",
    role: "Researcher",
    period: "2025",
    status: "research",
    featured: false,
    weight: 7,
    tech: [],
    summary:
      "Applied research investigating face-recognition methods and their practical trade-offs — accuracy, data handling and real-world constraints.",
    indexNote: "Applied research · Researcher",
    overview:
      "A research effort exploring the fundamentals and practical challenges of face recognition — from data preparation and model selection to evaluation. This complements my engineering work with a more experimental, data-driven perspective.",
    problem:
      "Face-recognition systems must balance accuracy, robustness and ethical/data constraints, which is hard to reason about without hands-on experimentation.",
    solution:
      "A structured exploration using Python's data-science stack to prepare data, train and evaluate models, and reason about trade-offs and limitations.",
    features: [
      "Data preparation and preprocessing pipeline",
      "Model experimentation and evaluation",
      "Analysis of accuracy vs. practical constraints",
    ],
    contribution: [
      "Conducted the research and experimentation",
      "Built the data and evaluation pipeline",
      "Analysed and documented results",
    ],
    challenges: [
      "Data quality and preprocessing",
      "Interpreting results responsibly",
    ],
    lessons: [
      "Rigorous evaluation matters more than raw accuracy claims",
      "Research discipline complements engineering practice",
    ],
    links: [],
    gallery: [
      { src: "/projects/face-recognition-research/cover.png", caption: "Research overview" },
      { src: "/projects/face-recognition-research/charts.png", caption: "Evaluation charts" },
    ],
  },
  {
    slug: "greenlink",
    title: "GreenLink",
    subtitle: "A sustainability-focused digital initiative",
    category: "Full-Stack",
    role: "Developer",
    period: "2025",
    status: "academic",
    featured: false,
    weight: 8,
    tech: [],
    summary:
      "GreenLink is a sustainability-oriented project connecting people around greener, more responsible everyday choices. (Add full details, tech stack and links.)",
    indexNote: "Sustainability · Developer · details to add",
    overview:
      "GreenLink is a project focused on sustainability and community impact. Full write-up, screenshots and links to be added — this page is scaffolded so the story is ready to complete.",
    problem: "Add the problem statement GreenLink set out to solve.",
    solution: "Add the solution and approach GreenLink took.",
    features: ["Add key features", "Add key features", "Add key features"],
    contribution: ["Add your specific contributions"],
    challenges: ["Add the main challenges"],
    lessons: ["Add what you learned"],
    links: [],
    gallery: [
      { src: "/projects/greenlink/cover.png", caption: "GreenLink" },
    ],
  },
  {
    slug: "prebros-bike-rental",
    title: "Prebros Bike Rental",
    subtitle: "Advanced Flutter app for bike rentals with maps and subscriptions",
    category: "Mobile",
    role: "Mobile Developer",
    period: "Apr 2026",
    status: "academic",
    featured: false,
    weight: 9,
    tech: ["Flutter", "Dart", "Provider", "Firebase", "MVVM"],
    summary:
      "A Flutter bike-rental app with an interactive station map, live availability, bookings and subscription management — built on a clean MVVM architecture.",
    indexNote: "Mobile · MVVM · Mobile Developer",
    implementation:
      "A strict MVVM structure where every screen pairs with a ViewModel, repositories are injected via Provider, and separate dev (mock) and prod (Firebase) entry points keep UI iteration fast.",
    results:
      "A clean, testable Flutter app demonstrating disciplined architecture and real-time Firebase data.",
    overview:
      "Built for the Advanced Mobile Development course, Prebros Bike Rental lets users find rental stations on an interactive map, book available bikes, and manage subscription passes. It's structured with a strict MVVM architecture and dependency injection, with separate dev (mock) and production (Firebase) entry points.",
    problem:
      "Renting bikes should be as simple as opening a map and tapping 'book' — but that requires real-time station data, clean state handling and reliable subscriptions.",
    solution:
      "An MVVM Flutter app where each screen pairs with a ViewModel, repositories are injected via Provider, and Firebase provides live data — with mock repositories enabling fast UI iteration.",
    features: [
      "Interactive map with real-time station & bike availability",
      "Seamless bike booking",
      "Subscription / pass purchase and management",
      "User profiles with rental history",
      "Light and dark theme support",
    ],
    contribution: [
      "Implemented the MVVM architecture and ViewModels",
      "Set up Provider-based dependency injection",
      "Built dev/prod entry points with mock and Firebase repositories",
    ],
    challenges: [
      "Keeping UI logic cleanly separated in ViewModels",
      "Managing real-time data with Firebase",
    ],
    lessons: [
      "MVVM keeps Flutter apps testable and organised",
      "Mock repositories massively speed up UI development",
    ],
    architecture:
      "MVVM Flutter app · Provider dependency injection · Firebase Realtime Database & Firestore · separate dev (mock) and prod (Firebase) entry points.",
    links: [{ label: "GitHub", href: "https://github.com/sonika-tang/Prebros_Bike_Rental", kind: "github" }],
    gallery: [{ src: "/projects/prebros-bike-rental/cover.png", caption: "Map & booking" }],
  },
];

export const featuredProjects = projects
  .filter((p) => p.featured)
  .sort((a, b) => a.weight - b.weight);

export const allProjects = [...projects].sort((a, b) => a.weight - b.weight);

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
