// Everything personal about the site lives here. Edit this file first.

export const site = {
  name: "Isa'ac Godwin Mvodo Ngo'o",
  shortName: "ISAAC",
  eyebrow: "Founder, Orvexa Labs · Cybersecurity · Software · AI",
  // Shown as three stacked lines in the hero.
  headline: ["Building technology.", "Exploring security.", "Turning ideas into real products."],
  intro:
    "I'm Isa'ac, founder of Orvexa Labs. I build digital products for real businesses while studying cyber security in London and exploring AI and the infrastructure behind modern technology.",
  // Used for search results and social cards.
  description:
    "Founder of Orvexa Labs and BSc Cyber Security student at Coventry University – CU London. I build digital products for real businesses and document my security labs end to end.",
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
  { label: "LinkedIn", href: site.linkedin },
  { label: "GitHub", href: site.github },
  { label: "Email", href: site.email && `mailto:${site.email}` },
].filter((s) => s.href);

// Primary "Get in touch" target: email if set, otherwise LinkedIn.
export const contactHref = site.email ? `mailto:${site.email}` : site.linkedin;

// A mailto link with the subject filled in, so messages arrive already sorted.
export const mailto = (subject: string) =>
  site.email ? `mailto:${site.email}?subject=${encodeURIComponent(subject)}` : site.linkedin;

export const nav = [
  { label: "Work", href: "/#work" },
  { label: "Experience", href: "/#experience" },
  { label: "Industry", href: "/#events" },
  { label: "About", href: "/#about" },
  { label: "Notes", href: "/#notes" },
];
