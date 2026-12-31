import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Chapters from "@/components/Chapters";
import { ArrowLeft } from "@/components/Icons";
import LabVideo from "@/components/LabVideo";
import { StageBand } from "@/components/Stage";
import NextProject from "@/components/NextProject";
import SocDiagram from "@/components/SocDiagram";
import { ArrowLink, Label, nth, PageTransition, ProjectTitle, Rise } from "@/components/ui";
import { getProject, projects, type ClientProject, type Project } from "@/data/work";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(props: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const project = getProject(slug);
  if (!project) return {};
  const title = project.seo?.title ?? project.title;
  const description = project.seo?.description ?? project.summary;
  return {
    // A custom title is complete as written; others get the site name appended.
    title: project.seo ? { absolute: title } : title,
    description,
    alternates: { canonical: `/work/${project.slug}` },
    // A page-level openGraph replaces the layout's, so the shared card is named again.
    openGraph: {
      type: "article",
      url: `/work/${project.slug}`,
      title,
      description,
      images: ["/opengraph-image"],
    },
  };
}

const diagrams = { "soc-lab": SocDiagram };

export default async function CaseStudy(props: PageProps<"/work/[slug]">) {
  const { slug } = await props.params;
  const project = getProject(slug);
  if (!project) notFound();

  const i = projects.indexOf(project);
  const next = projects[(i + 1) % projects.length];
  const Diagram = project.diagram && diagrams[project.diagram];
  const { opening } = project;

  return (
    <PageTransition>
      <article>
        <header data-tone="lilac" className="tone-lilac">
          <div className="page-head wrap pb-14 pt-6 lg:pb-20 lg:pt-10">
            <Link href="/#work" transitionTypes={["nav-back"]} className="link">
              <ArrowLeft className="size-5" />
              <span>All work</span>
            </Link>
            <h1 className="mt-8 lg:mt-12">
              <ProjectTitle
                slug={project.slug}
                className="display max-w-[16ch] text-[clamp(2.6rem,8.4vw,7.5rem)] leading-[0.95] text-balance"
              >
                {project.title}
              </ProjectTitle>
            </h1>
            <Label
              parts={[project.category, project.status, project.period].filter(Boolean)}
              className="mt-8 border-t border-line-strong pt-5"
            />
            <div className="mt-8 grid gap-x-10 gap-y-6 lg:grid-cols-[minmax(0,8fr)_minmax(0,5fr)]">
              <p className="max-w-[44rem] text-xl leading-snug sm:text-2xl sm:leading-snug">{project.summary}</p>
              <ul aria-label="Tools and topics" className="label flex flex-wrap content-start gap-x-5 gap-y-1.5">
                {project.tags.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
            {project.links && project.links.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-x-8">
                {project.links.map((l) => (
                  <ArrowLink key={l.href} href={l.href}>
                    {l.label}
                  </ArrowLink>
                ))}
              </div>
            )}
          </div>
        </header>

        {project.stage && <StageBand name={project.stage} />}

        <div data-tone="paper" className="tone-paper">
          <div className="wrap">
            {opening && (
              <section aria-labelledby="question" className="grid gap-x-10 gap-y-6 py-16 lg:grid-cols-2 lg:py-24">
                <h2 id="question" data-in className="display text-4xl leading-[1.04] text-balance sm:text-6xl sm:leading-[1.04]">
                  <Rise text={opening.question} />
                </h2>
                <div data-in="up" className="lg:pt-2">
                  <p className="max-w-[38rem] text-xl leading-relaxed">{opening.answer}</p>
                  <p className="mt-6 max-w-[38rem] border-t border-line pt-4 text-muted">{opening.setting}</p>
                </div>
              </section>
            )}

            {project.video && (
              <section aria-label="Explainer video" data-in="up" className="pb-16 lg:pb-24">
                <LabVideo video={project.video} />
              </section>
            )}

            {project.metrics && (
              <section aria-label="The project in numbers" className="border-t border-line-strong pb-16 pt-6 lg:pb-24">
                <dl data-in="group" className="grid grid-cols-2 gap-x-10 gap-y-10 lg:grid-cols-4">
                  {project.metrics.map((m, i) => (
                    <div key={m.label} style={nth(i)} className="flex flex-col-reverse justify-end">
                      <dt className="mt-3 max-w-[15rem] leading-snug text-muted">{m.label}</dt>
                      <dd data-count className="display text-[clamp(2.75rem,6vw,5.5rem)] whitespace-nowrap tabular-nums">
                        {m.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </section>
            )}

            {Diagram && (
              <section aria-label="Architecture diagram" className="pb-16 lg:pb-24">
                <Diagram />
              </section>
            )}

            {project.cover && (
              <figure className="pb-16 lg:pb-24">
                <div data-in="wipe">
                  <Image
                    src={project.cover.src}
                    alt={project.cover.alt}
                    width={project.cover.width}
                    height={project.cover.height}
                    sizes="(min-width: 1600px) 1472px, 94vw"
                    className="h-auto w-full"
                  />
                </div>
                <figcaption className="mt-4 text-muted">{project.cover.caption}</figcaption>
              </figure>
            )}

            <Split id="overview" title="Overview">
              <dl>
                {project.overview.map((o) => (
                  <div
                    key={o.label}
                    data-in="step"
                    className="rule grid gap-x-6 gap-y-1 py-4 first:pt-0 first:before:hidden sm:grid-cols-[11rem_1fr]"
                  >
                    <dt className="font-semibold">{o.label}</dt>
                    <dd className="leading-relaxed text-muted">{o.value}</dd>
                  </div>
                ))}
              </dl>
            </Split>
          </div>
        </div>

        {project.chapters && <Chapters chapters={project.chapters} />}

        {(project.methodology.length > 0 || project.evidence.length > 0) && (
          <div data-tone="paper" className="tone-paper">
            <div className="wrap">
              {project.methodology.length > 0 && (
                <Split id="method" title={project.methodologyTitle ?? "Methodology"}>
                  <ol>
                    {project.methodology.map((s, n) => (
                      <li key={s.title} data-in="step" className="rule grid grid-cols-[3rem_1fr] py-5 first:pt-0 first:before:hidden">
                        <span className="label pt-1 text-accent">{String(n + 1).padStart(2, "0")}</span>
                        <div className="max-w-[38rem]">
                          <h3 className="font-display text-xl font-bold tracking-tight">{s.title}</h3>
                          <p className="mt-1.5 text-lg leading-relaxed text-muted">{s.body}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </Split>
              )}
              {project.evidence.length > 0 && <Evidence items={project.evidence} />}
            </div>
          </div>
        )}

        {project.clients && project.clients.length > 0 && <ClientWork clients={project.clients} />}

        <div data-tone="paper" className="tone-paper">
          <div className="wrap pb-20">
            {project.sections.map((s) => (
              <Split key={s.title} title={s.title}>
                <ul className="space-y-4">
                  {s.items.map((item) => (
                    <li
                      key={item}
                      data-in="step"
                      className="rule max-w-[40rem] pt-4 text-lg leading-relaxed first:pt-0 first:before:hidden"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </Split>
            ))}
            <NextProject slug={next.slug} title={next.title} />
          </div>
        </div>
      </article>
    </PageTransition>
  );
}

// Section heading in the margin, content in the column.
function Split({ id, title, children }: { id?: string; title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-x-10 gap-y-8 border-t border-line-strong py-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)] lg:py-20">
      <h2 id={id} data-in className="display max-w-md text-3xl leading-[1.05] text-balance lg:text-4xl lg:leading-[1.05]">
        <Rise text={title} />
      </h2>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

function Evidence({ items }: { items: Project["evidence"] }) {
  return (
    <section aria-labelledby="evidence" className="border-t border-line-strong py-14 lg:py-20">
      <h2 id="evidence" data-in className="display text-3xl lg:text-4xl">
        <Rise text="Evidence" />
      </h2>
      <div className="mt-10 grid gap-x-10 gap-y-12 md:grid-cols-2">
        {items.map((e, i) => (
          <figure key={e.src}>
            <div data-in="wipe" style={nth(i % 2)}>
              <Image
                src={e.src}
                alt={e.caption}
                width={e.width}
                height={e.height}
                sizes="(min-width: 768px) 46vw, 94vw"
                className="h-auto w-full border border-line"
              />
            </div>
            <figcaption className="mt-3 max-w-[38rem] text-muted">{e.caption}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

// Live client sites, each shown on desktop and phone. Descriptions come from the
// live site and its source; the brief is the business need, not a metric.
function ClientWork({ clients }: { clients: ClientProject[] }) {
  return (
    <section aria-labelledby="clients" data-tone="paper" className="tone-paper">
      <div className="wrap">
        <div className="border-t border-line-strong pb-8 pt-14 lg:pt-20">
          <h2 id="clients" data-in className="display text-4xl sm:text-6xl">
            <Rise text="Client work" />
          </h2>
          <p className="mt-5 max-w-2xl text-xl leading-relaxed text-muted">
            Sites built through Orvexa Labs: what each business needed, and what I built.
          </p>
        </div>
        <ol>
          {clients.map((c) => (
            <li key={c.name} className="grid gap-x-10 gap-y-8 border-t border-line py-12 lg:grid-cols-[minmax(0,8fr)_minmax(0,5fr)] lg:py-16">
              <div className="grid grid-cols-[1fr_22%] items-end gap-3 self-start sm:gap-5">
                <div data-in="wipe">
                  <Image
                    src={c.desktop.src}
                    alt={c.desktop.alt}
                    width={c.desktop.width}
                    height={c.desktop.height}
                    sizes="(min-width: 1024px) 46vw, 74vw"
                    className="h-auto w-full"
                  />
                </div>
                <div data-in="wipe" style={nth(3)} className="float">
                  <Image
                    src={c.phone.src}
                    alt={c.phone.alt}
                    width={c.phone.width}
                    height={c.phone.height}
                    sizes="(min-width: 1024px) 14vw, 20vw"
                    className="h-auto w-full"
                  />
                </div>
              </div>
              <div data-in="up">
                <Label parts={[c.sector, c.location]} className="text-accent" />
                <h3 className="display mt-3 text-3xl">{c.name}</h3>
                <p className="mt-4 text-lg leading-relaxed">{c.brief}</p>
                <h4 className="mt-7 font-semibold">What I built</h4>
                <ul className="mt-2 list-disc space-y-2 pl-5 leading-relaxed text-muted marker:text-accent">
                  {c.built.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                <p className="label mt-6 text-muted">{c.tech.join(", ")}</p>
                <ArrowLink href={c.url} className="mt-3 text-accent">
                  Visit {c.name}
                </ArrowLink>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
