"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav, secondaryNav, site } from "@/data/site";
import { ArrowUpRight } from "./Icons";
import { Mark, nth } from "./ui";

const sectionIds = nav.map((item) => item.href.split("#")[1]);
const city = site.location.split(",")[0];
const availability = site.availability.split("&")[0].trim();

// The colour each kind of page opens with, so the header is right before any
// scripting runs. "story" is the homepage opening (see globals.css).
const openingTone = (path: string) => (path === "/" ? "story" : path.startsWith("/notes/") ? "ink" : "lilac");

const tones: Record<string, string> = {
  story: "tone-lilac",
  lilac: "tone-lilac",
  ink: "tone-ink",
  paper: "tone-paper",
};

export default function Nav() {
  const pathname = usePathname();
  // Remounting per page resets the tone, the label and the menu together.
  return <Header key={pathname} pathname={pathname} />;
}

function Header({ pathname }: { pathname: string }) {
  const onHome = pathname === "/";
  // Links back to the homepage from a detail page go "back".
  const back = onHome ? undefined : ["nav-back"];

  const [open, setOpen] = useState(false);
  const [tone, setTone] = useState(openingTone(pathname));
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const button = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);

  // Match whichever section is behind the header, and note the current section.
  useEffect(() => {
    const sections = [...document.querySelectorAll<HTMLElement>("[data-tone]:not(.site-header)")];
    const anchors = [...sectionIds, "contact"].map((id) => document.getElementById(id)).filter((el) => el !== null);
    let raf = 0;
    const update = () => {
      raf = 0;
      // Just below the header, which is where in-page links bring a section to.
      const line = (header.current?.offsetHeight ?? 0) + 2;
      const under = sections.findLast((el) => {
        const r = el.getBoundingClientRect();
        // An element without a box (display: contents) has no position to test.
        return r.height > 0 && r.top <= line;
      });
      if (under) setTone(under.dataset.tone!);
      setScrolled(window.scrollY > 160);
      if (onHome) {
        const line = window.innerHeight * 0.4;
        // Page order, not menu order.
        const reached = anchors
          .map((el) => ({ id: el.id, top: el.getBoundingClientRect().top }))
          .filter((a) => a.top < line)
          .sort((a, b) => b.top - a.top)[0];
        setActive(reached?.id ?? null);
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [onHome]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    // The menu only exists below the wide layout.
    const wide = window.matchMedia("(min-width: 64rem)");
    const onWide = () => setOpen(false);
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  const showName = !onHome || scrolled;

  return (
    <header
      ref={header}
      data-tone={tone}
      style={{ viewTransitionName: "site-header" }}
      className={`site-header ${tones[tone] ?? "tone-paper"}`}
      // Tabbing out of the open menu closes it, so focus is never behind it.
      onBlur={(e) => {
        if (open && e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <div className="wrap">
        <nav
          aria-label="Main"
          className="flex h-(--header-h) items-center justify-between gap-4 border-b border-line-strong lg:grid lg:grid-cols-[minmax(0,321fr)_minmax(0,434fr)_minmax(0,361fr)] lg:gap-[2.9vw]"
        >
          <div className="flex min-w-0 items-center gap-3 lg:gap-5">
            <Link href="/" transitionTypes={back} aria-label={`${site.shortName}, home`} className="-m-1.5 shrink-0 p-1.5">
              <Mark className="spin-with-page size-7 lg:size-8" />
            </Link>
            {showName || !availability ? (
              <Link
                href="/"
                transitionTypes={back}
                tabIndex={-1}
                aria-hidden
                className="font-display text-base font-bold tracking-tight whitespace-nowrap lg:text-xl"
              >
                {site.shortName}
              </Link>
            ) : (
              <p className="text-sm font-semibold leading-tight lg:font-mono lg:text-xs lg:font-normal lg:uppercase">
                <span className="hidden xl:inline">{city} / </span>
                {availability}
              </p>
            )}
          </div>

          <ul className="hidden items-center gap-8 lg:flex xl:gap-11">
            {nav.map((item, i) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  transitionTypes={back}
                  aria-current={active === sectionIds[i] ? "true" : undefined}
                  className="nav-link block py-2 font-semibold"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex shrink-0 items-center gap-5 lg:justify-end lg:gap-9">
            {site.cv && (
              <a href={site.cv} className="link !gap-2 lg:!gap-3">
                <span>
                  <span className="hidden lg:inline">View </span>CV
                </span>
                <ArrowUpRight className="size-4" />
              </a>
            )}
            <Link
              href="/#contact"
              transitionTypes={back}
              data-magnet
              className="pill hidden items-center gap-2.5 rounded-full bg-fg px-5 py-3 font-semibold text-bg lg:inline-flex"
            >
              Contact <ArrowUpRight className="size-4" />
            </Link>
            <button
              ref={button}
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="menu-button -mr-2 min-h-11 px-2 font-semibold lg:hidden"
            >
              {open ? "Close" : "Menu"}
            </button>
          </div>
        </nav>
      </div>
      <span aria-hidden className="page-progress" />

      <div
        id="mobile-menu"
        hidden={!open}
        className="tone-ink absolute inset-x-0 top-full h-[calc(100dvh-var(--header-h))] overflow-y-auto lg:hidden"
      >
        <div className="wrap flex min-h-full flex-col justify-between gap-10 py-8">
          <ul>
            {[...nav, ...secondaryNav, { label: "Contact", href: "/#contact" }].map((item, i) => (
              <li key={item.href} style={nth(i)} className="menu-item border-b border-line">
                <Link
                  href={item.href}
                  transitionTypes={back}
                  onClick={() => setOpen(false)}
                  className="display flex items-center justify-between py-4 text-3xl"
                >
                  {item.label}
                  <ArrowUpRight className="size-6 text-accent" />
                </Link>
              </li>
            ))}
          </ul>
          <p className="label text-muted">
            {site.location} / {site.availability}
          </p>
        </div>
      </div>
    </header>
  );
}
