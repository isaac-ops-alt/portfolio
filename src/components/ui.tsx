import Link from "next/link";
import { Fragment, ViewTransition, type CSSProperties, type ReactNode } from "react";
import { ArrowRight, ArrowUpRight } from "./Icons";

export const isExternal = (href: string) => href.startsWith("http");
const newTab = { target: "_blank", rel: "noopener noreferrer" } as const;

// Pages stack like sheets of paper: `nav-forward` lays the next one on top,
// `nav-back` slides it away again. Untagged navigations (browser back/forward)
// just swap.
const entering = { "nav-forward": "sheet-on", "nav-back": "sheet-under", default: "none" };
const leaving = { "nav-forward": "sheet-under", "nav-back": "sheet-off", default: "none" };

export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter={entering} exit={leaving} default="none">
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

// Order within a staggered group; see [data-in] in globals.css.
export const nth = (i: number) => ({ "--i": i }) as CSSProperties;

// Words that rise from behind their baseline when the nearest [data-in]
// ancestor is reached. `from` continues the order from an earlier line.
export function Rise({ text, from = 0 }: { text: string; from?: number }) {
  return text.split(" ").map((word, i) => (
    <Fragment key={i}>
      {i > 0 && " "}
      <span className="word">
        <span style={nth(from + i)}>{word}</span>
      </span>
    </Fragment>
  ));
}

// A photograph in a frame: unmasked when reached, then drifting slightly
// slower than the page.
export function Frame({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div data-in="wipe" className={className}>
      <div className="frame absolute inset-0">{children}</div>
    </div>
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
      {/* As wide as its words, so the morph can scale by either side. */}
      <span className={`block w-fit ${className}`}>{children}</span>
    </ViewTransition>
  );
}
