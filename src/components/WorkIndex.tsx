"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { WorkItem } from "@/data/home";
import { ArrowUpRight } from "./Icons";
import { Label, ProjectTitle } from "./ui";

// The project index. Every row is a plain link to its case study. On wide
// screens a preview sits beside the list and follows the pointer or keyboard
// focus; all previews share one grid cell, so nothing moves when it changes.
export default function WorkIndex({ items, initial, start }: { items: WorkItem[]; initial: string; start: number }) {
  const [active, setActive] = useState(items.some((i) => i.slug === initial) ? initial : items[0]?.slug);

  return (
    <div className="grid lg:grid-cols-[minmax(0,574fr)_minmax(0,675fr)] lg:gap-10">
      <ol start={start} className="border-b border-line-strong">
        {items.map((item, i) => (
          <li key={item.slug} className={i ? "border-t border-line" : ""}>
            <Link
              href={`/work/${item.slug}`}
              transitionTypes={["nav-forward"]}
              onPointerEnter={(e) => e.pointerType === "mouse" && setActive(item.slug)}
              onFocus={() => setActive(item.slug)}
              className={`grid grid-cols-[2.25rem_1fr_auto] gap-x-1 py-5 lg:grid-cols-[4.5rem_1fr_auto] lg:gap-x-0 lg:px-4 lg:py-[1.35rem] ${
                active === item.slug ? "row-active" : ""
              }`}
            >
              <span className="label pt-1 text-accent">{String(start + i).padStart(2, "0")}</span>
              <span className="block">
                <ProjectTitle slug={item.slug} className="display w-fit text-2xl lg:text-[1.8rem]">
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
            {item.inline && item.preview && (
              <Link href={`/work/${item.slug}`} transitionTypes={["nav-forward"]} className="block pb-6 lg:hidden">
                <Image
                  src={item.preview.src}
                  alt={item.preview.alt}
                  width={item.preview.width}
                  height={item.preview.height}
                  sizes="100vw"
                  className="h-auto w-full"
                />
                <span className="mt-3 block">{item.caption}</span>
              </Link>
            )}
          </li>
        ))}
      </ol>

      <div className="hidden pt-5 lg:grid">
        {items.map((item) => (
          <Link
            key={item.slug}
            href={`/work/${item.slug}`}
            transitionTypes={["nav-forward"]}
            className={`col-start-1 row-start-1 self-start ${active === item.slug ? "" : "invisible"}`}
          >
            <span
              className="relative block aspect-[675/387] overflow-hidden bg-ink"
              style={{ background: item.preview?.backdrop }}
            >
              {item.preview ? (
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
            <Label parts={item.label} className="mt-6 text-accent" />
            <span className="mt-3 block max-w-[38rem] text-xl leading-snug xl:text-2xl xl:leading-snug">{item.caption}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
