// Everything personal about the site lives here. Edit this file first.

export const site = {
  name: "Isa'ac Godwin Mvodo Ngo'o",
  shortName: "Isaac Mvodo",
  eyebrow: "Founder, Orvexa Labs · AI · Software · Cybersecurity",
  // The two sentences beside the portrait.
  headline: ["I build AI that answers calls.", "I study how systems fail."],
  // Used for search results and social cards.
  description:
    "Founder of Orvexa Labs and BSc Cyber Security student at Coventry University – CU London. I build AI call assistants, custom software and automations, and document my security labs end to end.",
  location: "London, UK",
  availability: "Open to internships & collaborations",

  // Canonical address for SEO and social cards. Override with NEXT_PUBLIC_SITE_URL
  // (for example on a staging domain).
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.isaacmvodo.com",

  // Leave a value empty ("") to hide that link everywhere on the site.
  email: "mvodoisaac@gmail.com",
  linkedin: "https://www.linkedin.com/in/isaac-mvodo-7b3105375/",
  github: "https://github.com/isaac-ops-alt",
  orvexa: "https://orvexalab.tech/",

  // Path to your CV inside public/. Empty hides the CV buttons.
  cv: "/Isaac_Godwin_Mvodo_Ngoo_Cybersecurity_CV.pdf",
};

export const socials = [
  { label: "GitHub", href: site.github },
  { label: "LinkedIn", href: site.linkedin },
  { label: "Orvexa", href: site.orvexa },
  { label: "CV", href: site.cv },
].filter((s) => s.href);

// A mailto link with the subject filled in, so messages arrive already sorted.
export const mailto = (subject: string) =>
  site.email ? `mailto:${site.email}?subject=${encodeURIComponent(subject)}` : site.linkedin;

export const nav = [
  { label: "Work", href: "/#work" },
  { label: "Experience", href: "/#experience" },
  { label: "Notes", href: "/#notes" },
  { label: "About", href: "/#about" },
];

// Shown in the mobile menu and the footer.
export const secondaryNav = [
  { label: "Events", href: "/#events" },
  { label: "Tools", href: "/#stack" },
];
