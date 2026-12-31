// Notes: short engineering write-ups. Each renders at /notes/<slug> and is
// listed on the homepage. Keep them grounded in things actually built, tested
// or attended.

export type Block =
  | { type: "p"; text: string }
  | { type: "h"; text: string }
  | { type: "list"; items: string[] };

export type Note = {
  slug: string;
  title: string;
  date: string;
  dateTime: string;
  summary: string;
  body: Block[];
  related: { label: string; href: string }[];
};

export const notes: Note[] = [
  {
    slug: "security-in-search-pipelines",
    title: "Where does cybersecurity fit into a modern search pipeline?",
    date: "28 November 2026",
    dateTime: "2026-11-28",
    summary:
      "My attempt to answer the question I asked at London Search Week: which stage of a multi-stage search pipeline carries the largest attack surface?",
    body: [
      {
        type: "p",
        text: "At the London Search & AI User Group this week, one of the talks laid search out as a sequence of stages: understand what the user intends, select candidate results, rank and re-rank them, then apply business rules. In the Q&A I asked which of those stages typically has the largest attack surface. This note is my own attempt at an answer — my reasoning, not a summary of anything said on stage.",
      },
      { type: "h", text: "Query understanding: the front door" },
      {
        type: "p",
        text: "Everything downstream starts with text a stranger typed. Two things worry me here. First, input that reaches the engine as its own query language: if a query is assembled by pasting user text into a query string instead of passing it as a parameter, the user can change what the query means. Second, cost. Wildcards, regular expressions, huge result windows and deep pagination are cheap to send and expensive to answer — a denial-of-service vector hiding in a search box. If a language model rewrites or expands queries, prompt injection joins the list.",
      },
      {
        type: "list",
        items: [
          "Pass user input as parameters, and allow-list the query syntax the engine will accept.",
          "Cap query length, result size and pagination depth, and set timeouts.",
          "Rate-limit per client, and treat model-rewritten queries as untrusted output.",
        ],
      },
      { type: "h", text: "Candidate selection: where access control lives or dies" },
      {
        type: "p",
        text: "If I had to name one stage, it would be retrieval, because that's where the system decides which documents a user is allowed to see. Filtering results after retrieval looks fine in a demo but leaks around the edges: result counts, facets, autocomplete suggestions, highlighted snippets and even response times can reveal documents a user should never know exist. Vector search adds its own version of the problem — filtering after an approximate nearest-neighbour search can behave unpredictably, and one shared index makes tenant isolation a design decision rather than a default.",
      },
      {
        type: "list",
        items: [
          "Enforce document-level permissions inside the retrieval query, not after it.",
          "Hold counts, facets, suggestions and snippets to the same permissions as results.",
          "Isolate tenants by index or by enforced filters — and test that isolation.",
        ],
      },
      { type: "h", text: "Ranking and re-ranking: manipulation rather than breach" },
      {
        type: "p",
        text: "Ranking risks look different. Nobody needs to break in; they need to be ranked. Signals such as clicks, sales and popularity can be inflated, and models trained on those logs learn from the manipulation. The damage is to integrity: the wrong result, confidently at the top.",
      },
      {
        type: "list",
        items: [
          "Filter bot and anomalous traffic out of behavioural signals before they reach training data.",
          "Evaluate new ranking models offline before they meet real users.",
          "Alert on sudden shifts in what ranks first.",
        ],
      },
      { type: "h", text: "Business rules: an admin surface" },
      {
        type: "p",
        text: "Boosts, pins and promotions are usually managed by people through a dashboard. That makes the rules layer an administrative surface: whoever can edit it decides what everyone sees. It deserves least-privilege access, change history and review, like any other production configuration.",
      },
      { type: "h", text: "Around the pipeline: ingestion, infrastructure and logs" },
      {
        type: "p",
        text: "Some of the biggest risks sit outside the stages entirely. Ingestion jobs often hold broad credentials to pull from object storage and other systems, and anything that can write to the index can poison it. Search clusters have a long history of being left on the internet without authentication. And query logs are personal data — people type names, addresses and problems into search boxes.",
      },
      {
        type: "list",
        items: [
          "Give connectors the narrowest credentials that work, and validate what they ingest.",
          "Keep clusters off the public internet, with authentication and TLS throughout.",
          "Treat query logs as sensitive: limit retention and access, and watch them for scraping and enumeration.",
        ],
      },
      { type: "h", text: "My answer, for now" },
      {
        type: "p",
        text: "Retrieval carries the largest attack surface for data exposure, because that's where access control either holds or quietly fails. But the parts I'd expect to be least defended sit around the pipeline: ingestion credentials and the rule-editing dashboard. It's the same lesson I took from segmenting a network and from attacking an unpatched host in my own lab — the risk usually lives wherever one component trusts another without checking.",
      },
    ],
    related: [
      { label: "SkyGrid Networks — segmentation as a security control", href: "/work/enterprise-network" },
      { label: "Windows Security Lab — from exposed service to SYSTEM", href: "/work/penetration-testing-lab" },
    ],
  },
  {
    slug: "patching-and-inventory",
    title: "A patch from 2017, and why inventory is a security control",
    date: "28 November 2026",
    dateTime: "2026-11-28",
    summary:
      "The vulnerability in my Windows Security Lab was patched years ago. What the lab really taught me is that you can't patch, retire or segment a machine nobody knows about.",
    body: [
      {
        type: "p",
        text: "In my Windows Security Lab the way in was MS17-010 — the SMB vulnerability Microsoft patched in March 2017, and the one WannaCry used two months later. The target was a Windows 7 SP1 machine on an isolated network. Nmap showed SMB and RPC exposed, Metasploit's scanner flagged the host as likely vulnerable, and controlled exploitation ended in a Meterpreter session running as NT AUTHORITY\\SYSTEM.",
      },
      {
        type: "p",
        text: "The technical part was straightforward, and that's the uncomfortable point. The patch has existed for years, and Windows 7 left extended support in January 2020. A machine like that only stays exploitable if nobody knows it's there, or nobody owns it.",
      },
      { type: "h", text: "Inventory before everything" },
      {
        type: "p",
        text: "During my internship at the Port Authority of Douala I deployed GLPI across staff computers for inventory and issue tracking. At the time it felt like administration. After the lab it reads as security work: an accurate inventory is what turns “patch your systems” from advice into a task someone can actually finish.",
      },
      { type: "h", text: "What I'd check first" },
      {
        type: "list",
        items: [
          "Is there a current inventory of hosts, operating systems and versions?",
          "Which machines are past end of support — and who owns each one?",
          "Is SMB reachable from anywhere it doesn't need to be?",
          "If a legacy host can't be retired yet, is it segmented away from everything that matters?",
        ],
      },
      {
        type: "p",
        text: "None of those questions needs an exploit to answer. The lab just made it obvious why they come first.",
      },
    ],
    related: [
      { label: "Windows Security Lab — the full case study", href: "/work/penetration-testing-lab" },
      { label: "Hybrid Cloud SOC Lab — watching a system I own", href: "/work/hybrid-cloud-soc-lab" },
      { label: "SkyGrid Networks — designing segmentation in", href: "/work/enterprise-network" },
    ],
  },
];

export const getNote = (slug: string) => notes.find((n) => n.slug === slug);

// Field notes are numbered from the oldest. New notes go at the top of the array.
export const fieldNumber = (note: Note) => String(notes.length - notes.indexOf(note)).padStart(2, "0");

// Rough reading time at ~220 words a minute.
export const readingTime = (note: Note) => {
  const words = note.body
    .map((b) => (b.type === "list" ? b.items.join(" ") : b.text))
    .join(" ")
    .split(/\s+/).length;
  return `${Math.max(1, Math.round(words / 220))} min read`;
};
