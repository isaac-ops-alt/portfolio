import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "@/components/Icons";
import { Container, PageTransition } from "@/components/ui";
import { getNote, notes, readingTime } from "@/data/notes";
import { site } from "@/data/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return notes.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata(props: PageProps<"/notes/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const note = getNote(slug);
  if (!note) return {};
  return {
    title: note.title,
    description: note.summary,
    alternates: { canonical: `/notes/${note.slug}` },
    openGraph: {
      type: "article",
      url: `/notes/${note.slug}`,
      title: note.title,
      description: note.summary,
      publishedTime: note.dateTime,
      // A page-level openGraph replaces the layout's, so the shared card is named again.
      images: ["/opengraph-image"],
    },
  };
}

// Delay for a step of the header's load sequence.
const at = (ms: number) => ({ ["--d" as string]: `${ms}ms` });

export default async function NotePage(props: PageProps<"/notes/[slug]">) {
  const { slug } = await props.params;
  const note = getNote(slug);
  if (!note) notFound();

  const article = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: note.title,
    description: note.summary,
    datePublished: note.dateTime,
    url: `${site.url}/notes/${note.slug}`,
    author: { "@type": "Person", name: site.name, url: site.url },
  };

  return (
    <PageTransition>
      <article className="pb-24 pt-32 md:pt-40">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(article).replace(/</g, "\\u003c") }}
        />
        <Container className="max-w-3xl">
          <Link
            href="/#notes"
            transitionTypes={["nav-back"]}
            style={at(0)}
            className="intro group inline-flex items-center gap-2 font-mono text-sm text-muted transition-colors hover:text-fg"
          >
            <ArrowLeft className="size-4 transition-transform duration-500 ease-expo group-hover:-translate-x-1" /> All
            notes
          </Link>

          <header className="mt-10 border-b border-line pb-10">
            <p style={at(120)} className="intro font-mono text-xs uppercase tracking-[0.2em] text-accent-soft">
              <time dateTime={note.dateTime}>{note.date}</time>
              <span className="text-muted"> · {readingTime(note)}</span>
            </p>
            <h1
              style={at(200)}
              className="intro mt-5 font-display text-4xl font-bold leading-[1.05] tracking-tight text-balance sm:text-5xl"
            >
              {note.title}
            </h1>
            <p style={at(300)} className="intro mt-6 text-lg leading-relaxed text-muted sm:text-xl">
              {note.summary}
            </p>
          </header>

          <div style={at(400)} className="intro pt-10">
            {note.body.map((block, i) => {
              if (block.type === "h")
                return (
                  <h2 key={i} className="mb-4 mt-12 font-display text-2xl font-semibold tracking-tight">
                    {block.text}
                  </h2>
                );
              if (block.type === "list")
                return (
                  <ul key={i} className="my-6 space-y-3">
                    {block.items.map((item) => (
                      <li key={item} className="flex gap-4 leading-relaxed text-fg/80">
                        <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                        {item}
                      </li>
                    ))}
                  </ul>
                );
              return (
                <p key={i} className="my-5 text-lg leading-relaxed text-fg/85">
                  {block.text}
                </p>
              );
            })}
          </div>

          {note.related.length > 0 && (
            <aside aria-labelledby="related" className="mt-16 border-t border-line pt-10">
              <h2 id="related" className="mb-5 font-mono text-xs uppercase tracking-[0.2em] text-muted">
                Related work
              </h2>
              <ul className="grid gap-3 sm:grid-cols-2">
                {note.related.map((r) => (
                  <li key={r.href}>
                    <Link
                      href={r.href}
                      transitionTypes={["nav-forward"]}
                      data-spotlight
                      className="spotlight-card group flex h-full items-center justify-between gap-4 rounded-2xl border border-line bg-surface p-5 transition-colors duration-300 hover:border-line-strong hover:bg-surface-2"
                    >
                      <span className="font-medium leading-snug">{r.label}</span>
                      <ArrowRight className="size-4 shrink-0 transition-transform duration-500 ease-expo group-hover:translate-x-1" />
                    </Link>
                  </li>
                ))}
              </ul>
            </aside>
          )}
        </Container>
      </article>
    </PageTransition>
  );
}
