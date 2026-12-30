/** Concise overview, decisions and results for each case study, by project slug. */
export interface Brief {
  problem: string;
  solution: string;
  /** Main choices, with a one-sentence reason */
  decisions?: { choice: string; why: string }[];
  /** The method, one step at a time */
  steps?: { title: string; detail: string }[];
  /** What teammates built, shown under "My contribution" */
  team?: string;
  results?: {
    figures?: { value: string; label: string }[];
    /** One bar per method; the best one is highlighted */
    chart?: { title: string; caption?: string; max: number; rows: { label: string; value: number; display: string; best?: boolean }[] };
    note?: string;
    /** Methods side by side; the first cell of each row is its label */
    table?: { title: string; columns: string[]; rows: string[][]; note?: string };
    /** Everything the project found, grouped by who did the work */
    findings?: { title: string; items: { finding: string; detail: string }[] }[];
  };
}

export const briefs: Record<string, Brief> = {
  "automobile-management-system": {
    problem: "Shop records were easy to scatter across spreadsheets, paper and separate tools. Staff needed one reliable system that fit the way they already worked.",
    solution: "A back-office system where staff manage vehicles, records and schedules in one place. The database also blocks wrong or missing data, so records stay correct.",
    decisions: [
      { choice: "Learn the team's tools", why: "I already knew React and Express, but I learned NestJS, Prisma and React Admin so the team could easily maintain my code after I left." },
      { choice: "Let the database block bad data", why: "A form can check what staff type, but data can also arrive in other ways. Rules in the database reject wrong or missing data wherever it comes from." },
      { choice: "Keep each change small", why: "Small code changes are easier to review, so mistakes are found before they reach the live system." },
    ],
    results: {
      figures: [
        { value: "18", label: "Tasks completed" },
        { value: "3", label: "Months, remote" },
      ],
      note: "All 18 features, enhancements and bug fixes covered both the React Admin frontend and the NestJS backend, and each was reviewed before it was merged.",
    },
  },
  "domra-tech": {
    problem: "Khmer speakers lack accessible, trustworthy technical vocabulary in their own language, which makes digital learning harder.",
    solution: "A Khmer, English and French dictionary where people can search terms, save favourites and suggest corrections, while admins review every change.",
    decisions: [
      { choice: "Write clear API documentation", why: "Swagger shows what each endpoint does and lets the frontend team test it, so they could build without asking about every detail." },
      { choice: "Check community changes first", why: "When someone suggests a correction, it is reviewed before the word is changed." },
    ],
  },
  "domra-tech-app": {
    problem: "Technical terms in Khmer are hard to find on mobile, and unreliable connections make an online-only app fail the people who need it.",
    solution: "A Flutter app that stores words on the phone so they can be read offline, and uses the shared Domra Tech API for search and contributions when connected.",
  },
  "khmer-news-search-engine": {
    problem: "Khmer is written without spaces between words, so a search engine cannot tell where one word ends and the next begins.",
    solution: "We collect news from four sites, clean it and split it into words, then index it. Readers can search with three ranking methods and open the original article.",
    decisions: [
      { choice: "One crawler shared by four sites", why: "The main crawling code is written once. Each person only added the settings for their own news site." },
      { choice: "One format for every article", why: "All articles must have the same 11 fields, so missing or wrong data is caught when it is collected." },
      { choice: "Save the text with and without common words", why: "Keeping both versions lets us measure whether removing common words really helps, instead of guessing." },
    ],
    results: {
      figures: [
        { value: "3,726", label: "Articles in the corpus" },
        { value: "40", label: "Test queries" },
      ],
      chart: {
        title: "Ranking quality, nDCG@10 (1 is best)",
        max: 1,
        rows: [
          { label: "BM25", value: 0.895, display: "0.895", best: true },
          { label: "TF-IDF", value: 0.872, display: "0.872" },
          { label: "Boolean", value: 0.544, display: "0.544" },
        ],
      },
      note: "BM25 also led on Precision@10 (0.785) and MRR@10 (0.981), based on 698 judged query and article pairs.",
    },
  },
  "khmer-news-classification": {
    problem: "Khmer has few language resources and no spaces between words, so standard text tools do not apply directly and it is unclear which models work well.",
    solution: "We built a labelled Khmer news dataset, compared three classifiers on the same test set, and made a demo that predicts the category of a pasted article.",
    decisions: [
      { choice: "Start with a simple model", why: "A simple model shows how hard the task is before we spend time on bigger ones." },
      { choice: "Compare cost, not only accuracy", why: "A model also has to be fast and small enough to use, so we measured training time, speed and size." },
      { choice: "Test on a news site the model never saw", why: "Each site has its own writing style. Testing on a new site shows whether the model learned the topic, not just the style." },
    ],
    results: {
      figures: [
        { value: "2.2 MB", label: "Size of my model" },
        { value: "81.1%", label: "Best model on an unseen news site" },
      ],
      chart: {
        title: "Test accuracy on 663 articles",
        max: 100,
        rows: [
          { label: "Linear SVM", value: 91.9, display: "91.9%", best: true },
          { label: "Logistic Regression", value: 90.4, display: "90.4%" },
          { label: "XLM-RoBERTa", value: 87.8, display: "87.8%" },
        ],
      },
    },
  },
  "bus-booking-microservices": {
    problem: "At a ticket counter it is hard to see which seats are free, and the same seat can be sold twice.",
    solution: "Four services handle users, schedules, bookings and payments behind one gateway. The database blocks double booking, and a booking is confirmed only after payment is verified.",
    decisions: [
      { choice: "One starting template for all four services", why: "Every service has the same structure, logging and login checks, so teammates could work on any of them." },
      { choice: "Agree on the API first", why: "We decided how the services talk to each other before coding, so everyone could build at the same time." },
      { choice: "Check settings before deploying", why: "The deploy script looks for missing settings and updates the database, so a small mistake does not break the release." },
    ],
    results: {
      figures: [
        { value: "4", label: "Microservices" },
        { value: "5", label: "People in the team" },
      ],
      note: "The team deployed the platform to a cloud VM, with real Bakong KHQR payments confirmed by the server and dashboards showing the health of every service.",
    },
  },
  "quantum-route-optimization": {
    problem: "Start at one place, visit four others once each, and return by the shortest road. One-way streets make A to B differ from B to A, so this is the Asymmetric Traveling Salesperson Problem. Five places give 24 routes, but eleven already give 3.6 million.",
    solution: "The team solved the same trip in three ways: brute force, which checks every route, and two quantum algorithms, QAOA and Grover search. All three use real road distances between five places in Phnom Penh, and a web app shows the routes and results on a map.",
    steps: [
      { title: "Start with every real route", detail: "The circuit holds all 24 routes at once, each with an equal 4.2% chance." },
      { title: "Mark the short ones", detail: "The oracle adds up the five roads of each route, in metres, and marks a route if its total is within the limit." },
      { title: "Raise the marked route", detail: "The diffuser turns that mark into a higher chance. After 1, 2 and 3 rounds the chance is 33%, 73% and 98%." },
      { title: "Measure and check", detail: "Measuring gives one route, and its distance is checked the normal way. A 4th round would overshoot and drop to 92%." },
    ],
    decisions: [
      { choice: "Search only the real routes", why: "Only 24 of the 256 possible bit patterns are real routes. Skipping the rest cut the search from 12 rounds to 3." },
      { choice: "Let the circuit add up the distances", why: "The oracle gets only the distances and a limit. It works out the length of each route itself and is never told which route is best." },
      { choice: "Keep distances exact to the metre", why: "Rounding to 100 m saves 7 qubits, but it is only safe if you already know the answer. Metres are always exact." },
    ],
    team: "Teammates built brute force, QAOA and its benchmark, the route encoding, the first diffuser, and most of the web app.",
    results: {
      figures: [
        { value: "98.3%", label: "Chance that one Grover run gives the shortest route" },
        { value: "3", label: "Oracle calls, instead of 12 when searching all bit patterns" },
      ],
      chart: {
        title: "How many checks does it take to find the shortest route?",
        caption: "One check means working out the length of one route. Fewer checks is better. Numbers are averages.",
        max: 25,
        rows: [
          { label: "Grover, starting from the 24 real routes", value: 7.1, display: "7.1 checks", best: true },
          { label: "Brute force, stopping at the shortest route", value: 12.5, display: "12.5 checks" },
          { label: "Brute force, checking all 24 routes", value: 24, display: "24 checks" },
          { label: "Grover, starting from all 256 bit patterns", value: 25, display: "25 checks" },
        ],
      },
      note: "Why 7.1? Each of Grover's 3 oracle calls counts as 2 checks, because it works out the lengths and then undoes the work. One last check confirms the answer. That makes 7, or 7.1 on average because a run sometimes has to be repeated.\n\nThe shortest route is 44.085 km: CADT, Chip Mong 271, Toul Tompong Market, Olympic Stadium, AEON Mall Sen Sok City, then back to CADT. The longest is 58.823 km. The app uses live road data, so its distances can differ slightly.",
      table: {
        title: "The three methods on the same five places",
        columns: ["", "Brute force", "Grover", "QAOA"],
        rows: [
          ["Chance of the shortest route per measurement", "Always exact", "98.3%", "About 0.02%"],
          ["Measurements that are real routes", "All", "100%", "About 0.5%"],
          ["Qubits", "None", "25", "16"],
          ["Time on a laptop", "0.0001 s", "3.7 s", "About 60 s"],
        ],
        note: "QAOA figures are medians over 10 runs with the Adam optimizer and two layers. Its time includes training the circuit.",
      },
      findings: [
        {
          title: "What I found with Grover",
          items: [
            { finding: "The starting point matters most", detail: "Starting from real routes only needs 3 oracle calls and 10,294 two-qubit gates, against 12 calls and 32,482 gates from all bit patterns." },
            { finding: "The circuit matches the theory", detail: "The chance measured after each round follows Grover's formula, and the oracle marks exactly the routes that brute force says are short enough." },
            { finding: "Exact distances cost qubits", detail: "1 m needs 25 qubits, 10 m needs 21, 100 m needs 18 and 1 km needs 15. At 1 km the right route is found only by luck." },
            { finding: "The right simulator is about 7 times faster", detail: "Matrix product state took 3.6 s and statevector 24.5 s, with the same answer, because the circuit never holds more than 24 routes." },
            { finding: "The limit must be tight", detail: "If two routes are within the limit, the chance of the shortest drops to 49%. From about 8 routes, brute force needs no more checks than Grover." },
            { finding: "4,096 shots are enough", detail: "One shot is usually right. 4,096 shots measure the success rate to within about 0.4 points." },
          ],
        },
        {
          title: "What the team found with QAOA",
          items: [
            { finding: "It beats guessing, but not by enough", detail: "It was about 16 times better than a random guess, yet most measurements were not real routes. With 4,096 shots, the shortest route appears about 66% of the time on average." },
            { finding: "No optimizer passed the test set in advance", detail: "COBYLA, SPSA and Adam were compared over 128 runs. Adam was chosen for the app because it was the most reliable, though COBYLA is about three times faster." },
            { finding: "More layers did not clearly help", detail: "Two layers were not significantly better than one for any of the three optimizers." },
          ],
        },
        {
          title: "What this does not show",
          items: [
            { finding: "No real speed-up yet", detail: "Everything ran on a simulator without noise. For five places, brute force is far faster in real time." },
            { finding: "Grover was given its limit", detail: "The distance limit came from brute force, so this shows that the method works, not that it finds the best route alone." },
            { finding: "The gain should grow with size", detail: "By the formula, 3.6 million routes need about 1,500 oracle calls instead of 1.8 million checks. We could not simulate that: six places already need about 33 qubits." },
          ],
        },
      ],
    },
  },
  "alternative-credit-scoring": {
    problem: "Borrowers without a formal credit history are hard to assess, so they are often refused or offered poor terms.",
    solution: "Three models estimate loan risk from other information, using a public dataset with localised features. The strongest one runs in a simple Gradio form.",
    results: {
      figures: [
        { value: "92.2%", label: "Random Forest accuracy" },
        { value: "70.3%", label: "Defaults it caught (recall)" },
      ],
      chart: {
        title: "F1-score (1 is best)",
        max: 1,
        rows: [
          { label: "Random Forest", value: 0.8, display: "0.80", best: true },
          { label: "Decision Tree", value: 0.73, display: "0.73" },
          { label: "Logistic Regression", value: 0.47, display: "0.47" },
        ],
      },
      note: "Recall is the main limit: the best model still missed about 30% of actual defaults in the test set.",
    },
  },
  bromoul: {
    problem: "Farmers and buyers often depend on middlemen to find each other, and most marketplace tools are not designed for Khmer-speaking users.",
    solution: "A Khmer-first web app where farmers list supply, buyers post demand, and both can message and follow an order through its delivery steps.",
  },
  "blood-donation-system": {
    problem: "Appointments, blood stock and eligibility screening often live in separate places, which makes it hard to match supply with urgent demand.",
    solution: "One platform with a view for each role: donors book appointments and track eligibility, staff screen donors and track blood bags, and admins manage stock and access.",
  },
  "everyday-risk-analyzer": {
    problem: "Small risky habits, like skipping meals or sleeping late, look minor on their own, so the pattern goes unnoticed until it becomes a real problem.",
    solution: "Users log risky moments each day. Simple rules detect frequent or growing patterns, and visual indicators and gentle reminders nudge safer choices.",
  },
  "prebros-bike-rental": {
    problem: "Renting a bike should be as simple as opening a map and tapping \"book\", but that needs live station data and reliable passes.",
    solution: "A Flutter app with a live station map, bookings and passes. Each screen has its own view model, and mock data can replace Firebase during development.",
  },
};
