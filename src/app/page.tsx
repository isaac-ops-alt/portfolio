import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import DetectionDemo from "@/components/DetectionDemo";
import Gallery from "@/components/Gallery";
import { ArrowRight, ArrowUpRight } from "@/components/Icons";
import { ArrowLink, Frame, Label, Mark, nth, PageTransition, ProjectTitle, Rise, Turn } from "@/components/ui";
import Wave from "@/components/Wave";
import WorkIndex from "@/components/WorkIndex";
import { defaultPreview, flagship, workIndex } from "@/data/home";
import { fieldNumber, getNote, notes, readingTime } from "@/data/notes";
import { education, events, experience, featuredEvent, stack, toolEvidence, type Role } from "@/data/profile";
import { mailto, site } from "@/data/site";
import { getProject } from "@/data/work";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const inventoryNote = getNote("patching-and-inventory");
const searchNote = getNote("security-in-search-pipelines");
const noteCount = String(notes.length).padStart(2, "0");

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  alternateName: site.shortName,
  url: site.url,
  image: `${site.url}/images/office-portrait.jpg`,
  jobTitle: "Founder",
  worksFor: { "@type": "Organization", name: "Orvexa Labs", url: site.orvexa },
  affiliation: { "@type": "CollegeOrUniversity", name: "Coventry University – CU London" },
  address: { "@type": "PostalAddress", addressLocality: "London", addressCountry: "GB" },
  ...(site.email && { email: `mailto:${site.email}` }),
  sameAs: [site.linkedin, site.github, site.orvexa].filter(Boolean),
  knowsAbout: [
    "AI call assistants",
    "Business automation",
    "Cybersecurity",
    "Security operations",
    "Detection engineering",
    "Penetration testing",
    "Network security",
    "Web development",
  ],
};

export default function Home() {
  return (
    <PageTransition>
      <div>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }}
        />
        <Story />
        <Work />
        <Notes />
        <Events />
        <Ticker />
        <Experience />
        <Tools />
        <About />
        <Contact />
      </div>
    </PageTransition>
  );
}

// The opening and the first field note. In the markup they are two ordinary
// sections; globals.css joins them on wide screens so the dark panel can carry
// the reader from one to the other.
function Story() {
  return (
    <div className="story">
      <section className="opening" aria-label="Introduction" data-tone="story">
        <div className="s-name" data-tone="story">
          <h1 className="display masthead">
            <Wave text={site.shortName} />
          </h1>
        </div>

        <div className="s-intro">
          <Label parts={["AI", "Software", "Cyber security"]} className="lg:pt-6" />
          <p className="display mt-5 text-[2rem] leading-[1.15] sm:text-4xl sm:leading-[1.15] lg:mt-7 lg:text-[clamp(1.9rem,2.9vw,2.9rem)] lg:leading-[1.2]">
            {site.headline.map((line, i) => (
              <span key={line} className="block">
                <Rise text={line} from={i * 3} />
              </span>
            ))}
          </p>
          <p className="mt-5 max-w-md text-lg leading-snug lg:mt-7">
            At{" "}
            <Link
              href="/work/orvexa-labs"
              transitionTypes={["nav-forward"]}
              className="underline decoration-1 underline-offset-4 hover:decoration-2"
            >
              Orvexa Labs
            </Link>
            , the company I founded, I build AI call assistants, custom software and automations. I also study Cyber
            Security at Coventry University – CU London.
          </p>
          <div className="mt-6 flex flex-wrap gap-x-10 lg:mt-9">
            <ArrowLink href="/#work" arrow="right">
              See my work
            </ArrowLink>
            <ArrowLink href="/#contact" className="lg:!hidden">
              Contact me
            </ArrowLink>
          </div>
        </div>

        <div className="s-portrait">
          <Image
            src="/images/portrait-studio.jpg"
            alt={`${site.shortName} in a dark green zip-neck jumper, white shirt and black tie, standing with hands in pockets`}
            fill
            sizes="(min-width: 1024px) 35vw, (min-width: 640px) 46vw, 92vw"
            loading="eager"
            fetchPriority="high"
          />
        </div>

        {inventoryNote && (
          <a href="#inventory" className="s-teaser tone-ink p-5 lg:p-7">
            <span className="label flex items-start justify-between text-accent">
              <span className="pt-1">
                Field note&ensp;{fieldNumber(inventoryNote)} / {noteCount}
              </span>
              <ArrowUpRight className="size-7" />
            </span>
            <span className="display mt-5 block text-3xl leading-[1.25] lg:mt-10 lg:text-[clamp(2.2rem,3.6vw,3.5rem)]">
              I thought it <br className="hidden lg:inline" />
              <Turn>was admin.</Turn>
            </span>
            <span className="label mt-9 block lg:mt-14">Port of Douala / GLPI</span>
            <span className="link mt-2 text-accent lg:mt-4">
              <span>What changed?</span>
              <ArrowRight className="size-5" />
            </span>
          </a>
        )}
      </section>

      <section className="excerpt" aria-labelledby="inventory-title" data-tone="paper">
        <div id="inventory" className="s-text" data-tone="paper">
          <Label
            parts={[...(inventoryNote ? [`Field note ${fieldNumber(inventoryNote)}`] : []), "Douala to London"]}
            className="text-accent lg:pt-2"
          />
          <h2 id="inventory-title" data-in className="display mt-7 text-5xl leading-[1.12] sm:text-7xl sm:leading-[1.12] lg:mt-10 lg:text-[clamp(4rem,7.8vw,7.6rem)] lg:leading-[1.08]">
            <Rise text="I thought it" /> <br />
            <Turn>was admin.</Turn>
          </h2>
          <div data-in="up" className="mt-12 max-w-[42rem] space-y-6 text-lg leading-normal sm:text-xl lg:mt-16 xl:text-[1.4rem] xl:leading-[1.45]">
            <p>
              At the Port Authority of Douala, I installed GLPI on staff computers so the team could track equipment and
              support requests.
            </p>
            <p>
              Later, in an isolated Windows lab, I found a machine missing a patch from 2017. Suddenly I saw that
              inventory differently.
            </p>
          </div>
        </div>

        <div className="s-question tone-ink flex flex-col p-6 lg:p-8">
          <div className="flex items-start justify-between text-accent">
            <Label parts={["The question"]} />
            <Mark className="spin-with-page size-9 lg:size-11" />
          </div>
          <p data-in className="display mt-8 text-[2.1rem] leading-[1.2] lg:mt-12 lg:text-[clamp(2.4rem,4.5vw,4.4rem)] lg:leading-[1.14]">
            <Rise text="How do you patch a machine" /> <Turn>nobody</Turn> <Rise text="knows is there?" from={7} />
          </p>
          <p className="label mt-10 border-b border-line pb-6 text-accent lg:mt-auto lg:pt-10">Asset inventory</p>
        </div>

        <div className="s-links flex flex-wrap gap-x-14 text-lg lg:pt-8">
          {inventoryNote && (
            <ArrowLink href={`/notes/${inventoryNote.slug}`} className="text-accent">
              Read the field note
            </ArrowLink>
          )}
          {getProject("penetration-testing-lab") && (
            <ArrowLink href="/work/penetration-testing-lab">See the Windows lab</ArrowLink>
          )}
        </div>
      </section>
    </div>
  );
}

function Heading({ children, aside }: { children: string; aside?: React.ReactNode }) {
  return (
    <div data-in className="rule rule-strong rule-end flex flex-wrap items-end justify-between gap-x-10 gap-y-4 pb-8 lg:pb-11">
      <h2 className="display text-5xl sm:text-7xl lg:text-[clamp(4.5rem,7vw,7rem)]">
        <Rise text={children} />
      </h2>
      {aside}
    </div>
  );
}

function Work() {
  const total = workIndex.length + (flagship ? 1 : 0);
  const start = flagship ? 2 : 1;
  return (
    <section id="work" data-tone="paper" className="tone-paper pb-20 pt-12 lg:pb-28">
      <div className="wrap">
        <Heading
          aside={<Label parts={[`01 — ${String(total).padStart(2, "0")}`, "Project index"]} className="text-muted" />}
        >
          Selected work
        </Heading>
        {flagship && <Flagship />}
        <WorkIndex items={workIndex} initial={defaultPreview} start={start} />
      </div>
    </section>
  );
}

// The lead security project. Figures come from its own incident reports.
function Flagship() {
  const p = flagship!;
  const href = `/work/${p.slug}`;
  const github = p.links?.find((l) => l.href.includes("github.com"));
  return (
    <article className="tone-lilac my-5 grid gap-x-12 gap-y-10 p-5 sm:p-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:p-10">
      <div data-in="up">
        <Label parts={["01", p.category, p.status, p.period].filter(Boolean)} />
        <h3 className="mt-6 lg:mt-10">
          <Link href={href} transitionTypes={["nav-forward"]}>
            <ProjectTitle slug={p.slug} className="display max-w-[6em] text-[2.6rem] text-balance sm:text-6xl lg:text-7xl">
              {p.title}
            </ProjectTitle>
          </Link>
        </h3>
        <p className="mt-6 max-w-[40rem] text-lg leading-relaxed lg:text-xl lg:leading-relaxed">{p.summary}</p>
        <ul aria-label="Tools and topics" className="label mt-6 flex flex-wrap gap-x-5 gap-y-1">
          {p.tags.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <div className="mt-7 flex flex-wrap gap-x-10 text-lg">
          <ArrowLink href={href}>{p.cta}</ArrowLink>
          {github && <ArrowLink href={github.href}>{github.label}</ArrowLink>}
        </div>
      </div>
      {p.metrics && (
        <dl
          data-in="group"
          className="grid content-end gap-x-6 gap-y-7 self-stretch border-t border-line-strong pt-7 sm:grid-cols-2 lg:grid-cols-1 lg:gap-y-0 lg:border-t-0 lg:pt-0"
        >
          {p.metrics.map((m, i) => (
            <div key={m.label} style={nth(i)} className="flex items-baseline gap-5 lg:border-t lg:border-line lg:py-4">
              <dd
                data-count
                className="display order-first w-32 shrink-0 text-[2.6rem] whitespace-nowrap tabular-nums lg:w-40 lg:text-5xl"
              >
                {m.value}
              </dd>
              <dt className="leading-snug">{m.label}</dt>
            </div>
          ))}
        </dl>
      )}
      {p.diagram === "soc-lab" && (
        <section aria-labelledby="demo-title" className="lg:col-span-2">
          <h4 id="demo-title" data-in className="display mb-6 text-3xl leading-[1.05] text-balance sm:text-4xl sm:leading-[1.05]">
            <Rise text="Ten failed logins. Watch what one rule changes." />
          </h4>
          <DetectionDemo />
        </section>
      )}
    </article>
  );
}

function Notes() {
  const f = featuredEvent;
  const reading = f.photos.find((p) => p.src.endsWith("/reading.webp"));
  return (
    <section id="notes" data-tone="ink" className="tone-ink widen py-12 lg:py-14">
      <div className="wrap">
        <div className="flex flex-wrap justify-between gap-x-10 gap-y-1 border-b border-line pb-7">
          <Label
            parts={[...(searchNote ? [`Field note ${fieldNumber(searchNote)} of ${noteCount}`] : []), f.series]}
            className="text-accent"
          />
          <Label
            parts={[
              <time key="d" dateTime={f.dateTime}>
                Event: {f.date}
              </time>,
              "London",
            ]}
          />
        </div>

        <div className="grid gap-x-10 gap-y-12 pt-10 lg:grid-cols-[minmax(0,732fr)_minmax(0,457fr)]">
          <div>
            <h2 data-in className="display text-[clamp(2.2rem,11.4vw,2.7rem)] leading-[1.1] sm:text-7xl sm:leading-[1.08] lg:text-[clamp(4rem,6.7vw,6.8rem)]">
              <Rise text="I went for a talk about search." />
              <span className="mt-[0.2em] block font-normal text-accent">
                <Turn plain>
                  I left with a <br />
                  security question.
                </Turn>
              </span>
            </h2>
            <p className="mt-10 max-w-[38rem] text-xl leading-snug lg:mt-14 lg:text-[1.4rem] lg:leading-snug">
              If a search engine returns something I shouldn&apos;t see, at what point should it have stopped me?
            </p>
            {searchNote && (
              <ArrowLink href={`/notes/${searchNote.slug}`} className="mt-7 text-lg text-accent">
                Read my answer
              </ArrowLink>
            )}
          </div>
          {reading && (
            <figure>
              <Frame className="relative aspect-[457/597]">
                <Image
                  src={reading.src}
                  alt={reading.alt}
                  fill
                  sizes="(min-width: 1024px) 37vw, 92vw"
                  className="object-cover object-[50%_60%]"
                />
              </Frame>
              <figcaption>
                <Label parts={["Further reading", "Natural Language and Search"]} className="mt-5 text-accent" />
              </figcaption>
            </figure>
          )}
        </div>

        <h3 className="mt-16 text-lg font-semibold lg:mt-20">All field notes</h3>
        <ul className="mt-5 border-b border-line">
          {notes.map((n) => (
            <li key={n.slug} data-in="step" className="rule fill">
              <Link
                href={`/notes/${n.slug}`}
                transitionTypes={["nav-forward"]}
                className="group grid gap-x-8 gap-y-2 py-6 lg:grid-cols-[12rem_1fr_auto] lg:items-baseline"
              >
                <span className="label text-muted">
                  <time dateTime={n.dateTime}>{n.date}</time>
                </span>
                <span className="font-display text-xl font-bold leading-snug tracking-tight sm:text-2xl">
                  {n.title}
                </span>
                <span className="label flex items-center gap-3 text-muted">
                  {readingTime(n)} <ArrowUpRight className="size-5 text-accent" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Events() {
  const f = featuredEvent;
  return (
    <section id="events" data-tone="paper" className="tone-paper py-16 lg:py-24">
      <div className="wrap">
        <div className="grid gap-x-10 gap-y-10 lg:grid-cols-2">
          <div>
            <Label
              parts={[
                <time key="d" dateTime={f.dateTime}>
                  {f.date}
                </time>,
                f.series,
              ]}
              className="text-accent"
            />
            <h2 data-in className="display mt-5 text-4xl leading-[1.04] text-balance sm:text-6xl sm:leading-[1.04]">
              <Rise text={f.name} />
            </h2>
            <p className="mt-3 text-muted">{f.supporters}</p>
            <p className="mt-6 max-w-[38rem] text-lg leading-relaxed">{f.summary}</p>
            <ul aria-label="Talks" className="mt-7 max-w-[38rem] border-b border-line">
              {f.talks.map((t) => (
                <li key={t.title} data-in="step" className="rule py-4">
                  <p className="font-semibold leading-snug">“{t.title}”</p>
                  <p className="mt-1 text-muted">
                    {t.speaker}, {t.org}
                  </p>
                </li>
              ))}
            </ul>
            <figure className="mt-8 max-w-[38rem]">
              <figcaption className="text-muted">What I asked in the Q&amp;A</figcaption>
              <blockquote className="mt-2 font-display text-2xl font-bold leading-snug tracking-tight">
                <span className="marker">“{f.question}”</span>
              </blockquote>
            </figure>
            <p className="mt-6 max-w-[38rem] leading-relaxed text-muted">{f.conversations}</p>
          </div>
          <Gallery
            photos={f.photos}
            label={f.name}
            tiles={[
              { index: 0, className: "col-span-2", pos: "50% 90%", sizes: "(min-width: 1024px) 32vw, 62vw" },
              { index: 1, className: "row-span-2", pos: "42% 50%", sizes: "(min-width: 1024px) 16vw, 31vw" },
              { index: 2, pos: "50% 90%", sizes: "(min-width: 1024px) 16vw, 31vw" },
              { index: 3, pos: "50% 85%", sizes: "(min-width: 1024px) 16vw, 31vw" },
            ]}
          />
        </div>

        <h3 className="mt-16 border-t border-line-strong pt-5 text-lg font-semibold lg:mt-20">Earlier events</h3>
        <ul className="mt-6 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {events.map((e, i) => (
            <li key={e.name} data-in="wipe" style={nth(i)}>
              <div className="frame relative aspect-square bg-lilac">
                {e.image ? (
                  <Image
                    src={e.image}
                    alt={e.alt ?? `${site.shortName} at ${e.name}`}
                    fill
                    sizes="(min-width: 1024px) 23vw, (min-width: 640px) 46vw, 92vw"
                    style={{ objectPosition: e.pos ?? "50% 50%" }}
                    className="object-cover"
                  />
                ) : (
                  <p className="display absolute inset-0 flex flex-col justify-end p-5 text-3xl leading-[1.1]">
                    {e.topics.split(" · ").map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </p>
                )}
              </div>
              <h4 className="mt-4 font-display text-xl font-bold tracking-tight">{e.name}</h4>
              {e.host && <p className="text-muted">{e.host}</p>}
              <p className="mt-2 leading-relaxed">{e.takeaway}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" data-tone="paper" className="tone-paper pt-12">
      <div className="wrap">
        <Heading>Experience</Heading>
        <Roles label="Work" items={experience} />
        <Roles label="Education" items={education} />
      </div>
    </section>
  );
}

function Roles({ label, items }: { label: string; items: Role[] }) {
  return (
    <div className="grid gap-x-10 border-b border-line-strong lg:grid-cols-[minmax(0,321fr)_minmax(0,832fr)]">
      <h3 className="pt-6 text-lg font-semibold">{label}</h3>
      <ol>
        {items.map((r, i) => (
          <li
            key={r.title}
            data-in="step"
            className={`rule grid gap-x-10 gap-y-2 py-6 sm:grid-cols-[1fr_12rem] ${i ? "" : "before:hidden"}`}
          >
            <div>
              <h4 className="font-display text-2xl font-bold leading-tight tracking-tight">{r.title}</h4>
              <p className="mt-1 text-lg">{r.org}</p>
              {r.summary && <p className="mt-3 max-w-[38rem] leading-relaxed text-muted">{r.summary}</p>}
            </div>
            <p className="label row-start-1 text-accent sm:col-start-2 sm:pt-1.5 sm:text-right">{r.period}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

function Tools() {
  const shown = new Set(toolEvidence.flatMap((t) => t.tools));
  return (
    <section id="stack" data-tone="paper" className="tone-paper pb-20 pt-16 lg:pb-28 lg:pt-24">
      <div className="wrap">
        <h2 data-in className="display max-w-[18ch] text-4xl leading-[1.04] text-balance sm:text-6xl sm:leading-[1.04]">
          <Rise text="Tools, and where I used them." />
        </h2>
        <ul className="mt-10 border-b border-line-strong lg:mt-14">
          {toolEvidence.map((t) => (
            <li
              key={t.tools.join()}
              data-in="step"
              className="rule fill grid gap-x-10 gap-y-1 py-5 lg:grid-cols-[minmax(0,321fr)_minmax(0,434fr)_minmax(0,361fr)] lg:items-baseline"
            >
              <h3 className="font-display text-xl font-bold leading-snug tracking-tight">{t.tools.join(", ")}</h3>
              <p className="text-lg leading-snug">{t.used}</p>
              <ArrowLink href={t.href} className="justify-self-start text-accent lg:!py-0">
                {t.source}
              </ArrowLink>
            </li>
          ))}
        </ul>
        <h3 className="mt-12 text-lg font-semibold">Also in my toolkit</h3>
        <dl data-in="group" className="mt-4 grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
          {stack.map((g, i) => (
            <div key={g.group} style={nth(i)}>
              <dt className="font-semibold text-muted">{g.group}</dt>
              <dd className="mt-1 leading-relaxed">{g.items.filter((i) => !shown.has(i)).join(", ")}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" data-tone="paper" className="tone-paper pb-20 lg:pb-28">
      <div className="wrap">
        <div className="grid gap-x-10 gap-y-8 border-t border-line-strong pt-12 lg:grid-cols-2 lg:pt-16">
          <h2 data-in className="display text-5xl text-balance sm:text-7xl lg:sticky lg:top-32 lg:self-start">
            <Rise text="More than the terminal." />
          </h2>
          <div className="max-w-[40rem] space-y-5 text-lg leading-relaxed lg:text-xl lg:leading-relaxed">
            <p>
              <span className="inked">
                I&apos;m {site.name}, a founder and a cyber security student, and I don&apos;t treat those as separate
                tracks. At Orvexa Labs I build AI call assistants, custom software and automations, and take client work from
                the first brief to launch. In my degree and my own labs, I take systems apart to see how they
                fail.
              </span>
            </p>
            <p>
              <span className="inked">
                Building shows me how software is really put together. Security teaches me to ask what happens when
                someone uses it in a way nobody intended. Lately that question has followed me into AI and search
                infrastructure, which is how I ended up at a London meetup asking where a search pipeline&apos;s attack
                surface is.
              </span>
            </p>
            <p>
              <span className="inked">
                Away from the screen I train, read, and keep putting myself in rooms where I&apos;m not the most
                experienced person there. It&apos;s the fastest way I know to get better.
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

// The two sentences again, at full size, pulled past each other by the scroll.
// Decorative: the opening already says them.
function Ticker() {
  const [build, study] = site.headline;
  const words = study.split(" ");
  const end = words.pop();
  return (
    <div aria-hidden data-tone="lilac" className="ticker tone-lilac display">
      <p>
        {Array.from({ length: 4 }, (_, i) => (
          <span key={i}>
            {build} <Mark className="spin-with-page" />
          </span>
        ))}
      </p>
      <p>
        {Array.from({ length: 4 }, (_, i) => (
          <span key={i}>
            {words.join(" ")} <Turn plain>{end}</Turn> <Mark className="spin-with-page" />
          </span>
        ))}
      </p>
    </div>
  );
}

const contactPhoto = "/images/late-night-study.jpg";

// Each falls back to LinkedIn if there is no email address, and disappears if
// there is neither (see `mailto`).
const contactOptions = [
  { label: "Email me about an internship", href: mailto("Cybersecurity opportunity") },
  { label: "Propose a collaboration", href: mailto("Technical collaboration") },
  { label: "Just say hello", href: mailto("Networking") },
].filter((o) => o.href);

function Contact() {
  return (
    <section id="contact" data-tone="lilac" className="tone-lilac pb-14 pt-12 lg:pt-10">
      <div className="wrap grid gap-x-10 gap-y-12 lg:grid-cols-[minmax(0,725fr)_minmax(0,464fr)]">
        <div>
          <h2 data-in className="display closing text-[clamp(4rem,11.4vw,11.5rem)] whitespace-nowrap">
            <Wave text="Let’s talk." />
          </h2>
          <p className="mt-8 max-w-[34rem] text-xl leading-snug lg:mt-14 lg:text-2xl lg:leading-snug">
            I&apos;m based in {site.location.split(",")[0]} and open to cyber security internships and technical
            collaborations.
          </p>
          <ul data-in="group" className="mt-8 space-y-2 text-xl lg:mt-14">
            {contactOptions.map((o, i) => (
              <li key={o.label} style={nth(i)}>
                <ArrowLink href={o.href}>{o.label}</ArrowLink>
              </li>
            ))}
          </ul>
        </div>
        <figure>
          <Frame className="relative aspect-[464/509]">
            <Image
              src={contactPhoto}
              alt={`${site.shortName} studying at a laptop on a kitchen table late at night`}
              fill
              sizes="(min-width: 1024px) 37vw, 92vw"
              className="object-cover object-[50%_30%]"
            />
          </Frame>
          <figcaption>
            <Label parts={["Late-night study", "Kitchen table"]} className="mt-4" />
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
