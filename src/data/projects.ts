export type ProjectStatus = "production" | "academic" | "internship" | "research" | "hobby";

export interface ProjectLink {
  label: string;
  href: string;
  kind: "github" | "demo" | "slides" | "video";
}

export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  category: "Web" | "Mobile" | "Full-Stack" | "Data & ML" | "Research" | "Enterprise";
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
   * Screenshots, stored in /public/projects. `pending: true` means the file is not there yet:
   * the case study leaves it out. Add the file, then remove the flag to show it.
   */
  gallery: { src: string; caption: string; pending?: boolean }[];
}

export const projects: Project[] = [
  {
    slug: "automobile-management-system",
    title: "Automobile Management System",
    subtitle: "A live back-office system for a Japanese auto service shop",
    category: "Enterprise",
    role: "Web Developer Intern (Remote)",
    period: "Apr 2026 - Jul 2026",
    status: "internship",
    featured: true,
    weight: 1,
    tech: ["TypeScript", "NestJS", "Prisma", "MySQL", "React Admin", "Material UI", "Docker", "Vitest"],
    summary:
      "Completed 18 features, enhancements and bug fixes on a live back-office system for a Japanese auto service shop, during a three-month remote internship at NEXT MAKE Inc. (Osaka, Japan).",
    indexNote: "Enterprise platform · Intern, NEXT MAKE Inc.",
    impact:
      "Built multi-day scheduling, schedule-overlap warnings and search and filter features across the API and UI, and introduced frontend unit testing.",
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
      "All 18 assigned tasks were completed: features, enhancements and bug fixes spanning the React Admin frontend and the NestJS backend, each reviewed before it was merged.",
    overview:
      "During a three-month remote internship at NEXT MAKE Inc., a software company in Osaka, I worked on an Automobile Management System: the back-office application a Japanese auto service shop uses to manage customers, vehicles, service jobs and staff. The system was already in production. My work was to improve its usability, add features the client asked for and fix bugs, in a TypeScript stack that was new to me.",
    problem:
      "Automobile operations depend on records that are easy to scatter across spreadsheets, paper and disconnected tools. Staff needed one reliable system to manage vehicles, records and daily operations accurately — and, critically, it had to fit the way the team already worked rather than forcing a new process on them.",
    solution:
      "A structured management platform built on a NestJS API with Prisma over a relational schema, and a React Admin interface using Material UI. Data integrity is enforced at the schema level, the interface follows patterns staff already recognise, and the codebase is written to be maintained by the team long after any one contributor leaves.",
    features: [
      "Vehicle and work records managed in one place",
      "Workflows by staff role that match existing processes",
      "Multi-day scheduling with live overlap warnings",
      "Search and list filters for staff, vehicle, colour and memo",
    ],
    contribution: [
      "Built multi-day project scheduling end to end: Prisma migration, API changes and timeline rendering",
      "Added schedule-overlap warnings that update while staff enter times",
      "Added a \"Car Received\" project status with its own step and colour",
      "Built list filters for staff, colour, memo and vehicle, and fixed vehicle and licence-plate search",
      "Unified date formatting in Japan Standard Time and fixed multi-day timeline dragging",
      "Set up Vitest and wrote the first frontend unit tests",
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
      { src: "/projects/automobile-management-system/dashboard.png", caption: "Dashboard", pending: true },
    ],
    timeline: [
      { date: "Apr 2026", title: "Team & tooling", detail: "Set up the environment and learned the team's workflow." },
      { date: "May 2026", title: "Feature delivery", detail: "Delivered UI enhancements, filters, vehicle information and multi-day scheduling." },
      { date: "Jul 2026", title: "Testing & wrap-up", detail: "Set up Vitest, finished follow-up tasks and presented the internship." },
    ],
  },
  {
    slug: "domra-tech",
    title: "Domra Tech — Web",
    subtitle: "A trilingual (Khmer · English · French) technical lexicon for Cambodia",
    category: "Full-Stack",
    role: "Backend Developer",
    period: "Aug 2025 - Apr 2026",
    status: "academic",
    featured: true,
    weight: 5,
    tech: ["Node.js", "Express.js", "MySQL", "Sequelize", "Swagger", "Docker"],
    summary:
      "A trilingual (Khmer–English–French) technical dictionary for the academic community. I developed and documented the correction-request API, integrated the team's branches and deployed the backend.",
    indexNote: "Trilingual lexicon · Backend Developer",
    impact:
      "A working trilingual lexicon with contributions and moderation, plus an API documented in Swagger so the frontend team could build against it.",
    decisions: [
      {
        choice: "Document endpoints in Swagger",
        why: "An API is only as good as its legibility to the people consuming it. Swagger made the contract testable and self-explanatory, which reduced integration back-and-forth.",
      },
      {
        choice: "Model moderation explicitly, not as an afterthought",
        why: "Community contributions without a review path become a liability fast. Corrections go through explicit request states before they change a term.",
      },
    ],
    research:
      "Khmer-speaking learners lack trustworthy technical vocabulary in their own language. The hard question wasn't the UI — it was the data model: how to represent a term across three languages, with categories, contributions and moderation, in a way the frontend team could build against with confidence.",
    design:
      "Contribution and moderation flows were modelled explicitly rather than improvised, so a suggested correction is always reviewed before it reaches the lexicon.",
    implementation:
      "A RESTful Express.js API over a MySQL schema accessed through Sequelize. My part centred on the correction-request endpoints, with pagination and Swagger documentation, then on merging the team's branches and deploying the backend.",
    results:
      "A working trilingual lexicon with authentication, favourites, contributions, moderation and an admin dashboard — and, just as importantly, an API other developers could consume without guesswork.",
    overview:
      "Domra Tech is a community-driven technical dictionary that makes computing and AI vocabulary accessible to Khmer speakers. It harmonises modern technology with Khmer linguistic heritage — empowering learners, educators and professionals with reliable, localised terminology. As a backend developer I focused on the correction-request API, integration and deployment.",
    problem:
      "Khmer-speaking learners and professionals lack accessible, trustworthy technical vocabulary in their own language, which creates a barrier to digital literacy and inclusion in Cambodia.",
    solution:
      "A full-stack lexicon portal with secure authentication, category browsing, favourites, and a contribution + moderation workflow. A REST API backed by MySQL and Sequelize serves term data, while an admin dashboard manages words and users.",
    features: [
      "Secure sign-in with JWT and bcrypt",
      "Search terms and browse by technical category",
      "Save favourite word cards to a personal list",
      "Contribute new terms and request missing words",
      "Give feedback directly on word cards",
      "Admin dashboard for words, users and activity",
    ],
    contribution: [
      "Developed the correction-request API for community contributions",
      "Added pagination and Swagger documentation to the endpoints",
      "Integrated frontend and backend branches from across the team",
      "Redesigned the forgot-password and reset-password pages",
      "Containerised and deployed the backend",
    ],
    challenges: [
      "Integrating parallel frontend and backend branches into one working build",
      "Designing a moderation flow for community contributions",
      "Keeping the API well-documented for a multi-person team",
    ],
    lessons: [
      "Designing an API other developers can consume with confidence",
      "Frequent integration is cheaper than one large merge",
      "Deployment surfaces problems that never appear locally",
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
      { src: "/projects/domra-tech/word-card.png", caption: "Word card with feedback", pending: true },
      { src: "/projects/domra-tech/admin.png", caption: "Admin dashboard", pending: true },
      { src: "/projects/domra-tech/swagger.png", caption: "Swagger API docs", pending: true },
    ],
    timeline: [
      { date: "Aug 2025", title: "Correction requests", detail: "Correction-request API, pagination and Swagger docs." },
      { date: "Sep 2025", title: "Integration", detail: "Merged frontend, admin and backend branches into one build." },
      { date: "Dec 2025", title: "Password flows", detail: "Redesigned the forgot-password and reset-password pages." },
      { date: "Mar - Apr 2026", title: "Deployment", detail: "Hosted the backend and prepared it for the mobile app." },
    ],
  },
  {
    slug: "domra-tech-app",
    title: "Domra Tech — Mobile App",
    subtitle: "A Flutter app bringing the Khmer tech lexicon to mobile, with an offline mode",
    category: "Mobile",
    role: "Mobile Developer",
    period: "Dec 2025 - Apr 2026",
    status: "academic",
    featured: true,
    weight: 6,
    tech: ["Flutter", "Dart", "Provider", "GoRouter", "SQLite", "Firebase", "REST API"],
    summary:
      "A Khmer technical dictionary app built by a team of four. I built its navigation, profile, favourites and word-contribution features, and its offline mode.",
    indexNote: "Mobile · Capstone II · Mobile Developer",
    impact:
      "Dictionary access without a connection, backed by a SQLite cache and connectivity detection.",
    research:
      "Connectivity in Cambodia is inconsistent, so a network-dependent app would fail many of the people it's meant to serve. That constraint is why the app needed an offline mode.",
    implementation:
      "Provider for reactive state and GoRouter for navigation. Words from the API are cached in SQLite and served from the cache when the device is offline. Teammates integrated speech-to-text search and Bakong KHQR payments.",
    results:
      "A working Capstone II app with search, community contributions, Khmer localisation and an offline mode.",
    overview:
      "Domra Tech Mobile brings the trilingual lexicon to phones: users can search technology terms, save favourites, and contribute new words or corrections. It has full Khmer localisation and, as a team project, integrates voice search and the Cambodian Bakong KHQR payment standard.",
    problem:
      "Khmer speakers lack accessible, localised tech resources on mobile, and connectivity is inconsistent — so a network-dependent app would fail many of the people it's meant to serve.",
    solution:
      "A Flutter app with Provider for state, GoRouter for navigation and a SQLite cache for reading words offline. Firebase handles sign-in and image storage, and the app consumes the Domra Tech REST API.",
    features: [
      "Offline word access through a SQLite cache",
      "Search that updates as you type",
      "Voice search with speech-to-text for accessibility",
      "Full Khmer interface with Khmer typography",
      "Word contributions with image uploads and validation",
      "Bakong KHQR payments for premium features",
    ],
    contribution: [
      "Implemented route navigation with GoRouter",
      "Built the profile, favourites and word-contribution screens",
      "Implemented offline mode with SQLite caching and connectivity detection",
      "Built word-request and correction-request forms with image upload",
      "Integrated teammates' feature branches",
    ],
    challenges: [
      "Deciding what to cache, and when cached words are too old to show",
      "Merging screens and routes from four people working in parallel",
      "Handling Khmer typography and localisation correctly",
    ],
    lessons: [
      "Supporting offline use changes how you think about state",
      "One shared routing structure keeps a growing app navigable",
      "Accessibility features (voice, language) widen real-world reach",
    ],
    architecture:
      "Flutter presentation layer (Provider + GoRouter) · SQLite word cache · Firebase auth and storage · Domra Tech REST API.",
    links: [{ label: "GitHub", href: "https://github.com/sonika-tang/Domra-Tech-App", kind: "github" }],
    gallery: [
      { src: "/projects/domra-tech-app/cover.png", caption: "Search screen" },
      { src: "/projects/domra-tech-app/contribution.png", caption: "Contribution flow", pending: true },
      { src: "/projects/domra-tech-app/khqr.png", caption: "Bakong KHQR payment", pending: true },
    ],
  },
  
  {
    slug: "khmer-news-search-engine",
    title: "Khmer News Search Engine",
    subtitle: "Searching Khmer news, a language written without spaces between words",
    category: "Data & ML",
    role: "NLP, Search App & Evaluation Developer",
    period: "Nov 2026 - Dec 2026",
    status: "academic",
    featured: true,
    weight: 2,
    tech: ["Python", "khmer-nltk", "BeautifulSoup", "Pandas", "Streamlit", "Pytest", "GitHub Actions"],
    summary:
      "A search engine over a crawled corpus of 3,726 Khmer news articles, built by a team of four. I designed the project architecture, shared web crawler and CI, and built the Khmer tokenization pipeline, the Streamlit search app and the evaluation runner.",
    indexNote: "NLP & information retrieval · Team of four",
    impact:
      "A working Khmer search app. BM25 ranked best of three methods, with 0.895 nDCG@10 and 0.981 MRR@10 over 40 test queries.",
    research:
      "Khmer is written without spaces between words, so simple keyword matching works poorly, and many Cambodian news sites have limited search. The project segments the text into words first, then asks how retrieval methods compare on the same Khmer queries.",
    decisions: [
      {
        choice: "One shared crawler, four site adapters",
        why: "Each member collects a different news site. Putting fetching, politeness rules and output in one core meant each person only wrote the settings for their own site.",
      },
      {
        choice: "Validate every article against one schema",
        why: "Four crawlers writing slightly different data would break everything downstream. A shared 11-field schema catches problems at collection time.",
      },
      {
        choice: "Keep tokens with and without stop words",
        why: "Both versions are stored so the effect of stop-word removal can be measured instead of assumed.",
      },
    ],
    implementation:
      "A Python pipeline from crawling to ranked results: BeautifulSoup crawlers that respect robots.txt, JSON Lines output checked against a schema, khmer-nltk word segmentation with Khmer and English stop-word lists, and an inverted index behind Boolean, TF-IDF and BM25 search. A runner scores every method on the same queries and regenerates the results table. Tests and formatting checks run in GitHub Actions on pull requests.",
    results:
      "On 40 test queries and 698 judged query-article pairs, BM25 scored 0.895 nDCG@10, ahead of TF-IDF (0.872) and Boolean search (0.544). BM25 also led on Precision@10 (0.785) and MRR@10 (0.981).",
    overview:
      "Khmer-speaking readers, students and researchers often need to find news about a topic, but Khmer text is hard to search. This Information Retrieval course project builds a search engine over a Khmer news corpus and compares how well three retrieval methods answer the same queries.",
    problem:
      "Without spaces to mark word boundaries, a search engine cannot tell where one Khmer word ends and the next begins. Before anything can be ranked, the text has to be collected, cleaned and segmented consistently.",
    solution:
      "A shared crawler collects articles from four public news sites into one schema. The text is normalised, segmented into words with khmer-nltk and filtered with stop-word lists, then indexed. A Streamlit app lets readers search the corpus with Boolean, TF-IDF or BM25 and open the original article.",
    features: [
      "Shared crawler core with an adapter for each news site",
      "Respects robots.txt and limits request rate",
      "Khmer word segmentation and stop-word removal",
      "Boolean, TF-IDF and BM25 search in a Streamlit app",
      "Dataset checked against one article schema",
      "Evaluation with nDCG@10, Precision@10 and MRR@10",
    ],
    contribution: [
      "Designed the project architecture, article schema and shared crawler core",
      "Set up continuous integration for tests and formatting",
      "Collected 950 articles from Kampuchea Thmey",
      "Built the tokenization and stop-word pipeline, with tests",
      "Built the Streamlit search application",
      "Wrote the evaluation metrics and the runner that scores every method",
      "Built the blind judging sheets and judged my share of the query-article pairs",
    ],
    challenges: [
      "Segmenting a language that has no spaces between words",
      "Keeping data consistent across four different news sites",
      "Curating a Khmer stop-word list with few existing resources",
      "Judging relevance fairly, without knowing which method returned a result",
    ],
    lessons: [
      "Data quality decides what every later stage can achieve",
      "Agreeing on a schema early lets a team collect data in parallel",
      "A search engine needs judged queries before anyone can say it works",
    ],
    architecture:
      "Crawler (shared core + site adapters) · schema validation · normalisation · khmer-nltk tokenization · inverted index · Boolean, TF-IDF and BM25 retrieval · Streamlit app · evaluation runner.",
    links: [
      { label: "GitHub", href: "https://github.com/veysean/khmer-news-search-engine", kind: "github" },
    ],
    gallery: [
      { src: "/projects/khmer-news-search-engine/search-app.png", caption: "Search application with BM25 results" },
      { src: "/projects/khmer-news-search-engine/cover.png", caption: "Effect of stop-word removal" },
      { src: "/projects/khmer-news-search-engine/article-length.png", caption: "Article length by source" },
      { src: "/projects/khmer-news-search-engine/term-frequency.png", caption: "Term frequency by rank" },
    ],
  },
  {
    slug: "khmer-news-classification",
    title: "Khmer News Classification",
    subtitle: "Sorting Khmer news articles into six categories",
    category: "Data & ML",
    role: "Machine Learning Developer",
    period: "Dec 2026",
    status: "academic",
    featured: true,
    weight: 3,
    tech: ["Python", "scikit-learn", "khmer-nltk", "Pandas", "XLM-RoBERTa", "Streamlit", "Jupyter Notebook"],
    summary:
      "A Khmer text classifier built by a team of three for a machine learning course. I built the raw dataset of 3,504 articles, trained the TF-IDF + Logistic Regression model and ran the final model comparison.",
    indexNote: "Machine learning · Khmer NLP",
    impact:
      "The team's best model reached 91.9% test accuracy, ahead of a fine-tuned transformer. My Logistic Regression model reached 90.4% at only 2.2 MB.",
    research:
      "Khmer has few labelled datasets and no spaces between words. The project asks whether simple classical models can compete with a large multilingual transformer on this task, and what each one costs to train and run.",
    decisions: [
      {
        choice: "Start with a simple baseline",
        why: "A majority-class baseline and Logistic Regression show how hard the task really is before spending time on larger models.",
      },
      {
        choice: "Compare cost as well as accuracy",
        why: "Training time, inference time and model size decide whether a model is practical, so they are reported next to the scores.",
      },
      {
        choice: "Test on a news site the model never saw",
        why: "Articles from the same site share a writing style. Holding out one whole source shows how well the model really generalises.",
      },
    ],
    implementation:
      "Jupyter notebooks cover data preparation, exploration, training and evaluation. Articles are cleaned, segmented with khmer-nltk and split 70/10/20, with related articles kept in the same split to limit leakage. TF-IDF features feed the scikit-learn models, and XLM-RoBERTa is fine-tuned for comparison.",
    results:
      "On 663 test articles, a character-level TF-IDF + Linear SVM scored 91.9% accuracy, Logistic Regression 90.4% and XLM-RoBERTa 87.8%. On a news site left out of training, the best model dropped to 81.1%, so generalising to new sources is still the main limit.",
    overview:
      "This project classifies Khmer news into politics, economy, entertainment, sport, technology and life. It covers the full workflow: building a labelled dataset from four news sites, cleaning it, training several models, comparing them and testing on an unseen source.",
    problem:
      "Khmer is a low-resource language written without spaces between words, so standard text-processing tools do not apply directly, and there is little evidence about which models work well for it.",
    solution:
      "A labelled dataset of Khmer news, three trained classifiers compared on the same test set, and a Streamlit demo that predicts the category of a pasted article.",
    features: [
      "Labelled dataset from four Cambodian news sites",
      "Khmer cleaning and word segmentation",
      "Logistic Regression, Linear SVM and XLM-RoBERTa",
      "Comparison of accuracy, speed and model size",
      "Test on a news source held out of training",
      "Streamlit prediction demo",
    ],
    contribution: [
      "Set up the project and built the raw dataset of 3,504 labelled articles",
      "Carried out the exploratory data analysis",
      "Trained the majority baseline and the TF-IDF + Logistic Regression model",
      "Ran the final test-set comparison and produced the confusion matrices",
      "Ran the held-out source experiment on DAP News",
      "Added class scores and descriptions to the Streamlit demo",
    ],
    challenges: [
      "Website sections that did not match the category they were mapped to",
      "Near-duplicate articles that could leak between training and test data",
      "Models learning a website's writing style instead of the topic",
    ],
    lessons: [
      "A small classical model can beat a transformer when data is limited",
      "A good random-split score does not prove a model generalises",
      "Exploring the data first reveals problems that metrics hide",
    ],
    architecture:
      "Frozen crawl snapshot · label mapping · cleaning and khmer-nltk segmentation · grouped train, validation and test splits · model notebooks · Streamlit demo.",
    links: [
      { label: "GitHub", href: "https://github.com/sonika-tang/khmer-news-category-classification", kind: "github" },
    ],
    gallery: [
      { src: "/projects/khmer-news-classification/demo.png", caption: "Streamlit demo: predicting a Khmer sports article" },
      { src: "/projects/khmer-news-classification/demo-scores.png", caption: "Demo result with a score for each category" },
      { src: "/projects/khmer-news-classification/cover.png", caption: "Best model (Linear SVM): confusion matrix" },
      { src: "/projects/khmer-news-classification/logistic-regression.png", caption: "Logistic Regression: confusion matrix" },
      { src: "/projects/khmer-news-classification/held-out-source.png", caption: "Best model on an unseen news site" },
    ],
  },
  {
    slug: "bus-booking-microservices",
    title: "Bus Booking Microservices",
    subtitle: "Online bus tickets for Cambodia, paid with Bakong KHQR",
    category: "Full-Stack",
    role: "Project Setup & DevOps",
    period: "Nov 2026 - Dec 2026",
    status: "academic",
    featured: true,
    weight: 4,
    tech: ["Node.js", "Express.js", "MySQL", "Docker", "Nginx", "GitHub Actions", "Prometheus", "Grafana"],
    summary:
      "A bus ticketing platform with four microservices, built by a team of five for a DevOps course. I set up the project foundation, automated Docker image publishing and added safety checks to deployment.",
    indexNote: "Microservices · Project setup & DevOps",
    impact:
      "A shared service template, CI checks and a monitoring setup that the whole team built on, running on a cloud VM.",
    decisions: [
      {
        choice: "One template for all four services",
        why: "Every service starts with the same structure, health checks, logging and authentication, so teammates could move between them easily.",
      },
      {
        choice: "Write the API contract first",
        why: "Services depend on each other. Agreeing on the endpoints early let each person build their own service in parallel.",
      },
      {
        choice: "Check the environment before deploying",
        why: "A missing setting or an old database can break a release. The deploy script checks the .env file and applies database changes.",
      },
    ],
    implementation:
      "Each service is an Express app with its own MySQL database, running behind an Nginx gateway in Docker Compose. GitHub Actions runs linting, formatting and tests, then publishes images to the GitHub Container Registry when code reaches the main branch. Prometheus, Loki and Grafana collect metrics and logs.",
    results:
      "The team deployed the platform to a cloud VM, with real Bakong KHQR payments confirmed by the server and dashboards showing the health of every service.",
    overview:
      "Passengers can search for trips, choose seats, book and pay by scanning a KHQR code. Operators manage buses, routes and schedules. The course focus was on how the system is built, shipped and monitored, as well as the application itself.",
    problem:
      "At a ticket counter it is hard to see which seats are free, and the same seat can be sold twice. Splitting the system into services also adds work: each one has to be built, tested, deployed and monitored consistently.",
    solution:
      "Four services for users, schedules, bookings and payments, reached through one gateway. The database prevents double booking, and a booking is confirmed only after the payment is verified.",
    features: [
      "Trip search and seat selection",
      "Seat holds and double-booking protection",
      "Bakong KHQR payment",
      "Admin pages for buses, routes and trips",
      "Automated tests and image publishing",
      "Metrics, logs and dashboards",
    ],
    contribution: [
      "Set up the repository, the shared template for four services and the API contract",
      "Wrote the initial Docker Compose, Nginx gateway, CI and monitoring configuration",
      "Automated publishing of service images to the GitHub Container Registry",
      "Added database changes and environment checks to the deploy script",
      "Fixed trip-time validation and a session timer bug, and documented test results",
    ],
    challenges: [
      "Keeping four services consistent while five people worked on them",
      "Updating a live database safely during deployment",
      "Tracing one request across several services",
    ],
    lessons: [
      "A solid foundation saves the whole team time later",
      "Deployment scripts should fail early, with a clear reason",
      "Logs and metrics are part of the product, not an extra",
    ],
    architecture:
      "Nginx gateway · identity, schedule, booking and payment services in Express · React frontend · Docker Compose on a cloud VM · Prometheus, Loki and Grafana for monitoring.",
    database:
      "One MySQL database per service. Each database can be reached only by the service that owns it.",
    links: [
      { label: "GitHub", href: "https://github.com/sonika-tang/Bus-Booking-Management-System-Microservices", kind: "github" },
    ],
    gallery: [
      { src: "/projects/bus-booking-microservices/cover.png", caption: "Microservice architecture" },
      { src: "/projects/bus-booking-microservices/passenger-home.png", caption: "Passenger home page" },
      { src: "/projects/bus-booking-microservices/monitoring.png", caption: "Grafana service overview" },
    ],
  },
  {
    slug: "quantum-route-optimization",
    title: "Quantum Route Optimization",
    subtitle: "Comparing classical and quantum search for the shortest route in Phnom Penh",
    category: "Research",
    role: "Quantum Algorithm Developer (Grover)",
    period: "Nov 2026 - Dec 2026",
    status: "academic",
    featured: true,
    weight: 8,
    tech: ["Python", "Qiskit", "FastAPI", "React", "Docker", "Pytest"],
    summary:
      "A quantum computing course project by a team of four that finds the shortest round trip between five places in Phnom Penh. I built the Grover oracle and solver, and the experiments comparing it with brute force.",
    indexNote: "Quantum computing · Grover search",
    impact:
      "On a simulator, Grover search found the shortest of 24 routes with 98% probability using 3 oracle calls.",
    research:
      "Real roads include one-way streets, so the distance from A to B can differ from B to A. This is the Asymmetric Traveling Salesperson Problem, where the number of routes grows very quickly with each new place. The team compared brute force, QAOA and Grover search on the same road data.",
    decisions: [
      {
        choice: "Search only the valid routes",
        why: "Starting from the 24 valid routes instead of all 256 bit patterns cut the oracle calls from 12 to 3 and used about a third of the gates.",
      },
      {
        choice: "Compute distances inside the circuit",
        why: "The oracle receives only the distance matrix and a limit, and adds up each route itself, instead of being given the answer.",
      },
      {
        choice: "Check against brute force",
        why: "Tests confirm that the oracle marks exactly the same routes that brute force finds.",
      },
    ],
    implementation:
      "The Grover circuit uses 25 qubits and runs on the Qiskit Aer simulator. The oracle adds the road distances of a route and marks it when the total is within the limit. A FastAPI backend and React frontend let users pick places on a map and compare the algorithms.",
    results:
      "Grover found the 44.085 km optimum with 98% probability, needing about 7 cost evaluations on average against 12.5 for a brute-force search that stops at the answer. On a simulator it is still far slower in real time, and the distance limit came from brute force, so this demonstrates the method rather than a practical speed-up.",
    overview:
      "The project solves small instances of a route-planning problem with three approaches: brute force, QAOA and Grover search. All quantum circuits run on a simulator, using real road distances between five places in Phnom Penh.",
    problem:
      "Checking every route works for a few places, but the number of routes grows too fast for larger trips. Quantum search promises fewer checks, and the project measures what that means in practice.",
    solution:
      "Each algorithm runs on the same distance matrix and is compared with the exact brute-force answer. A web app makes the results easy to explore.",
    features: [
      "Brute force, QAOA and Grover search",
      "Real road distances from OpenStreetMap data",
      "Grover oracle that computes route costs in the circuit",
      "Experiments on search space, qubits and simulators",
      "Web app with a map and side-by-side comparison",
    ],
    contribution: [
      "Set up the project structure the team worked in",
      "Built the oracle, which adds up real road distances inside the circuit",
      "Built the start state that holds only the 24 real routes",
      "Built the solver, which sets the number of rounds and picks the fastest simulator",
      "Designed and ran five experiments: start state, qubits, limit, shots and simulators",
      "Compared Grover with brute force and produced the charts",
      "Wrote tests that check the oracle against brute force",
      "Prepared the Docker setup for hosting the web app",
    ],
    challenges: [
      "Adding real distances inside a quantum circuit with a limited number of qubits",
      "Simulating 25 qubits on a laptop",
      "Reporting the result honestly, including where Grover does not win",
    ],
    lessons: [
      "Fewer steps in theory does not mean less time in practice",
      "Shrinking the search space matters as much as the algorithm",
      "An exact reference answer makes quantum results testable",
    ],
    architecture:
      "Python package with brute-force, QAOA and Grover modules · Qiskit Aer simulator · FastAPI backend · React and Leaflet frontend.",
    links: [
      { label: "GitHub", href: "https://github.com/sonika-tang/ATSP-classical-quantum-route-optimization", kind: "github" },
    ],
    gallery: [
      { src: "/projects/quantum-route-optimization/route-planner.png", caption: "Route planner: Grover's route through five places in Phnom Penh" },
      { src: "/projects/quantum-route-optimization/evaluation.png", caption: "All three algorithms compared on the same trip" },
      { src: "/projects/quantum-route-optimization/cover.png", caption: "Grover search compared with brute force" },
      { src: "/projects/quantum-route-optimization/search-space.png", caption: "Effect of searching only valid routes" },
      { src: "/projects/quantum-route-optimization/qubits.png", caption: "Qubits needed for each distance precision" },
      { src: "/projects/quantum-route-optimization/simulators.png", caption: "Time taken by each simulator" },
      { src: "/projects/quantum-route-optimization/circuit.png", caption: "Grover circuit with three oracle calls" },
    ],
  },
  {
    slug: "alternative-credit-scoring",
    title: "Alternative Credit Scoring",
    subtitle: "Predicting loan default risk for borrowers in Cambodia",
    category: "Data & ML",
    role: "Machine Learning Developer",
    period: "Mar 2026 - Apr 2026",
    status: "academic",
    featured: true,
    weight: 7,
    tech: ["Python", "scikit-learn", "Pandas", "Gradio", "Jupyter Notebook"],
    summary:
      "A loan-default prediction project built by a team of six for a data science course. I trained and evaluated Decision Tree and Random Forest models on 31,650 loan records.",
    indexNote: "Machine learning · Classification",
    impact:
      "Random Forest performed best, with 92.2% accuracy and a 0.80 F1-score, and powers an interactive Gradio demo.",
    research:
      "Many people in Cambodia work in the informal sector and have little formal credit history. The team adapted a public credit-risk dataset with features meant to reflect that context, such as land-title type and interest burden.",
    implementation:
      "Cleaned and engineered features feed scikit-learn classifiers trained on an 80/20 split. Models are compared on accuracy, precision, recall and F1, inspected through confusion matrices and feature importance, then saved for the Gradio demo.",
    results:
      "Random Forest reached 92.2% accuracy, 93.5% precision, 70.3% recall and 0.80 F1, ahead of Decision Tree (0.73 F1) and Logistic Regression (0.47 F1). Recall is the main limit: about 30% of actual defaults in the test set were missed.",
    overview:
      "This project explores whether machine learning can estimate loan default risk using information beyond a traditional credit history. It covers the full workflow: exploration, cleaning, feature engineering, model training, evaluation and an interactive demo.",
    problem:
      "Borrowers without a formal credit history are hard to assess, so they are often refused or offered poor terms. Lenders need a way to estimate risk from other information.",
    solution:
      "Three classifiers trained on a public credit-risk dataset with localised features, compared on the same test set. The strongest model is exposed through a simple Gradio form.",
    features: [
      "Exploratory analysis and data cleaning",
      "Localised and engineered features",
      "Logistic Regression, Decision Tree and Random Forest",
      "Comparison on accuracy, precision, recall and F1",
      "Interactive Gradio prediction demo",
    ],
    contribution: [
      "Trained and evaluated the Decision Tree and Random Forest models",
      "Analysed feature importance and confusion matrices",
      "Revised the cleaning and feature notebooks to retain loan-grade information",
      "Refined the Gradio prediction demo",
    ],
    challenges: [
      "Judging models on an imbalanced target, where accuracy alone is misleading",
      "Adapting a public dataset to a Cambodian context",
      "Keeping notebooks from six people consistent",
    ],
    lessons: [
      "High accuracy can hide weak recall on the cases that matter most",
      "Feature choices shape results as much as the choice of model",
      "A small demo makes a model far easier to discuss",
    ],
    architecture:
      "Jupyter notebooks for exploration, features and modelling · scikit-learn models saved with joblib · Gradio interface for prediction.",
    links: [
      { label: "GitHub", href: "https://github.com/Gechtyoeng/DATA-SCIENCE-CREDIT-SCORING", kind: "github" },
    ],
    gallery: [
      { src: "/projects/alternative-credit-scoring/demo.png", caption: "Gradio demo: a borrower with a high risk of default" },
      { src: "/projects/alternative-credit-scoring/demo-safe-loan.png", caption: "Gradio demo: a smaller loan predicted as safe" },
      { src: "/projects/alternative-credit-scoring/cover.png", caption: "Model performance comparison" },
      { src: "/projects/alternative-credit-scoring/confusion-matrices.png", caption: "Decision Tree and Random Forest confusion matrices" },
    ],
  },
  {
    slug: "bromoul",
    title: "Bromoul",
    subtitle: "A Khmer-first marketplace prototype connecting farmers and buyers",
    category: "Web",
    role: "Frontend Developer (solo)",
    period: "Jan 2026 - Jun 2026",
    status: "hobby",
    featured: true,
    weight: 9,
    tech: ["React", "Chart.js", "Node.js", "Express.js", "Telegram Bot API"],
    summary:
      "A Khmer-first marketplace prototype that I built and deployed on my own, connecting farmers and buyers directly, with analytics, messaging and a Telegram bot.",
    indexNote: "Marketplace prototype · Solo project",
    impact:
      "A deployed prototype designed in Khmer from the first screen, with separate flows for farmers and buyers.",
    design:
      "The app starts by asking who you are. Farmers and buyers have different goals, so each role gets its own flow, written in Khmer rather than translated from an English interface.",
    implementation:
      "A React single-page app with Chart.js for supply and demand analytics. Prototype data is kept in the browser's local storage, and a small Express service runs the Telegram bot.",
    results:
      "A working prototype, redesigned in June 2026 after feedback, and deployed on Vercel.",
    overview:
      "Bromoul lets farmers list crops and buyers search, message and place orders, all in Khmer. It is a front-end prototype for testing the idea and the flows before investing in a full backend.",
    problem:
      "Farmers and buyers often depend on middlemen to find each other, and most marketplace tools are not designed for Khmer-speaking users.",
    solution:
      "A Khmer-first web app where farmers list supply, buyers post demand, and both can message and follow an order through its delivery steps.",
    features: [
      "Separate farmer and buyer flows",
      "Marketplace listings with search and filters",
      "Cart, mock checkout and delivery tracking",
      "Messaging with role-based quick replies",
      "Supply and demand analytics",
      "Telegram bot",
    ],
    contribution: [
      "Designed and built the whole React interface",
      "Built the analytics, messaging and order flows",
      "Built the Express service and Telegram bot",
      "Deployed the app and iterated on feedback",
    ],
    challenges: [
      "Designing for two roles without duplicating every screen",
      "Making Khmer text comfortable to read in dense layouts",
    ],
    lessons: [
      "Designing in the user's language changes the layout, not only the words",
      "A prototype earns feedback sooner than a finished backend",
    ],
    architecture:
      "React (Vite) client with local-storage data · Chart.js analytics · Express service for the Telegram bot.",
    links: [
      { label: "Live Demo", href: "https://bromoul.vercel.app", kind: "demo" },
    ],
    gallery: [{ src: "/projects/bromoul/cover.png", caption: "Choosing a role: farmer or buyer" }],
  },
  {
    slug: "blood-donation-system",
    title: "Blood Donation Management System",
    subtitle: "Full-stack platform for blood donations, requests and inventory",
    category: "Full-Stack",
    role: "Frontend Developer",
    period: "2025",
    status: "academic",
    featured: false,
    weight: 12,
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
      "Secure access by role: admin, staff and donor",
      "Appointment scheduling with a calendar",
      "Real-time blood-type availability checks",
      "Donor dashboard with history and eligibility status",
      "Blood stock inventory and blood-bag tracking",
      "Digital eligibility screening questionnaires",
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
      { src: "/projects/blood-donation-system/cover.png", caption: "Home", pending: true },
      { src: "/projects/blood-donation-system/scheduling.png", caption: "Donation scheduling", pending: true },
      { src: "/projects/blood-donation-system/inventory.png", caption: "Inventory dashboard", pending: true },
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
    weight: 10,
    tech: ["Flutter", "Dart", "Shared Preferences", "Figma"],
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
      "Fast daily logging of risky moments",
      "Pattern and trend analysis from simple rules",
      "Visual indicators that show the level of risk",
      "Gentle reminders that do not interrupt",
      "Works fully offline, with no account or internet needed",
    ],
    contribution: [
      "Designed the UI/UX in Figma and built it in Flutter",
      "Implemented the layered architecture (UI · Logic · Data)",
      "Built the risk-evaluation decision logic",
      "Handled local persistence with Shared Preferences",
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
      "Layered Flutter architecture — UI layer (screens & reusable widgets), Logic layer (risk-evaluation rules), Data layer (Shared Preferences). State via Stateful Widgets only.",
    links: [{ label: "GitHub", href: "https://github.com/sonika-tang/everyday_risk_analyzer", kind: "github" }],
    gallery: [
      { src: "/projects/everyday-risk-analyzer/screen-flow.png", caption: "Screen flow" },
      { src: "/projects/everyday-risk-analyzer/add-risk.png", caption: "Add risk event", pending: true },
      { src: "/projects/everyday-risk-analyzer/history.png", caption: "History & analysis", pending: true },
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
    weight: 11,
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
    gallery: [{ src: "/projects/prebros-bike-rental/cover.png", caption: "Map & booking", pending: true }],
  },
];

export const featuredProjects = projects
  .filter((p) => p.featured)
  .sort((a, b) => a.weight - b.weight);

export const allProjects = [...projects].sort((a, b) => a.weight - b.weight);

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
