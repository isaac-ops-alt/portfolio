import Link from "next/link";
import { Fragment, ViewTransition, type ReactNode } from "react";
import { ArrowRight, ArrowUpRight } from "./Icons";

export const isExternal = (href: string) => href.startsWith("http");
const newTab = { target: "_blank", rel: "noopener noreferrer" } as const;

// Fades one page out and the next in for links tagged `nav-forward` or
// `nav-back`. Untagged navigations (browser back/forward) just swap.
const directional = { "nav-forward": "nav-forward", "nav-back": "nav-back", default: "none" };

export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter={directional} exit={directional} default="none">
      {children}
    </ViewTransition>
  );
}

// The twelve-spoke mark. Decorative: whatever wraps it supplies the name.
export function Mark({ className = "size-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} stroke="currentColor" strokeWidth="2.6" aria-hidden>
      {Array.from({ length: 12 }, (_, i) => (
        <path key={i} d="M16 14V1" transform={`rotate(${i * 30 + 8} 16 16)`} />
      ))}
    </svg>
  );
}

// A mono caption whose parts are separated by slashes.
export function Label({ parts, className = "" }: { parts: ReactNode[]; className?: string }) {
  return (
    <p className={`label flex flex-wrap gap-x-4 ${className}`}>
      {parts.map((part, i) => (
        <Fragment key={i}>
          {i > 0 && <span aria-hidden>/</span>}
          <span>{part}</span>
        </Fragment>
      ))}
    </p>
  );
}

// The italic and the hand-drawn double underline, kept for the few words where
// my thinking changes.
export function Turn({ children, plain }: { children: ReactNode; plain?: boolean }) {
  return (
    <em className="turn">
      {children}
      {!plain && (
        <svg viewBox="0 0 100 8" preserveAspectRatio="none" fill="none" stroke="currentColor" strokeLinecap="round" aria-hidden>
          <path d="M1 4.5C28 .8 66 .4 99 2.6" strokeWidth="3" vectorEffect="non-scaling-stroke" />
          <path d="M22 7C44 4.2 66 3.8 86 4.6" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
        </svg>
      )}
    </em>
  );
}

export function ArrowLink({
  href,
  children,
  arrow = "up",
  className = "",
}: {
  href: string;
  children: ReactNode;
  arrow?: "up" | "right";
  className?: string;
}) {
  const inner = (
    <>
      <span>{children}</span>
      {arrow === "up" ? <ArrowUpRight className="size-5" /> : <ArrowRight className="size-5" />}
    </>
  );
  // In-page anchors, mail links and files are ordinary links.
  if (href.startsWith("/") && !href.includes(".")) {
    return (
      <Link href={href} transitionTypes={href.startsWith("/#") ? undefined : ["nav-forward"]} className={`link ${className}`}>
        {inner}
      </Link>
    );
  }
  return (
    <a href={href} {...(isExternal(href) && newTab)} className={`link ${className}`}>
      {inner}
      {isExternal(href) && <span className="sr-only">(opens in a new tab)</span>}
    </a>
  );
}

// A project's title is a shared element: it travels from the index into the
// case-study header and back. `shared={false}` leaves an instance out of any
// morph until it is needed (see NextProject).
export function ProjectTitle({
  slug,
  children,
  className,
  shared = true,
}: {
  slug: string;
  children: ReactNode;
  className: string;
  shared?: boolean;
}) {
  return (
    <ViewTransition name={shared ? `project-title-${slug}` : undefined} share="morph-text" default="none">
      <span className={`block ${className}`}>{children}</span>
    </ViewTransition>
  );
}
