// How projects appear on the homepage. The order here is independent of the
// canonical `projects` array, which drives the case-study routes and their
// "Next project" links.

import type { StageName } from "@/components/Stage";
import { projects, type Project } from "./work";

export type Preview = {
  src: string;
  alt: string;
  width: number;
  height: number;
  // Diagrams and terminal captures are shown whole; website shots fill the frame.
  fit?: "contain";
  backdrop?: string;
};

export type WorkItem = {
  slug: string;
  title: string;
  meta: string[];
  label: string[];
  question?: string;
  caption: string;
  preview?: Preview;
  // A live, animated opening in place of a still preview.
  stage?: StageName;
  // Also show the preview inside the list on small screens.
  inline?: boolean;
};

// Leads the section with its own panel.
const flagshipSlug = "hybrid-cloud-soc-lab";

// Selected first in the preview, so a visitor looking for a website sees one.
// If the item after it is also a stage, the list moves on to it once by itself.
export const defaultPreview = "orvexa-labs";

const order: WorkItem[] = [
  {
    slug: "penetration-testing-lab",
    title: "Windows Security Lab",
    meta: ["Security", "Isolated lab"],
    label: ["Windows Security Lab", "Isolated lab"],
    question: "What would I check first today?",
    caption: "The inventory. This machine was missing a patch from 2017.",
    preview: {
      src: "/images/lab2.png",
      alt: "An Nmap scan of the isolated lab machine, listing open SMB and RPC ports.",
      width: 865,
      height: 374,
      fit: "contain",
      backdrop: "#000",
    },
  },
  {
    slug: "enterprise-network",
    title: "SkyGrid Networks",
    meta: ["Networking", "Simulation"],
    label: ["SkyGrid Networks", "Packet Tracer simulation"],
    question: "Why did the wireless clients disappear?",
    caption: "One cable was in the wireless router's WAN port instead of an Ethernet port.",
    preview: {
      src: "/images/net1.png",
      alt: "The Packet Tracer topology: a router core linking three branch networks.",
      width: 865,
      height: 366,
      fit: "contain",
      backdrop: "#fff",
    },
  },
  {
    slug: "orvexa-labs",
    title: "Orvexa Labs",
    meta: ["Founder", "Client work"],
    label: ["Orvexa Labs", "orvexalab.tech"],
    question: "What would you like to simplify?",
    caption: "My company builds software around how people work. Five client websites are live so far.",
    stage: "orvexa",
    inline: true,
  },
  {
    slug: "skalen",
    title: "Skalen",
    meta: ["Product", "In development"],
    label: ["Skalen", "In development"],
    question: "What if you paused before reopening an app?",
    caption: "Skalen is designed to help you notice when you reach for your phone out of habit.",
    stage: "skalen",
    inline: true,
  },
  {
    slug: "this-portfolio",
    title: "This portfolio",
    meta: ["Software", "Personal"],
    label: ["This portfolio", "Personal project"],
    question: "Why move a note to the front?",
    caption: "Because one story shows how I think better than a list of interests.",
  },
];

// A project added to work.ts but not listed above still appears, at the end.
const fallback = (p: Project): WorkItem => ({
  slug: p.slug,
  title: p.title,
  meta: [p.category, ...(p.status ? [p.status] : [])],
  label: [p.title],
  question: p.opening?.question,
  caption: p.opening?.answer ?? p.summary,
  preview: p.cover,
});

export const flagship = projects.find((p) => p.slug === flagshipSlug);

export const workIndex: WorkItem[] = [
  ...order.filter((item) => projects.some((p) => p.slug === item.slug)),
  ...projects.filter((p) => p !== flagship && !order.some((item) => item.slug === p.slug)).map(fallback),
];
