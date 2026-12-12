# Portfolio to-do

Checked against Caleb Wu's winter break portfolio guide, 2026-12-12.

## Where the site stands

| Guide point | Site today | Status |
|---|---|---|
| Next.js, primitives in globals.css | Next.js 15, tokens in `app/globals.css` | Done |
| Anything used 3+ times is a component | Case-study `Section`/`Lead`/`List`/`Shot` were copied into 3 pages. Now `components/CaseStudy.tsx`. Guest User, Design System, Year in Review still have their own copies | Partly |
| GitHub + Vercel | Yes | Done |
| AI prototypes of interactions | AI Tax (clickable), Rental (hosted). None for Guest EKG, Design System, Year in Review | Partly |
| Lay out every image well | Screenshots are framed and zoomable. All 7 case studies opened with a full screen of title and no image | Partly (3 fixed) |
| Work showcase first | AI Tax, Rental, Rajbhi now open with a cover image. Body order is still process first (AI Tax's final design is about 60% down a 22,000px page) | Partly |
| Key decisions / features | Rental has Key Decisions, AI Tax has Final Direction. Others mixed | Partly |
| Reflections (2–3 genuine ones) | Guest User, Design System, Year in Review have them. AI Tax, Rental, Rajbhi don't | Missing on 3 |
| Line width ≤ 66ch | Shared `Lead`, `List`, captions now `max-w-[66ch]`. Writing was already ~65ch. Other case studies still `max-w-4xl` | Partly |
| Body line height 150% | `leading-relaxed` (162.5%), writing 175% | Fine |
| Diagrams over text | No diagrams anywhere | Missing |
| Lazy-load videos, Mux for big ones | Only video now lazy and re-encoded (6.5MB .mov → 343KB .mp4). Mux not needed yet | Done |
| next/image | Used everywhere. Zoom modal loads the original on click, on purpose | Done |
| SEO | Sitemap, robots, JSON-LD, canonicals, per-page metadata | Done (fixes below) |
| og:image | Every public page | Done |
| Playground | `/playground` with gallery and two projects | Done |

## Done in this pass

- `components/CaseStudy.tsx`: shared `Section`, `Lead`, `List`, `Shot`, `Cover`. AI Tax, Rental and Rajbhi use it (about 270 duplicate lines removed).
- `Cover`: the final design right under the hero, tinted like the /work tile, with an optional phone shot and prototype or live-site links. Added to AI Tax, Rental, Rajbhi.
- 66ch max line width on shared body text and captions. AI Tax lists now use the same `divide-y` rhythm as the others.
- JSON-LD: removed "works for AliveCor" (you're open to work) and fixed the GitHub link (`adityaoswal77`).
- Sitemap: added `/playground`, `/playground/interestingplaces`, `/playground/freshfolios`, `/career-odyssey`.
- Interesting Places demo video: re-encoded to MP4 with a poster, plays only while on screen, paused under reduced motion. `components/LazyVideo.tsx` is shared with the work cards. Old `.mov` deleted (still in git history).

## Next, in order

1. **Reflections for AI Tax, Rental, Rajbhi.** 2–3 each, in your words. What surprised you, what you'd do differently, what you learned about the user or the tool. Needs you: I won't write these.
2. **Covers for Guest User, Design System, Year in Review.** Pick the images: Guest EKG before + after phones (`guest-mobile-before.png`, `after.png`), Design System `Mockup-DS-crop.png`, Year in Review 2–3 story screens. `Cover` needs a "row of phones" variant for these.
3. **Hero height.** Heroes are `min-h-screen`, so the cover sits just below the fold. Shorten to about `min-h-[85vh]` so the top of the cover shows on first load. Quick, but check it by eye.
4. **Reorder AI Tax and Rental.** Final Direction (AI Tax) and Key Decisions (Rental) right after Context; Heuristic Review, Approach, Design System, Directions after that as process. Changes the story, so your call.
5. **Shorten AI Tax.** 22,000px. Recruiters read 1–2 case studies in under 2 minutes. Fold Tradeoffs into Directions Explored, Status into the hero meta.
6. **Diagrams.** Rental two-door page structure, Guest EKG flow before vs after, AI Tax layout map. Build as small HTML/SVG components, not images, so they work in both themes.
7. **One more prototype.** Guest EKG: an in-page interactive of the sticky bottom "who recorded this?" selection. Or Design System: a brand/premium theme switch on a sample card.
8. **Year in Review.** Full case study with reflections, but not on /work (not in `PROJECTS`). Add it or keep it hidden.
9. **Neon Fintech and Website Redesign.** "Coming soon" stubs, reachable by URL, linked from nowhere. Finish them, or delete and redirect to `/work`.
10. **Move Guest User, Design System, Year in Review onto `components/CaseStudy`.** Same widths and rhythm everywhere. One page at a time, with before/after screenshots.
11. **Mux.** Only once there are long or several videos.
