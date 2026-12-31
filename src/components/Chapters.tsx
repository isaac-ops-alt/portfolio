import type { Chapter, ChapterBlock } from "@/data/work";
import { ArrowLink, nth, Rise } from "./ui";

// Long-form case-study chapters: heading in the margin, evidence in the column.
export default function Chapters({ chapters }: { chapters: Chapter[] }) {
  return chapters.map((c) => (
    <section
      key={c.id}
      id={c.id}
      aria-labelledby={`${c.id}-title`}
      data-tone={c.tone ?? "paper"}
      className={c.tone === "ink" ? "tone-ink widen" : "tone-paper"}
    >
      <div className="wrap">
        <div
          className={`grid gap-x-10 gap-y-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)] ${
            c.tone === "ink" ? "py-20 lg:py-28" : "border-t border-line-strong py-14 lg:py-20"
          }`}
        >
          <div className="lg:sticky lg:top-32 lg:self-start">
            <h2 id={`${c.id}-title`} data-in className="display max-w-md text-4xl leading-[1.04] text-balance xl:text-5xl xl:leading-[1.04]">
              <Rise text={c.title} />
            </h2>
            {c.facts && (
              <dl data-in="group" className="mt-8 max-w-sm space-y-4">
                {c.facts.map((f, i) => (
                  <div key={f.label} style={nth(i)}>
                    <dt className="label text-accent">{f.label}</dt>
                    <dd className="mt-1 tabular-nums" data-count={/^[\d,]+$/.test(f.value) ? "" : undefined}>
                      {f.value}
                    </dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
          <div className="min-w-0 space-y-7 text-lg leading-relaxed">
            {c.intro && (
              <p data-in="up" className="max-w-[40rem] text-xl leading-snug sm:text-2xl sm:leading-snug">
                {c.intro}
              </p>
            )}
            {c.blocks.map((b, i) => (
              <Block key={i} block={b} />
            ))}
            {c.link && (
              <p>
                <ArrowLink href={c.link.href} className="text-accent">
                  {c.link.label}
                </ArrowLink>
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  ));
}

function Block({ block: b }: { block: ChapterBlock }) {
  switch (b.type) {
    case "p":
      return (
        <p data-in="up" className="max-w-[40rem]">
          {b.text}
        </p>
      );

    case "list":
      return (
        <div className="max-w-[40rem]">
          {b.title && <h3 className="font-semibold">{b.title}</h3>}
          <ul data-in="group" className="mt-3 list-disc space-y-2 pl-5 marker:text-accent">
            {b.items.map((item, i) => (
              <li key={item} style={nth(i)}>
                {item}
              </li>
            ))}
          </ul>
        </div>
      );

    case "specs":
      return (
        <div data-in="group" className="grid gap-x-10 sm:grid-cols-2">
          {b.groups.map((g, i) => (
            <div key={g.title} style={nth(i)} className="border-t border-line py-5">
              <h3 className="font-semibold">{g.title}</h3>
              <ul className="mt-2 text-base text-muted">
                {g.items.map((item) => (
                  <li key={item} className="py-0.5">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      );

    case "table":
      return (
        // Focusable so keyboard users can scroll it sideways on a narrow screen.
        <div role="region" aria-label={b.caption} tabIndex={0} className="overflow-x-auto">
          <table className="w-full min-w-[38rem] border-collapse text-left text-base">
            <caption className="label pb-4 text-left text-accent">{b.caption}</caption>
            <thead>
              <tr className="border-y border-line-strong">
                {b.head.map((h) => (
                  <th key={h} scope="col" className="py-3 pr-5 font-semibold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody data-in="group">
              {b.rows.map((row, r) => (
                <tr key={row[0]} style={nth(r)} className="border-b border-line align-top">
                  <th scope="row" className="py-3.5 pr-5 font-medium">
                    {row[0]}
                  </th>
                  {row.slice(1).map((cell, i) => (
                    <td key={i} className="py-3.5 pr-5 text-muted tabular-nums">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );

    case "timeline":
      return (
        <div>
          <h3 className="label text-accent">{b.label}</h3>
          <ol className="mt-4 border-b border-line">
            {b.steps.map((s) => (
              <li key={s.mark} data-in="step" className="rule grid gap-x-6 gap-y-1 py-5 sm:grid-cols-[7rem_1fr]">
                <span className="label step-mark pt-1">{s.mark}</span>
                <div className="max-w-[34rem]">
                  <h4 className="font-display text-xl font-bold tracking-tight">{s.title}</h4>
                  <p className="mt-1.5 text-base leading-relaxed sm:text-lg">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      );

    case "callout":
      return (
        <div data-in="up" className="max-w-[40rem] border border-line-strong p-5 sm:p-6">
          <h3 className="label text-accent">{b.label}</h3>
          <p className="mt-2">{b.text}</p>
        </div>
      );
  }
}
