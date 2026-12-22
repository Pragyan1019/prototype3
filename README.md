# CloudPro AI, concept 7

A cloud opened like a doll's house, and the clay-style world carried through every section.

Built with Next.js (App Router), React and TypeScript.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000. For the real thing: `npm run build`, then `npm run start`.

## Before you deploy

Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SITE_URL` to the live address.
The sitemap, robots file, canonical link and share image all use it.

## Replace before this goes public

The four client names and figures under "What we do" are **made up** to fill the design:
Tessavine Outfitters, Marrowick Foods, Quillbrook Partners and Dunmarrow Freight.
Swap them for real, approved results in `content/site.ts` (look for `SAMPLE RESULTS`).
The product demo's numbers are samples too, and the panel says so on screen.

## Still to fill in

- These links have no page yet: About us, Blogs, Privacy policy, Terms, and the individual case studies.
- Please confirm two promises in the copy: engineers "ship from the first week", and reports or dashboards are ready before anyone logs in.

## Where things are

| Folder | What is in it |
| --- | --- |
| `content/` | All the words, names, figures and links |
| `components/` | One file per section |
| `lib/` | Animation code and site details |
| `app/` | Page, styles, SEO files, icons |
| `public/` | Films, stills and the share image |

## Animation

- **D3** runs the testimonial belt, the typed questions and the product charts.
- The 3D scenes were modelled and lit in three.js, then rendered to short looping films. Drawing them live means up to 476,000 triangles a frame, too much for many laptops and phones. The films look the same everywhere.
- Animations only run while they are on screen, and stay still for people who ask their device for less motion.
