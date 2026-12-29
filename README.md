# TridaPro website

React, Tailwind CSS and GSAP, built with Vite and TypeScript.

## Run it

You need Node 22 or later.

```sh
npm install
npm run dev
```

| Command | What it does |
|---|---|
| `npm run dev` | Runs the site on your computer and updates as you edit |
| `npm run build` | Checks the types and builds the live site into `dist/` |
| `npm run preview` | Shows the built site |
| `npm run build:preview` | Builds a copy into `dist-preview/` that works from any folder, for sharing drafts |

## Where things live

| To change | Open |
|---|---|
| Names, numbers, programmes, countries, quotes, questions, articles | `src/data/content.ts` |
| Office addresses and social media links | `offices` and `social` in `src/data/content.ts` |
| Colours, fonts, corners | `src/index.css` |
| The homepage | `src/pages/Home.tsx` |
| The "Get started" flow: its choices, and its page | `src/data/start.ts`, `src/pages/GetStarted.tsx` |
| The navbar and country menu | `src/components/NavBar.tsx` |
| The country pages at `/usa`, `/uk` and so on, plain for now | `CountryHome` in `src/pages/Learn.tsx` |
| Programmes, mentors, countries, booking | `src/pages/Learn.tsx` |
| Every other page | `src/pages/Company.tsx` |
| The opening sections of How it works, Programmes, LEAP and Parents | `src/components/heroes.tsx` |
| Animation | `src/components/motion.ts` |
| The report with smiling blocks | `src/components/Report.tsx` |

The logo is stored in `src/data/logo.ts`. It is the original artwork, so do not redraw or recolour it.

## Put it online

Run `npm run build` and serve `dist/`. Every address must return `index.html`. That is already set up for Vercel (`vercel.json`) and Netlify (`public/_redirects`).

## Before launch

- [ ] **Connect the forms.** Set `VITE_FORM_ENDPOINT` to an address that accepts JSON (see `.env.example`), then rebuild. Until then the forms say that nothing was sent.
- [ ] Fill in the seven country pages, then remove their `noindex` tag so search engines list them.
- [ ] Add a privacy policy and terms. The forms collect details about children.
- [ ] Add the LinkedIn and email addresses to `social` in `src/data/content.ts`. Each logo appears in the footer once it has one (use `mailto:` for email).
- [ ] Add a WhatsApp number if you want one.
- [ ] Confirm how "85% of students see their grades go up" and "4 weeks" were measured.
- [ ] Get written consent for each family's quote.
- [ ] Check the founder's note, the values and the parents' questions. They make promises, such as telling parents early when progress is slow.

These claims are left out until they are confirmed: mentors "from top global universities", matching "within 24 hours", and "24/7" AI support.

## Licences

React, React Router, Tailwind CSS and Vite use the MIT licence. GSAP is free to use under its own [standard licence](https://gsap.com/standard-license). Poppins and Inter use the SIL Open Font License. The flags are GoSquared's flat set, under the MIT licence. The social media logos are from Simple Icons (CC0).
