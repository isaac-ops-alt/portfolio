// Experience, stack and industry events shown on the homepage.

export type Role = {
  title: string;
  org: string;
  period: string;
  summary?: string;
  points: string[];
};

export const experience: Role[] = [
  {
    title: "Founder",
    org: "Orvexa Labs",
    period: "Feb 2025 – Present",
    summary:
      "Run client projects end to end — turning a brief into requirements, then designing, building and launching the site — while developing Orvexa's own product, Skalen.",
    points: ["Client requirements", "Web development", "Product development", "Delivery", "Technical collaboration"],
  },
  {
    title: "Information Systems Intern",
    org: "Port Authority of Douala",
    period: "Jul – Sep 2025",
    summary:
      "Deployed and configured GLPI across staff computers for inventory and issue tracking, kept endpoint protection up to date and supported troubleshooting across the department.",
    points: ["GLPI deployment", "Endpoint protection", "Troubleshooting", "IT systems support"],
  },
  {
    title: "Environmental Inspection / IT Support Intern",
    org: "MINEPDED",
    period: "Jul – Sep 2024",
    summary:
      "Provided IT support, verified data in national reporting systems and flagged inconsistencies to improve how records were kept.",
    points: ["IT support", "Data verification", "Reporting processes", "Information management"],
  },
];

export const education: Role[] = [
  {
    title: "BSc (Hons) Cyber Security",
    org: "Coventry University – CU London",
    period: "Jan 2026 → Sep 2028",
    summary: "In progress.",
    points: [],
  },
  {
    title: "Software Engineering studies",
    org: "University of Buea",
    period: "Sep 2023 → Dec 2025",
    points: [],
  },
];

// Only tools used in real work: the labs, the internships, client sites and this portfolio.
export const stack = [
  {
    group: "Cybersecurity & Security Testing",
    items: ["Kali Linux", "Nmap", "Metasploit", "Meterpreter", "Wireshark"],
  },
  {
    group: "Networking & Infrastructure",
    items: ["TCP/IP", "VLANs", "VLSM", "OSPF", "SSH", "DNS", "Cisco Packet Tracer"],
  },
  {
    group: "Software Development",
    items: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS", "Python", "Git", "GitHub"],
  },
  {
    group: "Systems & Cloud",
    items: ["Linux", "Windows", "VirtualBox", "GLPI", "Vercel"],
  },
];

export type Event = {
  name: string;
  host?: string;
  topics: string;
  // TODO: replace each takeaway with one sentence in your own words.
  takeaway: string;
  image?: string;
  // Optional CSS object-position for the card crop, e.g. "50% 40%".
  pos?: string;
};

export type Photo = { src: string; alt: string; caption: string; width: number; height: number };

// The most recent event gets a full feature with a photo gallery.
export const featuredEvent = {
  series: "London Search Week",
  name: "London Search & AI User Group",
  date: "26 November 2026",
  dateTime: "2026-11-26",
  supporters: "Supported by OpenSearch, Eliatra and Tesco",
  summary:
    "An evening on how production search is really built — stage by stage, from understanding a query to ranking results, and what changes when vector search meets real traffic.",
  talks: [
    { speaker: "Natália Sumida", org: "iFood", title: "Beyond Retrieval: Building Flexible Search Pipelines" },
    { speaker: "Simon Hearne", org: "Zilliz", title: "Lessons from Deploying Vector Search in Production" },
  ],
  topics: [
    "Multi-stage search pipelines",
    "Query intention & understanding",
    "Candidate selection & retrieval",
    "Ranking & reranking",
    "Vector search in production",
    "Search evaluation & performance",
    "Security of search architecture",
  ],
  question: "In a multi-stage search pipeline, which stages typically have the largest attack surface?",
  conversations:
    "Afterwards I talked through search systems with Bernor Boschini, an experienced software and search engineer, and made several new connections.",
  photos: [
    {
      src: "/images/events/london-search-week/zilliz-test-bench.webp",
      alt: "Simon Hearne of Zilliz presenting a slide titled 'The test bench', showing product data flowing through text and image embedding models into Milvus, measured by nDCG@10, recall@10 and latency.",
      caption: "Simon Hearne (Zilliz) walking through his vector-search test bench.",
      width: 1280,
      height: 960,
    },
    {
      src: "/images/events/london-search-week/ifood-reranking.webp",
      alt: "Natália Sumida of iFood presenting a slide titled 'The new score', at the (Re)Ranking stage of a pipeline running from Intention to Injection.",
      caption: "Natália Sumida (iFood) on re-ranking within a multi-stage pipeline.",
      width: 720,
      height: 1280,
    },
    {
      src: "/images/events/london-search-week/zilliz-title.webp",
      alt: "Simon Hearne standing beside his title slide, 'Vector Search in Production — Lessons from the front-line'.",
      caption: "“Vector Search in Production — lessons from the front line.”",
      width: 720,
      height: 1280,
    },
    {
      src: "/images/events/london-search-week/welcome.webp",
      alt: "The welcome slide for the London Search & AI User Group, supported by OpenSearch, Eliatra and Tesco, shown to a seated audience.",
      caption: "Welcome to the London Search & AI User Group.",
      width: 720,
      height: 1280,
    },
    {
      src: "/images/events/london-search-week/search-news.webp",
      alt: "A presenter introducing a 'Search News' slide listing recent releases and events from the search community.",
      caption: "Opening the evening with the latest search news.",
      width: 720,
      height: 1280,
    },
    {
      src: "/images/events/london-search-week/after-the-talks.webp",
      alt: "Isa'ac and another person smiling together in the event space after the talks.",
      caption: "After the talks.",
      width: 960,
      height: 1280,
    },
    {
      src: "/images/events/london-search-week/reading.webp",
      alt: "A printed copy of the O'Reilly report 'Natural Language and Search: Large Language Models for Semantic Search and Generative AI'.",
      caption: "Further reading: O'Reilly's Natural Language and Search.",
      width: 608,
      height: 1080,
    },
  ] satisfies Photo[],
};

export const events: Event[] = [
  {
    name: "Big Data LDN 2026",
    host: "Olympia London",
    topics: "AI · Data · Cloud",
    takeaway: "How organisations are scaling data and AI — and what it takes to keep it secure.",
    image: "/images/big-data-ldn.jpg",
    pos: "50% 42%",
  },
  {
    name: "Forensics Europe Expo 2026",
    topics: "Digital Forensics · Investigation · Security",
    takeaway: "The tools and processes behind modern digital investigations.",
    image: "/images/forensics.jpg",
    pos: "50% 38%",
  },
  {
    name: "Agentic AI London",
    host: "Vorboss",
    topics: "AI Agents · Infrastructure",
    takeaway: "What AI agents need from the infrastructure underneath them.",
    image: "/images/agentic.jpg",
    pos: "60% 32%",
  },
  {
    name: "Next.js Night London",
    host: "Vercel Community",
    topics: "Web · Next.js · Developer Ecosystem",
    takeaway: "Where the modern web platform is heading, from the people building it.",
    image: "/images/nextjs.jpg",
    pos: "50% 40%",
  },
];
