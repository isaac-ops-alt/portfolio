"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "./Icons";
import { ProjectTitle } from "./ui";

// The "Next project" link at the end of a case study. Its title morphs into the
// next case study's header, but only takes the shared name once clicked.
// Otherwise, arriving on this page from the homepage (where every project title
// is on screen) would pair it with the wrong one.
export default function NextProject({ slug, title }: { slug: string; title: string }) {
  const [armed, setArmed] = useState(false);

  return (
    <Link
      href={`/work/${slug}`}
      transitionTypes={["nav-forward"]}
      onClick={() => setArmed(true)}
      className="tone-ink flex items-end justify-between gap-6 p-6 transition-colors sm:p-10"
    >
      <span className="block">
        <span className="label block text-accent">Next project</span>
        <ProjectTitle slug={slug} shared={armed} className="display mt-6 text-3xl text-balance sm:text-5xl">
          {title}
        </ProjectTitle>
      </span>
      <ArrowUpRight className="size-8 shrink-0 text-accent" />
    </Link>
  );
}
