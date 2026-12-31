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
| `src/data/site.ts` | Name, opening lines, **email, LinkedIn, GitHub, Orvexa Labs**, availability, domain, CV path, menus |
| `src/data/home.ts` | Homepage work section: the lead project, the order of the rest, and each preview |
| `src/data/work.ts` | Case studies (`/work/<slug>`), including the Orvexa Labs client sites |
| `src/data/soc-lab.ts` | The Hybrid Cloud SOC Lab case study. Add the explainer video with its `video` field. |
| `src/data/profile.ts` | Experience, education, tools and where they were used, events |
| `src/data/notes.ts` | Field notes (`/notes/<slug>`), newest first |

A project added to `work.ts` appears at the end of the homepage list until you give it a place in `home.ts`.

Keep every claim verifiable: no invented metrics, testimonials or tools. Client-site screenshots are real captures of the live sites (`public/images/work/`), and event photos live in `public/images/events/`.

## CV

The downloadable CV is `public/Isaac_Godwin_Mvodo_Ngoo_Cybersecurity_CV.pdf`. Its editable source is `cv/cv.html`: edit it, open it in Chrome, then Print → Save as PDF (A4, margins "None", background graphics on), keep it to one page, and save over the PDF in `public/` with the same name so existing links keep working.

To-do: rewrite each earlier event's `takeaway` in your own words.

## Design

Four colours: lilac, paper, ink and violet. A section picks its colours with `tone-lilac`, `tone-paper` or `tone-ink`, and a matching `data-tone` tells the header which colour to take as it passes. Fraunces italic and the hand-drawn underline (`<Turn>`) are kept for the few words where my thinking changes.

## Motion

Motion is CSS plus a few small components, with no animation library. How things move lives in `src/app/globals.css`; what triggers them is below.

| Add this | To get |
| --- | --- |
| `<Rise>` around heading words, or `data-in="up"`, `"group"`, `"step"` on an element | It arrives the first time it is reached (`src/components/Motion.tsx`) |
| `<Frame>` around a photograph | It is unmasked from the foot, once the image has loaded |
| `data-count` on a figure | It counts up to the number already written in the page |
| `data-magnet` on a button | It leans towards a mouse |
| `<Wave text="…">` | Large type that rises letter by letter and thins under a mouse |

- **Opening:** on wide windows at least 480px tall, the dark field-note panel stays in view between the opening and the first note, driven by scroll position.
- **SOC lab model:** `src/components/DetectionDemo.tsx` plays rule 100102 on the homepage. Its numbers match the published rule and test, so change them together.
- **Orvexa and Skalen openings:** `src/components/Stage.tsx` and `stages.css` rebuild the openings of orvexalab.tech from Orvexa's own film, logo and app previews. A project shows one with its `stage` field. If the company's site changes, update them here too.
- **SOC lab video:** `src/components/LabVideo.tsx` plays once, muted, when it is on screen. The file and poster are in `public/video/`.

With reduced motion, without JavaScript, or in a browser without scroll-driven animation, the same content is simply there.

## Deploy

Push to GitHub and import the repo on [Vercel](https://vercel.com/new). Then set your domain in `site.url`.
