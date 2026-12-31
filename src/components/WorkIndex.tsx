"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { WorkItem } from "@/data/home";
import { ArrowUpRight } from "./Icons";
import Stage, { HoldButton } from "./Stage";
import { Label, nth, ProjectTitle } from "./ui";

// The project index. Every row is a plain link to its case study. On wide
// screens a preview sits beside the list and follows the pointer or keyboard
// focus; all previews share one grid cell, so nothing moves when it changes.
// The lilac bar slides between rows, and each preview is wiped in from the
// direction the bar came from. Items with a `stage` play a live opening instead
// of showing a picture.
export default function WorkIndex({ items, initial, start }: { items: WorkItem[]; initial: string; start: number }) {
  const [active, setActive] = useState(items.some((i) => i.slug === initial) ? initial : items[0]?.slug);
  const [last, setLast] = useState<{ slug: string; from: "above" | "below" } | null>(null);
  const list = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const shots = useRef<HTMLDivElement>(null);
  const [held, setHeld] = useState(false);
  const [touched, setTouched] = useState(false);

  const show = (slug: string) => {
    setTouched(true);
    if (slug === active) return;
    const at = (s: string) => items.findIndex((i) => i.slug === s);
    setLast({ slug: active, from: at(slug) > at(active) ? "below" : "above" });
    setActive(slug);
  };

  // Put the bar behind the active row, now and whenever the list changes size.
  useEffect(() => {
    const box = list.current;
    const mark = bar.current;
    if (!box || !mark) return;
    const place = () => {
      const row = box.querySelector<HTMLElement>("[data-active] > a");
      if (!row) return;
      mark.style.translate = `0 ${row.offsetTop + row.parentElement!.offsetTop}px`;
      mark.style.height = `${row.offsetHeight}px`;
      box.dataset.live = "";
    };
    place();
    const ro = new ResizeObserver(place);
    ro.observe(box);
    return () => ro.disconnect();
  }, [active]);

  // The list introduces itself: once the first opening has played, the bar steps
  // down to the next one. Once only, and not after someone has taken over.
  const after = items[items.findIndex((i) => i.slug === initial) + 1];
  const next = !touched && !held && active === initial && after?.stage ? after.slug : null;
  useEffect(() => {
    const el = shots.current;
    if (!next || !el || !document.documentElement.classList.contains("motion")) return;
    let timer = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        clearTimeout(timer);
        if (e.intersectionRatio < 0.6) return;
        timer = window.setTimeout(() => {
          setLast({ slug: initial, from: "below" });
          setActive(next);
        }, 9000);
      },
      { threshold: [0, 0.6] },
    );
    io.observe(el);
    return () => {
      clearTimeout(timer);
      io.disconnect();
    };
  }, [next, initial]);

  return (
    <div className="grid lg:grid-cols-[minmax(0,574fr)_minmax(0,675fr)] lg:gap-10">
      <div ref={list} className="work-list relative isolate">
        <span ref={bar} aria-hidden className="work-bar" />
        <ol start={start} className="border-b border-line-strong">
          {items.map((item, i) => (
            <li
              key={item.slug}
              data-in="step"
              data-active={active === item.slug ? "" : undefined}
              style={nth(i)}
              className={`rule ${i ? "" : "before:hidden"}`}
            >
              <Link
                href={`/work/${item.slug}`}
                transitionTypes={["nav-forward"]}
                onPointerEnter={(e) => e.pointerType === "mouse" && show(item.slug)}
                onFocus={() => show(item.slug)}
                className={`work-row grid grid-cols-[2.25rem_1fr_auto] gap-x-1 py-5 lg:grid-cols-[4.5rem_1fr_auto] lg:gap-x-0 lg:px-4 lg:py-[1.35rem] ${
                  active === item.slug ? "row-active" : ""
                }`}
              >
                <span className="label pt-1 text-accent">{String(start + i).padStart(2, "0")}</span>
                <span className="block">
                  <ProjectTitle slug={item.slug} className="display text-2xl lg:text-[1.8rem]">
                    {item.title}
                  </ProjectTitle>
                  {item.question && <span className="mt-2 block text-muted lg:hidden">{item.question}</span>}
                  <span className="label mt-3 flex flex-wrap gap-x-3 text-xs text-muted">
                    {item.meta.map((m, n) => (
                      <span key={m} className="flex gap-x-3">
                        {n > 0 && <span aria-hidden>/</span>}
                        {m}
                      </span>
                    ))}
                  </span>
                </span>
                <ArrowUpRight className="size-6 self-center" />
              </Link>
              {item.inline && (
                <div className="pb-6 lg:hidden">
                  <div className="relative">
                    <Link
                      href={`/work/${item.slug}`}
                      transitionTypes={["nav-forward"]}
                      aria-label={`${item.title}, case study`}
                      className="block"
                    >
                      {item.stage ? (
                        <Stage name={item.stage} held={held} />
                      ) : (
                        item.preview && (
                          <Image
                            src={item.preview.src}
                            alt=""
                            width={item.preview.width}
                            height={item.preview.height}
                            sizes="100vw"
                            className="h-auto w-full"
                          />
                        )
                      )}
                    </Link>
                    {item.stage && <HoldButton name={item.stage} held={held} onChange={setHeld} />}
                  </div>
                  <p className="mt-3">{item.caption}</p>
                </div>
              )}
            </li>
          ))}
        </ol>
      </div>

      <div data-in="wipe" className="hidden lg:block">
        <div ref={shots} className="grid pt-5 lg:sticky lg:top-(--header-h)">
          {items.map((item) => (
            <div
              key={item.slug}
              // The outgoing preview stays painted underneath while the next covers it.
              inert={active !== item.slug}
              data-from={active === item.slug ? last?.from : undefined}
              className={`preview relative col-start-1 row-start-1 self-start ${
                active === item.slug ? "preview-on" : last?.slug === item.slug ? "preview-last" : "invisible"
              }`}
            >
              <Link href={`/work/${item.slug}`} transitionTypes={["nav-forward"]} className="block">
                <span
                  className="preview-shot relative block aspect-[675/387] overflow-hidden bg-ink"
                  style={{ background: item.preview?.backdrop }}
                >
                  {item.stage ? (
                    <Stage name={item.stage} active={active === item.slug} held={held} />
                  ) : item.preview ? (
                    <Image
                      src={item.preview.src}
                      alt={item.preview.alt}
                      fill
                      sizes="(min-width: 1024px) 52vw, 1px"
                      className={item.preview.fit === "contain" ? "object-contain p-4" : "object-cover object-top"}
                    />
                  ) : (
                    <span className="display absolute inset-0 flex items-end p-8 text-5xl text-lilac text-balance">
                      {item.question ?? item.title}
                    </span>
                  )}
                </span>
                <span className="preview-words block">
                  <Label parts={item.label} className="mt-6 text-accent" />
                  <span className="mt-3 block max-w-[38rem] text-xl leading-snug xl:text-2xl xl:leading-snug">{item.caption}</span>
                </span>
              </Link>
              {item.stage && (
                <div className="pointer-events-none absolute inset-x-0 top-0 aspect-[675/387] *:pointer-events-auto">
                  <HoldButton name={item.stage} held={held} onChange={setHeld} />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
