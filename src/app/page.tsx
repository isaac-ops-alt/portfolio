import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Gallery from "@/components/Gallery";
import NetworkCanvas from "@/components/NetworkCanvas";
import { ArrowRight, ArrowUpRight, Download, GitHub, LinkedIn, Mail } from "@/components/Icons";
import {
  Container,
  FeaturedProject,
  PageTransition,
  ProjectCard,
  SectionHeader,
  SplitWords,
  Tag,
} from "@/components/ui";
import { notes, readingTime } from "@/data/notes";
import { education, events, experience, featuredEvent, stack, type Role } from "@/data/profile";
import { contactHref, mailto, site, socials as socialLinks } from "@/data/site";
import { projects } from "@/data/work";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const icons = { LinkedIn, GitHub, Email: Mail } as const;
const socials = socialLinks.map((s) => ({ ...s, Icon: icons[s.label as keyof typeof icons] }));
const external = (href: string) => (href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {});
// Delay for a step of the hero's load sequence.
const at = (ms: number) => ({ ["--d" as string]: `${ms}ms` });

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  alternateName: "Isaac Mvodo",
  url: site.url,
  image: `${site.url}/images/headshot.jpg`,
  jobTitle: "Founder",
  worksFor: { "@type": "Organization", name: "Orvexa Labs", url: site.orvexa },
  address: { "@type": "PostalAddress", addressLocality: "London", addressCountry: "GB" },
  ...(site.email && { email: `mailto:${site.email}` }),
  sameAs: [site.linkedin, site.github, site.orvexa].filter(Boolean),
  knowsAbout: ["Cybersecurity", "Penetration testing", "Network security", "Web development", "Next.js"],
};

export default function Home() {
  return (
    <PageTransition>
      <div>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }}
        />
        <Hero />
        <Work />
        <Experience />
        <Stack />
        <Events />
        <About />
        <Notes />
        <Contact />
      </div>
    </PageTransition>
  );
}

function Hero() {
  return (
    <section className="hero relative flex min-h-svh items-center overflow-hidden pt-16">
      <NetworkCanvas />
      <div
        aria-hidden
        className="orb pointer-events-none absolute left-1/2 top-1/3 -mt-[180px] size-[1000px]"
      />
      <Container className="relative grid items-center gap-12 py-16 md:grid-cols-[1.35fr_0.65fr] md:gap-16">
        <div className="hero-copy">
          <p
            style={at(100)}
            className="intro mb-7 inline-flex items-center gap-2.5 rounded-full border border-emerald-400/25 bg-emerald-400/5 px-3.5 py-1.5 font-mono text-xs uppercase tracking-wider text-emerald-300/90 md:backdrop-blur"
          >
            <span className="beacon" aria-hidden>
              <span />
            </span>
            <span data-scramble data-scramble-delay="300">
              {site.availability}
            </span>
          </p>
          <h1
            style={at(200)}
            className="intro-words font-display text-[clamp(2.4rem,6.2vw,5rem)] font-bold uppercase leading-[0.92] tracking-tight"
          >
            <SplitWords text={site.name} />
          </h1>
          <p
            style={at(560)}
            className="intro mt-5 font-mono text-[11px] uppercase leading-relaxed tracking-[0.18em] text-accent-soft sm:text-xs"
          >
            <span data-scramble data-scramble-delay="650">
              {site.eyebrow}
            </span>
          </p>
          <p
            style={at(680)}
            className="intro mt-7 font-display text-[1.6rem] font-medium leading-[1.18] tracking-tight sm:text-3xl"
          >
            {site.headline.map((line, i) => (
              <span key={line} className={`block ${i === 1 ? "text-accent-soft" : "text-fg"}`}>
                {line}
              </span>
            ))}
          </p>
          <p style={at(780)} className="intro mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            {site.intro}
          </p>

          <div style={at(880)} className="intro mt-9 flex flex-wrap items-center gap-3">
            <Link
              href="/#work"
              data-magnetic
              className="group inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-transparent bg-accent px-5 py-3 font-medium text-white hover:bg-accent-soft hover:text-bg sm:flex-none sm:px-6"
            >
              Explore my work
              <ArrowRight className="size-4 transition-transform duration-500 ease-expo group-hover:translate-x-1" />
            </Link>
            <a
              href={contactHref}
              {...external(contactHref)}
              data-magnetic
              className="group inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-line-strong px-5 py-3 font-medium hover:border-fg sm:flex-none sm:px-6"
            >
              Get in touch
              <ArrowRight className="size-4 transition-transform duration-500 ease-expo group-hover:translate-x-1" />
            </a>
            {site.cv && (
              <a
                href={site.cv}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex w-full items-center justify-center gap-2 py-2 text-sm font-medium text-muted transition-colors hover:text-fg sm:w-auto sm:px-3"
              >
                Download CV
                <Download className="size-4 transition-transform duration-500 ease-expo group-hover:translate-y-0.5" />
              </a>
            )}
          </div>

          <div
            style={at(980)}
            className="intro mt-9 flex flex-col gap-4 font-mono text-xs text-muted sm:flex-row sm:items-center sm:gap-6"
          >
            <p>{site.location}</p>
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {socials.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a href={href} {...external(href)} className="inline-flex items-center gap-1.5 transition-colors hover:text-fg">
                    <Icon className="size-3.5" /> {label}
                  </a>
                </li>
              ))}
              {site.orvexa && (
                <li>
                  <a href={site.orvexa} {...external(site.orvexa)} className="inline-flex items-center gap-1 transition-colors hover:text-fg">
                    Orvexa Labs <ArrowUpRight className="size-3.5" />
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="hero-portrait relative mx-auto w-full max-w-sm md:max-w-none">
          <div style={at(300)} className="intro relative">
            <div aria-hidden className="frame-glow absolute -inset-px rounded-3xl" />
            <div className="relative overflow-hidden rounded-3xl bg-surface">
              <div style={at(450)} className="portrait-reveal">
                <Image
                  src="/images/headshot.jpg"
                  alt={`Portrait of ${site.name}`}
                  width={1000}
                  height={1250}
                  sizes="(min-width: 768px) 360px, 90vw"
                  loading="eager"
                  fetchPriority="high"
                  className="h-auto w-full"
                />
              </div>
              <div aria-hidden style={at(450)} className="scan" />
            </div>
          </div>
          <p style={at(1300)} className="intro mt-4 text-center font-mono text-xs text-muted">
            <span data-scramble data-scramble-delay="1400">
              Orvexa Labs · Cyber Security · London
            </span>
          </p>
        </div>
      </Container>

      <div aria-hidden className="hero-fade pointer-events-none absolute inset-x-0 bottom-8">
        <div style={at(1700)} className="scroll-cue intro flex-col items-center gap-3">
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted">Scroll</span>
          <span className="cue-line" />
        </div>
      </div>
    </section>
  );
}

function Work() {
  const [featured, ...rest] = projects;
  return (
    <section id="work" className="py-24 md:py-32">
      <Container>
        <SectionHeader
          index="01"
          eyebrow="Selected Work"
          title="Real products. Real labs. Explained end to end."
          intro="Client sites shipped through Orvexa Labs, and security labs documented from reconnaissance to remediation."
        />
        <FeaturedProject project={featured} index={0} />
        <div className="grid gap-5 md:grid-cols-2">
          {rest.map((p, i) => (
            <ProjectCard key={p.slug} project={p} index={i + 1} delay={(i % 2) * 90} />
          ))}
        </div>
      </Container>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="border-t border-line py-24 md:py-32">
      <Container>
        <SectionHeader index="02" eyebrow="Experience" title="From IT support to founding a company." />
        <div className="grid gap-16 md:grid-cols-2">
          <Timeline label="Work" items={experience} />
          <Timeline label="Education" items={education} />
        </div>
      </Container>
    </section>
  );
}

function Timeline({ label, items }: { label: string; items: Role[] }) {
  return (
    <div>
      <h3 data-reveal className="mb-8 font-mono text-xs uppercase tracking-[0.2em] text-muted">
        <span data-scramble>{label}</span>
      </h3>
      <div className="relative">
        <span aria-hidden className="absolute inset-y-0 left-0 w-px bg-line" />
        <span
          aria-hidden
          className="track-fill absolute inset-y-0 left-0 w-px bg-gradient-to-b from-accent-soft via-accent to-accent/0"
        />
        <ol>
          {items.map((item, i) => (
            <li
              key={item.title}
              data-reveal
              style={{ ["--reveal-delay" as string]: `${i * 80}ms` }}
              className="relative pb-12 pl-8 last:pb-0"
            >
              <span className="node absolute -left-[4px] top-2 size-[9px] rounded-full border border-accent bg-bg" aria-hidden />
              <p className="font-mono text-xs text-accent-soft">{item.period}</p>
              <h4 className="mt-2 text-xl font-semibold tracking-tight">{item.title}</h4>
              <p className="mt-1 text-muted">{item.org}</p>
              {item.summary && <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">{item.summary}</p>}
              {item.points.length > 0 && (
                <ul data-stagger className="mt-4 flex flex-wrap gap-2">
                  {item.points.map((pt, j) => (
                    <li key={pt} style={{ ["--i" as string]: j }}>
                      <Tag>{pt}</Tag>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

function Stack() {
  return (
    <section id="stack" className="border-t border-line py-24 md:py-32">
      <Container>
        <SectionHeader
          index="03"
          eyebrow="Tech Stack"
          title="Tools I've actually used."
          intro="No skill bars. Just the tools behind the labs, the internships and the sites above."
        />
        <div
          data-spotlight
          className="spotlight-grid grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4"
        >
          {stack.map((g, i) => (
            <div
              key={g.group}
              data-reveal
              style={{ ["--reveal-delay" as string]: `${i * 70}ms` }}
              className="bg-surface p-6 sm:p-8"
            >
              <h3 className="text-lg font-semibold leading-snug">{g.group}</h3>
              <ul data-stagger className="mt-5 flex flex-wrap gap-2">
                {g.items.map((item, j) => (
                  <li key={item} style={{ ["--i" as string]: j }}>
                    <Tag>{item}</Tag>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

function Events() {
  const f = featuredEvent;
  const answer = notes.find((n) => n.slug === "security-in-search-pipelines");
  return (
    <section id="events" className="border-t border-line py-24 md:py-32">
      <Container>
        <SectionHeader
          index="04"
          eyebrow="Industry"
          title="Exploring the industry."
          intro="I put myself in rooms where I can learn from people building the future of security, data and AI."
        />

        <article
          data-reveal
          aria-labelledby="featured-event"
          className="grid gap-8 rounded-3xl border border-line bg-surface p-3 sm:p-5 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:p-6"
        >
          <Gallery
            photos={f.photos}
            label={f.name}
            tiles={[
              { index: 0, className: "col-span-2", pos: "50% 90%", sizes: "(min-width: 1024px) 400px, 62vw" },
              { index: 1, className: "row-span-2", pos: "42% 50%", sizes: "(min-width: 1024px) 200px, 31vw" },
              { index: 2, pos: "50% 90%", sizes: "(min-width: 1024px) 200px, 31vw" },
              { index: 3, pos: "50% 85%", sizes: "(min-width: 1024px) 200px, 31vw" },
            ]}
          />
          <div className="px-2 pb-3 sm:px-1 lg:py-3 lg:pr-4">
            <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs uppercase tracking-wider">
              <span className="inline-flex items-center gap-2 text-accent-soft">
                <span aria-hidden className="size-1.5 rounded-full bg-accent-soft" />
                Latest
              </span>
              <span aria-hidden className="text-muted">
                ·
              </span>
              <time dateTime={f.dateTime} className="text-muted">
                {f.date}
              </time>
            </p>
            <p className="mt-5 font-mono text-xs uppercase tracking-[0.2em] text-muted">{f.series}</p>
            <h3 id="featured-event" className="mt-1.5 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
              {f.name}
            </h3>
            <p className="mt-1.5 text-sm text-muted">{f.supporters}</p>
            <p className="mt-5 leading-relaxed text-fg/85">{f.summary}</p>

            <ul aria-label="Talks" className="mt-6 divide-y divide-line border-y border-line">
              {f.talks.map((t) => (
                <li key={t.title} className="py-4">
                  <p className="font-medium leading-snug">“{t.title}”</p>
                  <p className="mt-1 font-mono text-xs text-muted">
                    {t.speaker} · {t.org}
                  </p>
                </li>
              ))}
            </ul>

            <ul aria-label="Topics" data-stagger className="mt-6 flex flex-wrap gap-2">
              {f.topics.map((t, i) => (
                <li key={t} style={{ ["--i" as string]: i }}>
                  <Tag>{t}</Tag>
                </li>
              ))}
            </ul>

            <figure className="mt-7 rounded-2xl border border-accent/25 bg-accent/[0.06] p-5">
              <figcaption className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent-soft">
                My question in the Q&amp;A
              </figcaption>
              <blockquote className="mt-3 font-display text-lg font-medium leading-snug">“{f.question}”</blockquote>
              {answer && (
                <Link
                  href={`/notes/${answer.slug}`}
                  transitionTypes={["nav-forward"]}
                  className="group mt-4 inline-flex items-center gap-2 text-sm font-medium text-accent-soft transition-colors hover:text-fg"
                >
                  My own answer, in Notes
                  <ArrowRight className="size-4 transition-transform duration-500 ease-expo group-hover:translate-x-1" />
                </Link>
              )}
            </figure>

            <p className="mt-6 text-sm leading-relaxed text-muted">{f.conversations}</p>
          </div>
        </article>

        <h3 data-reveal className="mb-6 mt-16 font-mono text-xs uppercase tracking-[0.2em] text-muted">
          Previously
        </h3>
      </Container>
      <div className="rail mx-auto max-w-6xl">
        <ul className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-4 sm:px-6" aria-label="Earlier events">
          {events.map((e, i) => (
            <li
              key={e.name}
              data-reveal
              style={{ ["--reveal-delay" as string]: `${i * 80}ms` }}
              className="group w-[80%] shrink-0 snap-start overflow-hidden rounded-2xl border border-line bg-surface transition-colors duration-500 hover:border-line-strong sm:w-[340px]"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-surface-2">
                {e.image ? (
                  <Image
                    src={e.image}
                    alt={`${site.name} at ${e.name}`}
                    fill
                    sizes="340px"
                    style={{ objectPosition: e.pos ?? "50% 50%" }}
                    className="object-cover transition-transform duration-1000 ease-expo group-hover:scale-[1.05]"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-end bg-[radial-gradient(circle_at_30%_20%,rgb(124_92_255/0.35),transparent_60%)] p-6">
                    <p className="whitespace-pre-line font-mono text-sm leading-relaxed text-fg/80">
                      {e.topics.split(" · ").join("\n")}
                    </p>
                  </div>
                )}
              </div>
              <div className="p-6">
                <p className="font-mono text-xs text-accent-soft">{e.topics}</p>
                <h4 className="mt-2 text-lg font-semibold tracking-tight">{e.name}</h4>
                {e.host && <p className="text-sm text-muted">{e.host}</p>}
                <p className="mt-4 text-sm leading-relaxed text-muted">{e.takeaway}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="border-t border-line py-24 md:py-32">
      <Container>
        <div className="grid items-center gap-12 md:grid-cols-2 md:gap-16">
          <div data-reveal="clip" className="overflow-clip rounded-3xl border border-line">
            <Image
              src="/images/office-portrait.jpg"
              alt={`${site.name} in a modern tech office`}
              width={1200}
              height={1490}
              sizes="(min-width: 768px) 540px, 100vw"
              className="parallax h-auto w-full"
            />
          </div>
          <div>
            <p data-reveal className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-muted">
              <span className="text-accent">05</span> / <span data-scramble>About</span>
            </p>
            <h2 data-reveal className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">
              <SplitWords text="More than the terminal." />
            </h2>
            <div data-reveal className="mt-6 space-y-5 text-lg leading-relaxed text-muted">
              <p>
                I&apos;m a founder and a cyber security student, and I don&apos;t treat those as separate tracks. At
                Orvexa Labs I turn a client&apos;s brief into a working website — scoping it, designing it, building it
                and putting it live. In my degree and my own labs, I take systems apart to see how they fail.
              </p>
              <p>
                Each side sharpens the other. Building shows me how software is really put together; security teaches
                me to ask what happens when someone uses it in a way nobody intended. Lately that question has followed
                me into AI and search infrastructure — which is how I ended up at a London meetup asking where a search
                pipeline&apos;s attack surface is.
              </p>
              <p>
                Away from the screen I train, read, and keep putting myself in rooms where I&apos;m not the most
                experienced person there. It&apos;s the fastest way I know to get better.
              </p>
            </div>
            <ul data-reveal data-stagger className="mt-8 flex flex-wrap gap-2">
              {["Building products", "Cyber security", "AI & infrastructure", "Fitness", "Personal growth"].map((t, i) => (
                <li
                  key={t}
                  style={{ ["--i" as string]: i }}
                  className="cursor-default rounded-full border border-line px-4 py-1.5 font-mono text-xs uppercase tracking-wider text-muted transition-colors duration-200 hover:border-accent/60 hover:bg-accent/10 hover:text-accent-soft"
                >
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <figure data-reveal="clip" className="mt-16 overflow-clip rounded-3xl border border-line md:mt-24">
          <div className="overflow-clip">
            <Image
              src="/images/soc-desk.jpg"
              alt={`${site.name} working at a desk in front of security dashboards`}
              width={2000}
              height={1116}
              sizes="(min-width: 1152px) 1104px, 100vw"
              className="parallax h-auto w-full"
            />
          </div>
          <figcaption className="border-t border-line bg-surface px-6 py-4 font-mono text-xs text-muted">
            Working towards a career in cloud security.
          </figcaption>
        </figure>
      </Container>
    </section>
  );
}

function Notes() {
  return (
    <section id="notes" className="border-t border-line py-24 md:py-32">
      <Container>
        <SectionHeader
          index="06"
          eyebrow="Notes"
          title="Engineering notes."
          intro="Short write-ups on what I build, what I break and what I learn along the way."
        />
        <ul className="border-t border-line">
          {notes.map((n, i) => (
            <li key={n.slug} data-reveal style={{ ["--reveal-delay" as string]: `${i * 70}ms` }} className="rule">
              <Link
                href={`/notes/${n.slug}`}
                transitionTypes={["nav-forward"]}
                className="group grid gap-3 py-7 sm:grid-cols-[9.5rem_1fr_auto] sm:items-baseline sm:gap-8"
              >
                <time dateTime={n.dateTime} className="font-mono text-xs text-muted">
                  {n.date}
                </time>
                <div>
                  <h3 className="text-lg font-medium leading-snug transition-colors duration-300 group-hover:text-accent-soft sm:text-xl">
                    {n.title}
                  </h3>
                  <p className="mt-2 max-w-2xl leading-relaxed text-muted">{n.summary}</p>
                </div>
                <span className="inline-flex items-center gap-2 font-mono text-xs text-muted">
                  {readingTime(n)}
                  <ArrowRight className="size-4 transition-transform duration-500 ease-expo group-hover:translate-x-1" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

const contactOptions = [
  {
    title: "Cybersecurity internships & early-career roles",
    body: "Internships, placements and early-career roles in security.",
    label: "Email me",
    href: mailto("Cybersecurity opportunity"),
  },
  {
    title: "Technical collaborations",
    body: "Labs, write-ups, or building something together.",
    label: "Start a conversation",
    href: mailto("Technical collaboration"),
  },
  {
    title: "Software & AI projects",
    body: "Websites, digital products and automation for your business — through Orvexa Labs.",
    label: "Visit Orvexa Labs",
    href: site.orvexa,
  },
  {
    title: "Networking & speaking",
    body: "Meetups, panels and conversations about security, search and AI.",
    label: "Say hello",
    href: mailto("Networking"),
  },
];

function Contact() {
  return (
    <section id="contact" className="relative isolate overflow-clip border-t border-line py-32 md:py-44">
      <Image
        src="/images/datacenter.jpg"
        alt=""
        fill
        sizes="100vw"
        className="zoom-in-view -z-20 object-cover object-[50%_30%] opacity-35"
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-bg via-bg/85 to-bg/60" />
      <Container>
        <p data-reveal className="mb-6 font-mono text-xs uppercase tracking-[0.2em] text-muted">
          <span className="text-accent">07</span> / <span data-scramble>Contact</span>
        </p>
        <h2
          data-reveal
          className="max-w-4xl font-display text-[clamp(2.5rem,7vw,5.5rem)] font-bold leading-[0.95] tracking-tight text-balance"
        >
          <SplitWords text="Let's build something meaningful." />
        </h2>
        <p data-reveal className="mt-8 max-w-xl text-lg leading-relaxed text-fg/80">
          I&apos;m open to the conversations below. Email is the fastest way to reach me.
        </p>

        <ul data-reveal data-stagger className="mt-12 grid gap-3 sm:grid-cols-2">
          {contactOptions.map((o, i) => (
            <li key={o.title} style={{ ["--i" as string]: i }}>
              <a
                href={o.href}
                {...external(o.href)}
                data-spotlight
                className="spotlight-card group flex h-full flex-col rounded-2xl border border-line bg-bg/60 p-6 transition-colors duration-300 hover:border-line-strong"
              >
                <span className="text-lg font-semibold leading-snug">{o.title}</span>
                <span className="mt-2 flex-1 text-sm leading-relaxed text-muted">{o.body}</span>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-accent-soft transition-colors group-hover:text-fg">
                  {o.label}
                  {o.href.startsWith("http") ? (
                    <ArrowUpRight className="size-4 transition-transform duration-500 ease-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  ) : (
                    <ArrowRight className="size-4 transition-transform duration-500 ease-expo group-hover:translate-x-1" />
                  )}
                </span>
              </a>
            </li>
          ))}
        </ul>

        <div data-reveal className="mt-10 flex flex-wrap gap-3">
          <a
            href={contactHref}
            {...external(contactHref)}
            data-magnetic
            className="group inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-transparent bg-fg px-5 py-3.5 font-medium text-bg hover:bg-accent-soft sm:flex-none sm:px-7"
          >
            {site.email || "Get in touch"}
            <ArrowRight className="size-4 transition-transform duration-500 ease-expo group-hover:translate-x-1" />
          </a>
          {site.cv && (
            <a
              href={site.cv}
              target="_blank"
              rel="noopener noreferrer"
              data-magnetic
              className="group inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-line-strong bg-bg/60 px-5 py-3.5 font-medium hover:border-fg sm:flex-none sm:px-7 md:bg-bg/40 md:backdrop-blur"
            >
              Download CV
              <Download className="size-4 transition-transform duration-500 ease-expo group-hover:translate-y-0.5" />
            </a>
          )}
        </div>
        <ul data-reveal className="mt-12 flex flex-wrap gap-6 font-mono text-sm text-muted">
          {socials.map(({ label, href, Icon }) => (
            <li key={label}>
              <a href={href} {...external(href)} className="inline-flex items-center gap-2 transition-colors hover:text-fg">
                <Icon /> {label}
              </a>
            </li>
          ))}
          {site.orvexa && (
            <li>
              <a href={site.orvexa} {...external(site.orvexa)} className="inline-flex items-center gap-2 transition-colors hover:text-fg">
                Orvexa Labs <ArrowUpRight />
              </a>
            </li>
          )}
        </ul>
      </Container>
    </section>
  );
}
