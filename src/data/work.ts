// Case studies, each at /work/<slug>. Homepage order and previews are in home.ts.

import type { StageName } from "@/components/Stage";
import { socLab } from "./soc-lab";

export type Step = { title: string; body: string };

export type Evidence = {
  // Drop screenshots in public/images/work/ and reference them here, e.g.
  // { src: "/images/work/nmap-results.png", caption: "Nmap service scan", width: 1600, height: 900 }
  src: string;
  caption: string;
  width: number;
  height: number;
};

export type Shot = { src: string; alt: string; width: number; height: number };

// A live client site delivered through Orvexa Labs. Every claim here is
// checked against the live site and its source; no invented metrics.
export type ClientProject = {
  name: string;
  sector: string;
  location: string;
  url: string;
  brief: string;
  built: string[];
  tech: string[];
  desktop: Shot;
  phone: Shot;
};

// Building blocks for longer case studies (see `chapters` below).
export type ChapterBlock =
  | { type: "p"; text: string }
  | { type: "list"; title?: string; items: string[] }
  // Grouped facts, e.g. a hardware or tooling breakdown.
  | { type: "specs"; groups: { title: string; items: string[] }[] }
  | { type: "table"; caption: string; head: string[]; rows: string[][] }
  // An ordered sequence: an investigation or a controlled test.
  | { type: "timeline"; label: string; steps: { mark: string; title: string; body: string }[] }
  // One finding or limit worth stopping on.
  | { type: "callout"; label: string; text: string };

export type Chapter = {
  id: string;
  title: string;
  intro?: string;
  // "ink" gives the chapter a full-width dark band.
  tone?: "ink";
  facts?: { label: string; value: string }[];
  blocks: ChapterBlock[];
  link?: { label: string; href: string };
};

export type Metric = { value: string; label: string };

export type Project = {
  slug: string;
  category: string;
  title: string;
  tags: string[];
  summary: string;
  cta: string;
  // Shown as a badge wherever the project appears, e.g. "In development".
  status?: string;
  // When the work took place, e.g. "November – December 2026".
  period?: string;
  // The question the case study opens with, a short answer, and what kind of
  // work it was (client, lab, simulation) so nobody has to guess.
  opening?: { question: string; answer: string; setting: string };
  // Page title and description for search results, when the defaults won't do.
  seo?: { title: string; description: string };
  // Figures taken directly from the project's own documentation.
  metrics?: Metric[];
  // Name of a diagram component to draw near the top (see app/work/[slug]).
  diagram?: "soc-lab";
  chapters?: Chapter[];
  // Silent explainer video, shown under the opening question. `title` is the
  // caption; `description` tells the same story to someone who can't see it.
  video?: { src: string; poster: string; title: string; description: string };
  // A live, animated opening shown as a band under the title (Stage.tsx).
  stage?: StageName;
  // Large image at the top of the case study.
  cover?: Shot & { caption: string };
  overview: { label: string; value: string }[];
  methodology: Step[];
  methodologyTitle?: string;
  evidence: Evidence[];
  clients?: ClientProject[];
  sections: { title: string; items: string[] }[];
  links?: { label: string; href: string }[];
};

const phone = { width: 780, height: 1688 };
const desktop = { width: 1440, height: 900 };

export const projects: Project[] = [
  {
    slug: "orvexa-labs",
    opening: {
      question: "What can a driver do with a photo of a dent?",
      answer:
        "On the site I built for Spray Artists Leicester, they can send it to the bodyshop on WhatsApp. Without a photo, they can call or describe the damage in a form.",
      setting: "Client work, live on the web. The other four client sites are below.",
    },
    category: "Founder · Technology company",
    title: "Orvexa Labs",
    tags: ["Founder", "AI call assistants", "Client websites", "Product development", "Vercel"],
    summary:
      "The technology company I founded. Orvexa Labs builds AI call assistants, custom applications and websites, connects the tools a business already uses, automates repetitive tasks, and is developing its own product, Skalen.",
    cta: "Read the case study",
    stage: "orvexa",
    overview: [
      { label: "My role", value: "Founder" },
      {
        label: "Services offered",
        value: "AI call assistants, business software, web and mobile development, AI integration, automation, technology consulting and cybersecurity",
      },
      { label: "Own product", value: "Skalen — a digital wellbeing product, in development" },
      { label: "Client work", value: "Five live websites: two for car repair, and one each for beauty, catering and cleaning" },
      { label: "Based in", value: "UK · Cameroon" },
      { label: "Works in", value: "English and French, remotely" },
      { label: "Website", value: "orvexalab.tech" },
    ],
    methodologyTitle: "Six steps, and the client decides at each one",
    methodology: [
      { title: "Discover", body: "A free conversation about the organisation, its goals and constraints. It ends with a decision on whether to go further." },
      { title: "Diagnose", body: "Look at the problem, the people involved and the systems already in place, then write down the findings and options." },
      { title: "Design & validate", body: "Review designs, prototypes or architecture with the client before building, and agree a scope." },
      { title: "Build & integrate", body: "Develop in increments the client can see, test and comment on." },
      { title: "Deploy & enable", body: "Launch, move data where needed, document the system and train the people who will use it." },
      { title: "Monitor & improve", body: "Optional ongoing support, under a separate agreement." },
    ],
    evidence: [],
    clients: [
      {
        name: "Spray Artists Leicester",
        sector: "Automotive bodyshop",
        location: "Leicester",
        url: "https://sprayartistsleicester.com/",
        brief: "A local bodyshop that wanted its website to bring in enquiries and show the quality of its repair work.",
        built: [
          "A dark, high-contrast single-page site covering services, past work, reviews, areas served and FAQs.",
          "Three ways to ask for a quote: a form that submits through Formspree, click-to-call, and sending photos on WhatsApp.",
          "Local-search groundwork: Schema.org AutoRepair structured data with address and opening hours, plus an embedded map.",
        ],
        tech: ["HTML", "CSS", "JavaScript", "Formspree", "Schema.org", "Vercel"],
        desktop: {
          src: "/images/work/orvexa/spray-artists.webp",
          alt: "Spray Artists Leicester homepage: 'Expert Car Body Repairs & Resprays in Leicester' over a dark sports car, with quote, call and WhatsApp buttons.",
          ...desktop,
        },
        phone: {
          src: "/images/work/orvexa/spray-artists-phone.webp",
          alt: "The Spray Artists Leicester site on a phone, with full-width quote, call and WhatsApp buttons.",
          ...phone,
        },
      },
      {
        name: "The Ways of Sam",
        sector: "Makeup & hair artist",
        location: "Mansfield & Nottingham",
        url: "https://thewaysofsam.vercel.app/",
        brief: "A makeup and hair artist building a premium personal brand, who needed a site that matches the quality of the work.",
        built: [
          "A full-viewport video hero that puts the work first.",
          "Services, reviews and FAQs, with a gallery that opens into a full-screen lightbox.",
          "Call and WhatsApp contact one tap away, with buttons pinned within reach on phones.",
        ],
        tech: ["HTML", "CSS", "JavaScript", "Vercel"],
        desktop: {
          src: "/images/work/orvexa/the-ways-of-sam.webp",
          alt: "The Ways of Sam homepage: 'Luxury Makeup & Hair That Elevates Your Look' over a full-screen video of a client's finished makeup.",
          ...desktop,
        },
        phone: {
          src: "/images/work/orvexa/the-ways-of-sam-phone.webp",
          alt: "The Ways of Sam on a phone, with booking buttons pinned to the bottom of the screen.",
          ...phone,
        },
      },
      {
        name: "Miss B Catering Services",
        sector: "Catering & event décor",
        location: "Leicester",
        url: "https://missbcateringservices.com/",
        brief: "A caterer working across African, Caribbean and English cuisine that needed to present its menus, packages and event décor clearly.",
        built: [
          "Menus for three cuisine traditions, event packages and a gallery of past events with a lightbox.",
          "A light and dark theme that the site remembers between visits.",
          "A cookie-consent banner and Schema.org LocalBusiness structured data, plus quick call and WhatsApp contact.",
        ],
        tech: ["HTML", "CSS", "JavaScript", "Schema.org", "Vercel"],
        desktop: {
          src: "/images/work/orvexa/miss-b-catering.webp",
          alt: "Miss B Catering Services homepage: 'African, Caribbean & English Catering Done with Heart' over a styled event table.",
          ...desktop,
        },
        phone: {
          src: "/images/work/orvexa/miss-b-catering-phone.webp",
          alt: "The Miss B Catering site on a phone, showing the headline and the quote and menu buttons.",
          ...phone,
        },
      },
      {
        name: "JC Motor",
        sector: "Independent garage",
        location: "Leicester",
        url: "https://jcmotors-lilac.vercel.app/",
        brief: "An independent garage that needed to explain its services clearly and make it easy for drivers to get in touch.",
        built: [
          "A bold, dark single-page site covering six services, reviews and FAQs.",
          "Calling the garage is one tap away from the header, the opening and the contact section.",
          "An embedded Google map with a link for directions.",
        ],
        tech: ["HTML", "CSS", "JavaScript", "Vercel"],
        desktop: {
          src: "/images/work/orvexa/jc-motor.webp",
          alt: "JC Motor homepage: 'Your trusted Leicester garage' in heavy white and orange capitals on black, with booking and call buttons.",
          width: 1200,
          height: 750,
        },
        phone: {
          src: "/images/work/orvexa/jc-motor-phone.webp",
          alt: "The JC Motor site on a phone, with full-width booking and call buttons.",
          width: 520,
          height: 1125,
        },
      },
      {
        name: "Massawa Cleaning Company",
        sector: "Home & office cleaning",
        location: "Ottawa, Canada",
        url: "https://massawacleaning.vercel.app/",
        brief: "A cleaning company whose customers needed to understand how it works before asking for a quote.",
        built: [
          "A four-step section that explains the process from first contact to finished clean.",
          "Five services set out separately, from home and office cleaning to move-outs and post-construction.",
          "Service areas around Ottawa with an embedded map, and click-to-call throughout.",
        ],
        tech: ["HTML", "CSS", "JavaScript", "Vercel"],
        desktop: {
          src: "/images/work/orvexa/massawa-cleaning.webp",
          alt: "Massawa Cleaning homepage: 'Professional Cleaning Services in Ottawa You Can Trust' over a photo of a cleaner at work.",
          width: 1200,
          height: 750,
        },
        phone: {
          src: "/images/work/orvexa/massawa-cleaning-phone.webp",
          alt: "The Massawa Cleaning site on a phone, with quote and booking buttons.",
          width: 520,
          height: 1125,
        },
      },
    ],
    sections: [
      {
        title: "What being a founder involves",
        items: [
          "Turning a client's description of their business into a scope and a plan.",
          "Designing and building each site, then launching it — on the client's own domain where they have one.",
          "Owning the unglamorous details: hosting, contact routes, forms and structured data for local search.",
          "Running Orvexa's own product work alongside client delivery.",
        ],
      },
      {
        title: "Why it matters to my security career",
        items: [
          "Building products shows me how systems are made — which makes it easier to see how they break.",
          "Every build forces security decisions: what a form collects, where that data goes and who can reach it.",
          "Shipping real work for businesses means thinking about users, reliability and trust, not just code.",
        ],
      },
    ],
    links: [{ label: "Visit orvexalab.tech", href: "https://orvexalab.tech/" }],
  },
  socLab,
  {
    slug: "penetration-testing-lab",
    opening: {
      question: "What would I check first today?",
      answer:
        "The inventory. The way into this machine had been patched since March 2017. A host only stays exploitable that long if nobody knows it's there, or nobody owns it.",
      setting:
        "An authorised test on my own isolated Windows lab. It is separate from my internship at the Port Authority of Douala.",
    },
    category: "Penetration Testing & Vulnerability Assessment",
    title: "Windows Security Lab",
    tags: ["Kali Linux", "Nmap", "Metasploit", "Meterpreter", "VirtualBox"],
    summary:
      "Conducted an authorised penetration test against an isolated Windows environment, progressing from reconnaissance and enumeration through vulnerability validation, controlled exploitation and post-exploitation analysis.",
    cta: "View case study",
    overview: [
      {
        label: "Objective",
        value:
          "Assess the security posture of a deliberately vulnerable Windows machine in an authorised, isolated lab.",
      },
      { label: "Environment", value: "Kali Linux · Windows 7 · VirtualBox internal network" },
      { label: "My role", value: "Security tester" },
      { label: "Scope", value: "Single target host, fully isolated from the internet and production networks" },
    ],
    methodology: [
      {
        title: "Reconnaissance",
        body: "Mapped the isolated lab network to identify live hosts and confirm the target was in scope before touching it.",
      },
      {
        title: "Service enumeration",
        body: "Used Nmap to fingerprint open ports, running services and operating-system details on the Windows target.",
      },
      {
        title: "Vulnerability assessment",
        body: "Matched discovered services against known vulnerabilities and validated candidates with Metasploit auxiliary scanners before attempting anything intrusive.",
      },
      {
        title: "Controlled exploitation",
        body: "Exploited a validated vulnerability in a controlled way to gain access, keeping all activity inside the isolated network.",
      },
      {
        title: "Post-exploitation",
        body: "Used a Meterpreter session to understand the level of access gained and what an attacker could reach from that foothold.",
      },
      {
        title: "Remediation",
        body: "Documented each finding and mapped it to practical fixes a system owner could act on.",
      },
    ],
    evidence: [
      {
        src: "/images/lab1.png",
        caption: "Reconnaissance — confirming the target's IP on the isolated lab network (ipconfig on the Windows host, ip a on Kali).",
        width: 965,
        height: 448,
      },
      {
        src: "/images/lab2.png",
        caption: "Service enumeration — an Nmap version scan revealing open SMB and RPC ports on the Windows target.",
        width: 865,
        height: 374,
      },
      {
        src: "/images/lab3.png",
        caption: "OS fingerprinting — Nmap OS detection and SMB scripts identifying Windows 7 SP1 and its SMB security configuration.",
        width: 924,
        height: 703,
      },
      {
        src: "/images/lab4.png",
        caption: "Vulnerability validation — Metasploit's MS17-010 module confirming the host is likely vulnerable.",
        width: 931,
        height: 574,
      },
      {
        src: "/images/lab5.png",
        caption: "Post-exploitation — a Meterpreter session running with NT AUTHORITY\\SYSTEM privileges.",
        width: 911,
        height: 475,
      },
      {
        src: "/images/lab6.png",
        caption: "Post-exploitation — extracting local account password hashes from the compromised host. Hash values blurred.",
        width: 935,
        height: 152,
      },
    ],
    sections: [
      {
        title: "What I learned",
        items: [
          "Enumeration drives everything — the quality of the scan decides the quality of the test.",
          "Validating a vulnerability before exploiting it keeps a test safe, quiet and defensible.",
          "The report and the remediation are the real deliverable, not the shell.",
        ],
      },
      {
        title: "Security implications",
        items: [
          "Unpatched, end-of-life systems remain one of the easiest ways into a network.",
          "A single exposed service can be enough to give an attacker a foothold.",
        ],
      },
      {
        title: "Recommended remediation",
        items: [
          "Patch or retire end-of-life operating systems.",
          "Disable or restrict network services that are not needed.",
          "Segment legacy hosts away from critical systems.",
          "Monitor endpoints for exploitation and post-exploitation activity.",
        ],
      },
    ],
  },
  {
    slug: "enterprise-network",
    opening: {
      question: "Why did the wireless clients disappear?",
      answer:
        "One cable was in the wireless router's Internet (WAN) port. Moving it to an Ethernet port and running 'no shutdown' brought the link back up.",
      setting: "A three-branch simulation built in Cisco Packet Tracer.",
    },
    category: "Enterprise Network Design & Security",
    title: "SkyGrid Networks — Enterprise Network",
    tags: ["Cisco", "OSPF", "VLANs", "VLSM", "SSH", "DNS"],
    summary:
      "Designed and built a three-tier enterprise WAN for SkyGrid Networks Ltd across three branch sites — redundant OSPF core, VLSM addressing, VLAN segmentation, hardened devices and core services — then verified it end to end with ping and traceroute.",
    cta: "Explore project",
    overview: [
      {
        label: "Objective",
        value:
          "Design a network for SkyGrid Networks Ltd that links three branch sites, keeps each site's Marketing, Sales and IT traffic separated, and routes efficiently over redundant paths.",
      },
      { label: "Environment", value: "Cisco Packet Tracer" },
      { label: "My role", value: "Network designer & implementer" },
      { label: "Architecture", value: "Three-tier — core routers, distribution multilayer switches, access switches" },
      { label: "Sites", value: "Warsaw · London · York, each with Marketing, Sales and IT VLANs" },
      { label: "Addressing", value: "210.165.10.0/24 subnetted with VLSM" },
    ],
    methodology: [
      {
        title: "Addressing with VLSM",
        body: "Split 210.165.10.0/24 into right-sized subnets so each department got only what it needed — for example, in London: Marketing a /28, Sales and IT a /29 each — leaving room to grow without renumbering.",
      },
      {
        title: "Three-tier hierarchy",
        body: "Built the network in core, distribution and access layers so each layer has one job and traffic stays close to its source.",
      },
      {
        title: "VLAN segmentation & inter-VLAN routing",
        body: "Placed Marketing, Sales and IT in separate VLANs at each site, with the distribution multilayer switches acting as their gateways and routing between them.",
      },
      {
        title: "OSPF WAN core",
        body: "Linked the sites with serial WAN lines between the core routers and ran OSPF (area 0) so paths are learned automatically and re-converge over the redundant links if one fails.",
      },
      {
        title: "Security hardening",
        body: "Configured an encrypted enable secret, console and VTY passwords, SSH access (domain name, 1024-bit RSA key pair and a local account) to replace Telnet, and a Message-of-the-Day warning banner.",
      },
      {
        title: "Services",
        body: "Added DNS, an HTTP web server and wireless coverage so the network supports real-world services, not just host-to-host reachability.",
      },
    ],
    evidence: [
      {
        src: "/images/net1.png",
        caption: "Full topology — a three-tier design across three branch sites (Warsaw, London, York): a redundant router core over serial WAN links, multilayer switches at the distribution layer and access switches connecting the hosts.",
        width: 865,
        height: 366,
      },
      {
        src: "/images/net2.png",
        caption: "The core layer — routers joined by serial WAN links, each labelled with its OSPF cost, giving the branches redundant paths through the backbone.",
        width: 696,
        height: 270,
      },
      {
        src: "/images/net3.png",
        caption: "Intra-department reachability — MKT-01 pinging MKT-08 (210.165.10.35) with 0% packet loss.",
        width: 555,
        height: 401,
      },
      {
        src: "/images/net4.png",
        caption: "Sales VLAN — Sales-05 reaching Sales-12 (210.165.10.77), 4 of 4 replies.",
        width: 540,
        height: 400,
      },
      {
        src: "/images/net5.png",
        caption: "IT VLAN — IT-01 reaching IT-05 (210.165.10.82), 4 of 4 replies.",
        width: 502,
        height: 432,
      },
      {
        src: "/images/net6.png",
        caption: "Inter-site routing — a traceroute from Sales-03 to Sales-08 (210.165.10.53) crossing four routers in five hops over the OSPF WAN.",
        width: 526,
        height: 396,
      },
    ],
    sections: [
      {
        title: "Testing & verification",
        items: [
          "The ping tests captured above each returned all four replies. Where a first packet dropped in an earlier run, ARP resolution explained the one-off loss, and repeat tests were clean.",
          "Traceroute showed a single hop for same-subnet traffic and multiple hops between sites, matching the OSPF-computed paths.",
          "Both local switching and inter-VLAN routing were confirmed — traffic stayed within a VLAN where it should, and crossed the core only when it had to.",
        ],
      },
      {
        title: "Troubleshooting",
        items: [
          "Wireless clients lost connectivity and pings timed out; switch port Fa0/5 to the wireless router sat down/down.",
          "The cable was in the wireless router's Internet (WAN) port — moving it to a plain Ethernet port and running 'no shutdown' brought the link up/up and restored reach.",
          "A pass over each end device's IP, mask and default gateway cleared the remaining VLAN and inter-site conflicts.",
        ],
      },
      {
        title: "Reliability & resilience",
        items: [
          "OSPF senses a failed link and re-routes automatically, with no manual intervention.",
          "The redundant serial links mean losing one backbone link doesn't isolate a site.",
          "The three-tier hierarchy isolates faults — a broken access switch or VLAN affects only its own users, not the whole network.",
        ],
      },
      {
        title: "What I learned",
        items: [
          "Segmentation is a security control, not just a tidy diagram.",
          "A VLSM plan drawn up front makes routing, services and troubleshooting all easier later.",
          "Most 'network' faults come down to the physical layer and a wrong gateway — check those first.",
        ],
      },
    ],
  },
  {
    slug: "skalen",
    opening: {
      question: "What if you paused before reopening an app?",
      answer:
        "Skalen is designed to help you notice when you reach for your phone out of habit, and protect time for what matters. It hasn't launched, so I don't have results to share yet.",
      setting: "An Orvexa Labs product, in development. The screens above are design previews and may change.",
    },
    category: "Orvexa Labs product",
    title: "Skalen",
    status: "In development",
    tags: ["Digital wellbeing", "Product design", "Designed with privacy in mind"],
    summary:
      "A digital wellbeing product that Orvexa Labs is developing. It is designed to help people notice automatic phone habits and protect time for what matters to them.",
    cta: "See what's planned",
    stage: "skalen",
    overview: [
      { label: "Status", value: "In development — not yet launched" },
      { label: "Built by", value: "Orvexa Labs" },
      { label: "What it is", value: "A digital wellbeing product" },
      { label: "What it isn't", value: "A medical or therapeutic product" },
      { label: "Results", value: "None to report yet — no launch, users or metrics" },
    ],
    methodology: [],
    evidence: [],
    sections: [
      {
        title: "What it is designed to do",
        items: [
          "Help people become aware of automatic habits.",
          "Support focused, protected time.",
          "Keep privacy in mind from the start.",
        ],
      },
      {
        title: "What the previews show",
        items: [
          "Today: time spent in the apps someone has chosen, how often they paused, and how long they focused.",
          "A pause: when an app has been reopened several times in half an hour, Skalen asks whether to keep going. Leaving, continuing and switching the prompt off for the day are all one tap.",
          "Focus: a timed session during which the chosen apps ask before they open.",
        ],
      },
      {
        title: "What I can say today",
        items: [
          "Skalen is in development and hasn't launched.",
          "This page describes only what Orvexa Labs has published. There are no launch dates, user numbers or results to report yet.",
          "I'll write it up properly once there's something real to show.",
        ],
      },
    ],
    links: [{ label: "Skalen on orvexalab.tech", href: "https://orvexalab.tech/en/products/" }],
  },
  {
    slug: "this-portfolio",
    opening: {
      question: "Why move a note to the front?",
      answer:
        "The old homepage opened with broad statements about me, and the story that best explains how I think sat near the bottom. Now the name comes first and that story comes second.",
      setting: "A personal project. You're reading it.",
    },
    category: "Personal Project",
    title: "This Portfolio",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel"],
    summary:
      "I designed and built this site from scratch. It opens with a story about inventory, because that story shows how I think better than a list of interests does.",
    cta: "How it's built",
    overview: [
      { label: "Goal", value: "Get a recruiter to a lab, or a client to a finished website, in one or two clicks." },
      { label: "Stack", value: "Next.js App Router · React · TypeScript · Tailwind CSS · Vercel" },
      { label: "Lighthouse target", value: "95+ in every category. This is a goal, not a measured score." },
    ],
    methodologyTitle: "Decisions",
    methodology: [
      {
        title: "One subject across the fold",
        body: "On a wide screen, the dark field-note panel stays in view while the page moves from the introduction to the story. It follows the scroll position, so it runs backwards too.",
      },
      {
        title: "The still version came first",
        body: "Every word and link works without the animation. Phones, short windows, reduced-motion settings and browsers without scroll-driven animation get a normal page.",
      },
      {
        title: "Questions before summaries",
        body: "Each case study opens with a question, a short answer and a plain statement of whether it was client work, a lab or a simulation.",
      },
      {
        title: "Statically generated",
        body: "Every page is pre-rendered at build time, with structured data, a sitemap and a generated social card.",
      },
    ],
    evidence: [],
    sections: [
      {
        title: "What changed in the reading order",
        items: [
          "Before: introduction, work, experience, tools, events, about, notes, contact.",
          "Now: introduction, first field note, work, second field note and events, experience, tools, about, contact.",
        ],
      },
    ],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
