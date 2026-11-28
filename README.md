# Isa'ac Mvodo — Portfolio

Personal portfolio built with Next.js (App Router), TypeScript and Tailwind CSS. Every page is statically generated.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Edit the content

All content lives in `src/data/` — you rarely need to touch the components.

| File | What's in it |
|---|---|
| `src/data/site.ts` | Name, hero copy, **email, LinkedIn, GitHub, Orvexa Labs**, domain, CV path |
| `src/data/work.ts` | Selected Work + full case studies (`/work/<slug>`), including Orvexa Labs client sites. The first project is featured. |
| `src/data/profile.ts` | Experience, education, tech stack, the featured event (with its photo gallery) and earlier events |
| `src/data/notes.ts` | Engineering notes (`/notes/<slug>`) |

Keep every claim verifiable: no invented metrics, testimonials or tools. Client-site screenshots are real captures of the live sites (`public/images/work/`), and event photos live in `public/images/events/`.

## CV

The downloadable CV is `public/Isaac_Godwin_Mvodo_Ngoo_Cybersecurity_CV.pdf`. Its editable source is `cv/cv.html`: edit it, open it in Chrome, then Print → Save as PDF (A4, margins "None", background graphics on), keep it to one page, and save over the PDF in `public/` with the same name so existing links keep working.

To-do: rewrite each earlier event's `takeaway` in your own words.

## Motion

Motion is native CSS plus a few small client components — no animation library. It is driven by data attributes, so new content picks it up without touching the CSS (`src/app/globals.css`):

| Attribute | Effect |
|---|---|
| `data-reveal` | Fades and rises in when scrolled into view. `data-reveal="clip"` unmasks an image instead. Delay with `style={{ "--reveal-delay": "120ms" }}`. |
| `data-stagger` | Children of a revealed list cascade in; give each child `style={{ "--i": index }}`. |
| `<SplitWords text="…" />` | Inside a revealed heading, each word rises from behind its baseline. |
| `data-scramble` | Monospace text "decrypts" the first time it is seen. |
| `data-spotlight` + `spotlight-card` / `spotlight-grid` | A glow follows the cursor (mouse only). |
| `data-magnetic` | A call-to-action leans toward the cursor. |
| `<Gallery photos tiles />` | A photo grid that opens into a full-screen lightbox (arrow keys, swipe, Esc; focus returns to the photo). |

Route changes use React's `<ViewTransition>`: a project's icon and title morph between its card and its case study, and pages slide forward or back. Everything respects `prefers-reduced-motion`, and the scroll-linked effects (parallax, timeline fill, reading progress) are progressive enhancements that only run where the browser supports scroll-driven animations.

## Deploy

Push to GitHub and import the repo on [Vercel](https://vercel.com/new). Then set your domain in `site.url`.
