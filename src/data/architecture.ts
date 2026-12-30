import {
  Bot, Boxes, Braces, ChartColumn, CreditCard, Cpu, Database, FileCheck, Flame, FlaskConical, Globe,
  HardDrive, KeyRound, Languages, Layers, LayoutDashboard, ListFilter, MonitorSmartphone, Network,
  Route, Save, Scale, Search, Server, Split, Tags, Ticket, Users, Waypoints,
  type LucideIcon,
} from "lucide-react";

export interface ArchitectureNode {
  name: string;
  detail?: string;
  icon: LucideIcon;
}

export type Architecture = {
  /** Parts that sit beside the main path, e.g. monitoring */
  beside?: { label: string; nodes: ArchitectureNode[] };
} & (
  | /** Stacked layers: each one talks to the layer below it */
  { kind: "layers"; layers: { label: string; nodes: ArchitectureNode[] }[] }
  | /** A pipeline: steps that run in order */
  { kind: "steps"; steps: ArchitectureNode[] }
);

/** Diagrams for the case study pages, by project slug. */
export const architectures: Record<string, Architecture> = {
  "automobile-management-system": {
    kind: "layers",
    layers: [
      { label: "Client", nodes: [{ name: "React Admin", detail: "Staff interface with Material UI", icon: LayoutDashboard }] },
      { label: "API", nodes: [{ name: "NestJS", detail: "TypeScript API for the business rules", icon: Server }] },
      { label: "Data access", nodes: [{ name: "Prisma", detail: "Typed queries and migrations", icon: Braces }] },
      { label: "Database", nodes: [{ name: "MySQL", detail: "Relational schema for vehicles and records", icon: Database }] },
    ],
  },
  "domra-tech": {
    kind: "layers",
    layers: [
      { label: "Client", nodes: [{ name: "React", detail: "Vite and Tailwind", icon: Globe }] },
      {
        label: "API",
        nodes: [
          { name: "Express.js", detail: "REST API, documented with Swagger", icon: Server },
          { name: "JWT", detail: "User authentication", icon: KeyRound },
        ],
      },
      { label: "Data access", nodes: [{ name: "Sequelize", detail: "Models for terms, users and contributions", icon: Braces }] },
      { label: "Database", nodes: [{ name: "MySQL", detail: "Relational schema", icon: Database }] },
    ],
  },
  "domra-tech-app": {
    kind: "layers",
    layers: [
      { label: "App", nodes: [{ name: "Flutter", detail: "Screens, with Provider for state and GoRouter for navigation", icon: MonitorSmartphone }] },
      {
        label: "Data",
        nodes: [
          { name: "SQLite", detail: "Word cache for offline use", icon: HardDrive },
          { name: "Domra Tech API", detail: "Shared REST API", icon: Server },
          { name: "Firebase", detail: "Sign-in and image storage", icon: Flame },
        ],
      },
    ],
  },
  "khmer-news-search-engine": {
    kind: "steps",
    steps: [
      { name: "Crawl", detail: "Shared core with one adapter per site", icon: Globe },
      { name: "Validate", detail: "Every article checked against a schema", icon: FileCheck },
      { name: "Normalise", detail: "Clean and unify the Khmer text", icon: ListFilter },
      { name: "Tokenize", detail: "Split words with khmer-nltk", icon: Languages },
      { name: "Index", detail: "Inverted index of terms", icon: Layers },
      { name: "Retrieve", detail: "Boolean, TF-IDF and BM25", icon: Search },
    ],
    beside: {
      label: "Built on top",
      nodes: [
        { name: "Streamlit app", detail: "Search interface", icon: LayoutDashboard },
        { name: "Evaluation runner", detail: "Measures search quality", icon: ChartColumn },
      ],
    },
  },
  "khmer-news-classification": {
    kind: "steps",
    steps: [
      { name: "Snapshot", detail: "Frozen copy of the crawled news", icon: Database },
      { name: "Label", detail: "Map site categories to shared labels", icon: Tags },
      { name: "Clean and segment", detail: "Khmer words split with khmer-nltk", icon: Languages },
      { name: "Split", detail: "Grouped train, validation and test sets", icon: Split },
      { name: "Train", detail: "One notebook for each model", icon: FlaskConical },
      { name: "Demo", detail: "Streamlit prediction app", icon: LayoutDashboard },
    ],
  },
  "bus-booking-microservices": {
    kind: "layers",
    layers: [
      { label: "Client", nodes: [{ name: "React", detail: "Booking and admin pages", icon: Globe }] },
      { label: "Gateway", nodes: [{ name: "Nginx", detail: "Routes each request to the right service", icon: Network }] },
      {
        label: "Services",
        nodes: [
          { name: "Identity", icon: Users },
          { name: "Schedule", icon: Route },
          { name: "Booking", icon: Ticket },
          { name: "Payment", icon: CreditCard },
        ],
      },
      { label: "Data", nodes: [{ name: "MySQL", detail: "A separate database for each service", icon: Database }] },
    ],
    beside: {
      label: "Running it",
      nodes: [
        { name: "Docker Compose", detail: "Deployed on a cloud VM", icon: Boxes },
        { name: "Prometheus, Loki, Grafana", detail: "Metrics, logs and dashboards", icon: ChartColumn },
      ],
    },
  },
  "quantum-route-optimization": {
    kind: "layers",
    layers: [
      { label: "Client", nodes: [{ name: "React", detail: "Route planner with a Leaflet map", icon: Globe }] },
      { label: "API", nodes: [{ name: "FastAPI", detail: "Runs the chosen algorithm", icon: Server }] },
      {
        label: "Algorithms",
        nodes: [
          { name: "Brute force", detail: "Classical", icon: Cpu },
          { name: "QAOA", detail: "Quantum, on Qiskit Aer", icon: Waypoints },
          { name: "Grover", detail: "Quantum, on Qiskit Aer", icon: Search },
        ],
      },
    ],
  },
  "alternative-credit-scoring": {
    kind: "steps",
    steps: [
      { name: "Explore", detail: "Study and clean the data", icon: Search },
      { name: "Build features", detail: "Localised and engineered features", icon: ListFilter },
      { name: "Train", detail: "scikit-learn models", icon: FlaskConical },
      { name: "Save", detail: "Models stored with joblib", icon: Save },
      { name: "Predict", detail: "Gradio interface", icon: LayoutDashboard },
    ],
  },
  bromoul: {
    kind: "layers",
    layers: [
      { label: "Client", nodes: [{ name: "React", detail: "Farmer and buyer pages, built with Vite", icon: Globe }] },
      {
        label: "In the browser",
        nodes: [
          { name: "Local storage", detail: "Keeps the app data", icon: HardDrive },
          { name: "Chart.js", detail: "Supply and demand charts", icon: ChartColumn },
        ],
      },
    ],
    beside: {
      label: "Alongside",
      nodes: [{ name: "Telegram bot", detail: "Runs on an Express service", icon: Bot }],
    },
  },
  "blood-donation-system": {
    kind: "layers",
    layers: [
      { label: "Client", nodes: [{ name: "React", detail: "Auth context, layouts and a service layer", icon: Globe }] },
      {
        label: "API",
        nodes: [
          { name: "Express", detail: "Node.js REST API", icon: Server },
          { name: "JWT", detail: "Sign-in and roles", icon: KeyRound },
        ],
      },
      { label: "Data access", nodes: [{ name: "Sequelize", detail: "Database models", icon: Braces }] },
      { label: "Database", nodes: [{ name: "PostgreSQL", detail: "Relational data", icon: Database }] },
    ],
  },
  "everyday-risk-analyzer": {
    kind: "layers",
    layers: [
      { label: "UI", nodes: [{ name: "Flutter screens", detail: "Reusable widgets, with state in Stateful Widgets", icon: MonitorSmartphone }] },
      { label: "Logic", nodes: [{ name: "Risk rules", detail: "Evaluate each logged event", icon: Scale }] },
      { label: "Data", nodes: [{ name: "Shared Preferences", detail: "Saved on the device", icon: HardDrive }] },
    ],
  },
  "prebros-bike-rental": {
    kind: "layers",
    layers: [
      { label: "View", nodes: [{ name: "Flutter screens", detail: "Map, booking, passes and profile", icon: MonitorSmartphone }] },
      { label: "View model", nodes: [{ name: "Screen logic", detail: "Supplied through Provider", icon: Braces }] },
      {
        label: "Data",
        nodes: [
          { name: "Firebase", detail: "Realtime Database and Firestore, in production", icon: Flame },
          { name: "Mock data", detail: "Used during development", icon: FlaskConical },
        ],
      },
    ],
  },
};
