"use client";

import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef } from "react";

// The one script behind the page's movement. It does three small jobs:
//   [data-in]      marks an element with data-seen the first time it is reached
//   [data-count]   counts a figure up to its real value
//   [data-magnet]  leans a button towards a mouse
// How things move lives in globals.css, under `.motion`. That class is set in
// the document head, and only when the reader hasn't asked for less motion; if
// this script never runs, the head removes it again and everything shows.
export default function Motion() {
  const pathname = usePathname();
  const first = useRef(true);

  // A layout effect, so a page arrived at by link is settled before the view
  // transition takes its picture.
  useLayoutEffect(() => {
    const root = document.documentElement;
    root.dataset.motionReady = "";
    if (!root.classList.contains("motion")) return;

    const targets = [...document.querySelectorAll<HTMLElement>("[data-in]:not([data-seen])")];

    // Arriving by link, the page change is the entrance: what is already on
    // screen doesn't make a second one.
    if (!first.current) {
      root.classList.add("settle");
      for (const el of targets) {
        if (el.getBoundingClientRect().top < window.innerHeight) el.dataset.seen = "";
      }
      requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove("settle")));
    }
    first.current = false;

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          // Anything above the window counts too, so jumping down the page
          // never leaves a gap behind.
          if (!e.isIntersecting && e.boundingClientRect.top > 0) continue;
          io.unobserve(e.target);
          const el = e.target as HTMLElement;
          if ("seen" in el.dataset) continue;
          if (el.dataset.in === "wipe") {
            whenLoaded(el, () => (el.dataset.seen = ""));
            continue;
          }
          el.dataset.seen = "";
          if (e.isIntersecting) {
            const figures = el.matches("[data-count]") ? [el] : el.querySelectorAll<HTMLElement>("[data-count]");
            figures.forEach((f, i) => countUp(f, i * 90));
          }
        }
      },
      { rootMargin: "0px 0px -9% 0px" },
    );
    targets.forEach((el) => io.observe(el));

    // Browsers don't lazy-load an image that is fully masked, so the photographs
    // waiting behind a wipe are called for a screen or so before they are due.
    const ahead = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          ahead.unobserve(e.target);
          e.target.querySelectorAll("img").forEach((img) => (img.loading = "eager"));
        }
      },
      { rootMargin: "0px 0px 1000px 0px" },
    );
    targets.filter((el) => el.dataset.in === "wipe").forEach((el) => ahead.observe(el));

    // Something can be pointed at or tabbed to in the last strip of the window,
    // before it counts as reached. It shouldn't answer while still invisible.
    const reveal = (e: Event) => {
      const el = e.target instanceof Element && e.target.closest<HTMLElement>("[data-in]:not([data-seen])");
      if (el) el.dataset.seen = "";
    };
    document.addEventListener("pointerover", reveal, { passive: true });
    document.addEventListener("focusin", reveal);

    return () => {
      io.disconnect();
      ahead.disconnect();
      document.removeEventListener("pointerover", reveal);
      document.removeEventListener("focusin", reveal);
    };
  }, [pathname]);

  useEffect(() => {
    if (!document.documentElement.classList.contains("motion")) return;
    let held: HTMLElement | null = null;
    const release = () => {
      if (held) held.style.translate = "";
      held = null;
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || !(e.target instanceof Element)) return;
      const el = e.target.closest<HTMLElement>("[data-magnet]");
      if (el !== held) release();
      if (!el) return;
      held = el;
      // offsetX/Y would be relative to a child, so measure the button itself.
      const r = el.getBoundingClientRect();
      el.style.translate = `${(e.clientX - r.left - r.width / 2) * 0.18}px ${(e.clientY - r.top - r.height / 2) * 0.28}px`;
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", release);
    return () => {
      release();
      document.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", release);
    };
  }, []);

  return null;
}

// An unmasked frame should have its photograph in it. Waits for the image, but
// not for long: a slow connection gets the frame first.
function whenLoaded(el: HTMLElement, reveal: () => void) {
  const img = el.querySelector("img");
  if (!img || img.complete) return reveal();
  const timer = setTimeout(reveal, 1800);
  const done = () => {
    clearTimeout(timer);
    reveal();
  };
  img.addEventListener("load", done, { once: true });
  img.addEventListener("error", done, { once: true });
}

// Counts the number inside a figure such as "£12.72", "5 min" or "168,373",
// keeping its symbols, decimals and separators.
function countUp(el: HTMLElement, delay: number) {
  const node = el.firstChild;
  if (!(node instanceof Text)) return;
  const final = node.data;
  const match = final.match(/[\d,]*\.?\d+/);
  if (!match) return;
  const [raw] = match;
  const target = Number(raw.replaceAll(",", ""));
  const decimals = raw.split(".")[1]?.length ?? 0;
  const show = (n: number) => {
    const text = raw.includes(",") ? Math.round(n).toLocaleString("en-GB") : n.toFixed(decimals);
    node.data = final.replace(raw, text);
  };
  const duration = Math.min(1600, 700 + Math.log10(target + 1) * 220);
  const start = performance.now() + delay;
  show(0);
  const tick = (now: number) => {
    const t = Math.min(1, Math.max(0, (now - start) / duration));
    if (t < 1) {
      show(target * (1 - (1 - t) ** 4));
      requestAnimationFrame(tick);
    } else {
      node.data = final;
    }
  };
  requestAnimationFrame(tick);
}
