import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "@/components/Icons";
import { Label, nth, PageTransition, Rise } from "@/components/ui";
import { fieldNumber, getNote, notes, readingTime } from "@/data/notes";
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
      <article>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(article).replace(/</g, "\\u003c") }}
        />
        <header data-tone="ink" className="tone-ink">
          <div className="page-head wrap pb-14 pt-6 lg:pb-20 lg:pt-10">
            <Link href="/#notes" transitionTypes={["nav-back"]} className="link">
              <ArrowLeft className="size-5" />
              <span>All notes</span>
            </Link>
            <h1 className="display mt-8 max-w-[20ch] text-[clamp(2.4rem,6.4vw,5.75rem)] text-balance lg:mt-12">{note.title}</h1>
            <Label
              parts={[
                `Field note ${fieldNumber(note)}`,
                <time key="date" dateTime={note.dateTime}>
                  {note.date}
                </time>,
                readingTime(note),
              ]}
              className="mt-8 border-t border-line pt-5 text-accent"
            />
            <p className="mt-6 max-w-[44rem] text-xl leading-snug sm:text-2xl sm:leading-snug">{note.summary}</p>
          </div>
        </header>

        <div data-tone="paper" className="tone-paper">
          <div className="wrap py-14 lg:py-20">
            <div className="mx-auto max-w-[42rem]">
              {note.body.map((block, i) => {
                if (block.type === "h")
                  return (
                    <h2 key={i} data-in className="display mb-4 mt-14 text-3xl leading-tight">
                      <Rise text={block.text} />
                    </h2>
                  );
                if (block.type === "list")
                  return (
                    <ul key={i} data-in="group" className="my-6 list-disc space-y-2.5 pl-5 text-lg leading-relaxed marker:text-accent">
                      {block.items.map((item, n) => (
                        <li key={item} style={nth(n)}>
                          {item}
                        </li>
                      ))}
                    </ul>
                  );
                return (
                  <p key={i} className="my-6 text-lg leading-[1.7] first:mt-0">
                    {block.text}
                  </p>
                );
              })}

              {note.related.length > 0 && (
                <aside aria-labelledby="related" className="mt-16">
                  <h2 id="related" className="text-lg font-semibold">
                    Related work
                  </h2>
                  <ul className="mt-4 border-b border-line-strong">
                    {note.related.map((r) => (
                      <li key={r.href} className="border-t border-line-strong">
                        <Link
                          href={r.href}
                          transitionTypes={["nav-forward"]}
                          className="flex items-center justify-between gap-6 py-5 text-lg font-semibold text-accent hover:underline"
                        >
                          {r.label}
                          <ArrowUpRight className="size-5 shrink-0" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </aside>
              )}
            </div>
          </div>
        </div>
      </article>
    </PageTransition>
  );
}
