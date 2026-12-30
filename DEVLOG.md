# DEVLOG — adityaoswal.in

---

## 2026-03-17

### Audit

**Security**

- All `target="_blank"` links confirmed to have `rel="noopener noreferrer"` ✓
- `dangerouslySetInnerHTML` in `app/layout.tsx` uses `JSON.stringify(jsonLd)` — safe, structured data only ✓
- No `eval()`, no raw `innerHTML` mutations ✓
- 8 npm vulnerabilities (1 moderate, 7 high) — all in dev-only tooling (`ajv`, `flatted`, `glob`, `minimatch` via `eslint-config-next` / `@typescript-eslint`). No runtime exposure. Run `npm audit fix` to resolve.

**Build**

- `npm run build` — ✓ 17 static pages generated, no type errors
- ESLint warnings in `components/fancy/physics/gravity.tsx` (missing/unnecessary `useCallback` deps) — pre-existing, third-party component

**Styling refactor**

- Removed dead `Expertise` component from `app/page.tsx` (progress bars, fake bar chart, hardcoded stat cards — classic template anti-patterns, never rendered)
- Removed dead `Contact` component from `app/page.tsx` (generic 3-field form, never rendered)
- Removed dead `EducationAndRecognition` component from `app/aboutme/page.tsx`
- Cleaned up commented-out JSX blocks and unused imports (`motion`, `Earth`, `Club`, `Component`) in `app/page.tsx`
- `WorkExperience` in `app/aboutme/page.tsx`: replaced card grid (hover indigo glow, colour-shift on heading) with a clean `divide-y` editorial list
- `AboutOverview` in `app/aboutme/page.tsx`: removed `text-indigo-500 underline underline-offset-8` subheadings — replaced with quiet `text-[var(--muted)]` labels; properly quoted the pull-quote

**Net diff**: −250 lines, +20 lines across 3 files

---

## 2026-10-06

### Writing + Projects hub

- Added `/writing` and `/projects`, plus a Friday email line on posts. Posts are TSX files in `content/writing` (no new packages). Drafts are hidden in production via `VERCEL_ENV` and left out of the sitemap.
- Published "428 places, almost no visitors". Two more posts are drafts: the Freshfolios pivot and the shipping playbook.
- Navbar cut to Work / Projects / About plus a More menu (Writing, Playground, Links). Writing and Projects pages use Inter only.
- Rewrote all posts and page intros in a simple, casual voice after the first draft read too writerly.
- Accessibility pass from a subagent UI review. Real bug found: `bg-[var(--card)]/90` compiles to nothing, so the mobile nav pill had no background.

### Facts checked before publishing (PostHog, Supabase, Vercel, 6 Oct)

- Interesting Places: 428 places (India and Singapore; Malaysia has none published, 7 pending), 90 visitors in 30 days, 82 of them direct, 10 concierge requests, about 7 months since the first commit.
- The Telegram bot only accepts the owner. The public submit form has had no submissions. No public email signup exists (one subscriber row, no public insert).
- The `/projects` visitor count and Post 1's numbers are a snapshot and will go stale.

### Open

- Decide whether Malaysia goes back on `/projects` and the posts. It stays on the Playground page and in the Adi.Os chatbot.
- Posts 2 and 3 have placeholders to fill. Post 2 also still says the affiliate content was cut and that teardowns are public; neither matches the live Freshfolios site.
- A Pune city guide may already exist, which affects Post 1's "starting with Bangalore".
- Build a real email signup (Supabase) so the Friday line can go live.
- Pre-existing: `website-redesign` and `year-in-review` are missing from `/work` and the sitemap; `interestingplaces-video.mov` (6.5MB) needs re-encoding to `.webm`.

---

## 2026-10-07

### Freshfolios studio launch (separate repo: adityaoswal77/freshfolios.com)

- Merged the studio redesign to main (PR #2), so freshfolios.com becomes the studio and the old directory homepage moves to `/resources`.
- Copy check before merging: removed two home-page links to unbuilt pages (`/industries`, `/services/investor-relations-website`) and a Services line that pointed to results that don't exist yet. `tsc`, `pnpm build` and `seo:check` pass.
- Left for the owner to confirm: reply-time, 30-day fix-window, fixed-price and team-size wording in `src/data/studio.ts`, and the About page origin line.
- `studio.freshfolios.com` is a separate Vercel project and still needs a redirect to freshfolios.com.

### Projects page

- Added Puzzle Gallery (puzzlegallery.vercel.app) to `/projects`: a searchable list of daily puzzle games. The count (100 puzzles, 12 categories) comes from `data/puzzles.ts` in the puzzle.gallery repo as of 27 Sep, so it needs updating when puzzles are added. Status is "Live", taken from the request rather than checked, because the site is blocked from the sandbox.

---

## 2026-10-23

### Homepage and work redesign (staging branch, not on main yet)

Light mode wasn't getting traction, so the homepage and `/work` were reworked over 16–23 Oct. Everything is on the `staging` branch and a Vercel Preview; `main` is untouched.

- **Three directions first** (16 Oct): built `/directions/specimens`, `/directions/list` and `/directions/desk` side by side with three parallel Sonnet agents, from Mobbin and recent.design references (Godly now redirects to recent.design). They were `noindex` prototypes and were deleted on 1 Nov, before the production deploy.
- **Live specimen cards** were tried on `/work` and the homepage and rejected as too bright and childlike. The original `WorkCard` came back, toned down: soft green wash instead of saturated stops, slower drift, fainter borders, gentler hover, glass arrow chip. On touch screens the description and arrow now show without hover.
- **Light mode retheme** (20 Oct), inspired by spade.com: white page, mint hero panel, near-black green ink `#090F05`, forest `#18280E`, one lime accent `#B2EB76`, Faculty Glyphic headings, Geist Mono labels. About 45 files had the old ink, cream, lavender and tangerine hex values swapped. Dark mode is unchanged.
- **Hero line graphics**: `components/LineGraphics.tsx`. A scroll band with the same label cards was added then removed (22 Oct) because it read as a second hero. Dark mode got the same floating cards (23 Oct).
- **Forest dark mode** was tried locally (`#18280E`, then a darker `#0E1A08`) and dropped; dark stays black.
- **Adi.Os chat** is now a floating card instead of a full-height sidebar, modelled on yinyeeho.com's Sesame chat. The chat button stays on screen and becomes a close button while it is open. "Powered by Claude" removed.
- **Clipped "J"**: headings with an `overflow-hidden` word reveal cut off descenders in Faculty Glyphic. Fixed with `pb-[0.2em] -mb-[0.2em]` on each word span and a GSAP start offset of 140%.

### Chat outage

- NVIDIA ended life for `meta/llama-3.1-8b-instruct` on 2026-08-26 and returns `410 Gone`, so the chat has been broken since then on every environment that had a key.
- `streamText` reports API errors through `onError` and ends `textStream` without throwing, so the route's `catch` never ran and the chat showed nothing. An empty stream now counts as failure and sends the fallback message.
- Model is now `nv-mistralai/mistral-nemo-12b-instruct`, overridable with `NVIDIA_CHAT_MODEL`. Checked that it exists on NVIDIA's API (a dummy key gets 403, the old model 410). Not checked end to end: there is no key in the local environment, and the Preview environment may not have one either.

### Chat provider chain and production deploy (1 Nov)

- NVIDIA kept breaking, so `app/api/chat/route.ts` now tries Cloudflare Workers AI first (`llama-3.1-8b`, then `llama-3.3-70b`), then NVIDIA, then the fallback message. `CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_API_TOKEN` were added in Vercel for Production, Preview and Development.
- Production had still been running the old build, so chat returned an empty stream online. Deployed the `staging` code with `vercel --prod` (project linked with `vercel link`); a live question to Adi.Os got a real answer afterwards.
- Deployed from the working folder, not from a git branch, so production only matches git once these changes are committed.
- Removed the full-screen globe intro (`components/PageLoader.tsx`): it forced a 2.5 s minimum plus fades on every hard load and hid the page behind it while nothing was loading. `GlobeLoader` stays as the route-level `app/loading.tsx` fallback.
- Removed the `▸` marker from the hero label cards.
- Status changed to open to work after the AliveCor role ended on 28 Oct 2026: hero card now reads "Status / Open to work", site description, `/aboutme` status and role dates, and the chatbot prompt were updated. The case studies, logo marquee and `/career-odyssey` timeline were left as past work.
- A real Cloudflare account ID and token had been pasted into `.env.example`. Blanked before committing. Treat that token as exposed and rotate it.

### Dev notes

- A webpack error (`__webpack_modules__[moduleId] is not a function`, then `Cannot find module './873.js'`) came from running `npm run build` while `npm run dev` was running; both write `.next`. Stopping dev, deleting `.next` and restarting fixed it.
- Added `.env.example` and a gitignored `.env.local` placeholder.
- Dark hero cards were checked at 1440x900 and 1280x720: they sit in the side margins, clear of the headline.

### Open

- The redesign is live in production and `staging` is merged into `main` (fast-forward, 1 Nov). Push `main` to trigger a git-based production deploy.
- Rotate the Cloudflare API token and update it in Vercel.
- Fill `CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_API_TOKEN` into the local `.env.local` to test chat locally.
- Update the resume Google Doc for the 28 Oct end date.
- Case-study fixes (Year in Review images, unconfirmed stats on Neon Fintech and Website Redesign) are in PR #17, separate from this work.

---

## 2026-11-24

### Link previews (share images)

- Ran `npx skills@latest add joshpuckett/skills` and set up its `link-previews` skill. It lives in `.agents/skills/link-previews`, symlinked into `.claude/skills`, with `skills-lock.json`.
- Built the setup the skill describes: `og-images.json` manifest, `og/sources/`, templates (Plate, Poster, Inset) in `lib/link-previews/templates.tsx`, title fitting and an in-browser capture, a dev-only tool at `/link-previews`, and save, upload, video and source endpoints. No new dependencies.
- Dev-only: the tool and endpoints are `*.dev.tsx` / `*.dev.ts` files that `next.config.js` only includes for `next dev` (`pageExtensions` by build phase). `HideOnInstead` also hides the nav, footer and wandering character on `/link-previews`.
- Fonts: the capture needs a readable `@font-face`, and the `@import` in `globals.css` is cross-origin, so the tool adds its own `<link crossorigin>` for Faculty Glyphic.
- Choices made with Aditya: Faculty Glyphic for titles, include the noindex pages (`/instead`, `/instead/prototype`, `/flex`) and the public pages missing from the sitemap, home as a dark sheet of four work mockups.
- 20 pages saved. Type-only: `/work`, `/writing`, `/projects`, `/links`, `/changelog`, `/flex`, `/instead`, `/instead/prototype`, the post, and three case studies (neon-fintech and website-redesign only have placeholder renders, year-in-review's images are missing from `public`).
- Wiring: `linkPreview(path, { title, description })` in `lib/link-previews/metadata.ts` for pages and layouts, `shareImage("/")` for the root layout. `/links` and `/career-odyssey` got layouts with a title and description. The published post uses its saved image; drafts keep the old `opengraph-image.tsx`.
- Checked: `tsc` and lint clean on the new files, every page's og and twitter tags, saved PNGs are 2400×1260 and serve as `image/png`, and the tool page and every endpoint return 404 from `next start`. The full `next build` fails in this sandbox on `app/icon.tsx` (it fetches cdn.jsdelivr.net, which is blocked here), so production was checked on a copy without that route.
- Not tested: upload, drag and drop, and video, since there were no new real files to use.
- Sitemap vs manifest: the sitemap lists 10 of the 20 pages. Three are noindex on purpose; the other seven were already missing from it.

### Two concept case studies

- Added `/work/ai-tax-workspace` and `/work/rental-academy-website`, written from the owner's two walkthrough transcripts, a deck, design files and a coded landing page. Both are generic and labelled Concept: no company, product, founder, city, price or count from the source briefs, no testimonials.
- Process: one Opus planner wrote the flow, then Sonnet workers ran in parallel with strict file ownership (two researchers, three screenshot makers, two page writers, a private documentation writer). The orchestrator checked every image by eye, ran a banned-term sweep over the diff and fixed what the workers got wrong or could not verify.
- Screenshots: the clickable prototype and five design directions were re-skinned with a neutral wordmark and neutral client names before capture; the landing page was run from a scratch copy with the traceable text, founders section, metrics and testimonials removed. Each capture script asserts that no banned term is left on the page.
- Fixes after review: a sentence about professional guidance on AI was removed because its source was never opened, "most" became "many", and a claim about when the Continue button is disabled was corrected against the code.
- Share images saved for both, work cards added (they also appear in the home grid because one list feeds both), sitemap updated.
- Checked: `tsc`, lint, banned-term sweep, browser check at 1440 and 390 in light and dark with reduced motion (no overflow, broken images or console errors), og tags. Not checked: the full production build still fails in this sandbox on an unrelated route; research sources could not be opened here.
- Source material (briefs, transcripts, links, name map) is in a private Notion page, not in this repo.
- Tax prototype: the existing clickable prototype was re-branded in place (wordmark "workspace", Pro pill dropped, neutral client names, internal "instead" identifiers renamed), given a neutral route at `/work/ai-tax-workspace/prototype` with its own share image, and linked from the tax case study. `/instead/prototype` keeps working with the same component. The rental prototype is a cleaned copy of the coded Vite site (prices, cities, counts, founders, quotes and its case-study page removed, checked route by route and through all booking steps) hosted on Cloudflare Pages and linked from the rental case study. The cleaned source was pushed to `main` of the private casestudy repo and the Pages project builds from it (it first ran with empty build settings and briefly served the raw repo files, and some of those stayed cached at the edge, so the project was recreated as `rental-academy-site` with `pnpm build` / `dist` / `NODE_VERSION=22` and the old project, `rental-academy-prototype`, was deleted). The case study links to `rental-academy-site.pages.dev`.

---

## 2026-12-21

### Instead concept case study named after the company

- `/work/ai-tax-workspace` now carries the company name, in the style of rachelchen.tech ("OpenAI x Hardware", tagged Concept): "Instead x AI Workspace" on the work card, the page hero and the page and prototype metadata. This reverses the Nov 24 rule to keep the tax page generic. The route and slug are unchanged.
- The copy calls the product Instead (hero description, Context section, home-screen alt text). Still no founder, price, count or testimonial from the brief, and the "Concept / Not shipped, not tested with users" label stays.
- The clickable prototype's wordmark reads "Instead" (`components/instead/Prototype.tsx`, shared with `/instead/prototype`). Client names inside it stay neutral.
- Retook the five final screens (`home`, `client-scoped`, `needs-you-thread`, `start-workflow-menu`, `workflows-tab`) from the prototype with Playwright at 1440×900 and 2x, with the Next.js dev badge and scroll bar hidden, and swapped them in as same-size webp. The five `direction-*` exploration images still show the old neutral mark.
- The Rental Academy case study stays generic.
- Not done: the case study's share image (`work-ai-tax-workspace` in `og-images.json`) still has the old "AI Tax Workspace" title and needs re-saving in `/link-previews`.
- Checked: `tsc`, hero at 1440 in the browser. Not checked: full production build.

---

## 2026-12-29

### Review and fixes

Chat

- The route now accepts only user and assistant text turns, caps the body, reply length and requests per visitor, and returns 400 instead of 500 for a malformed body.
- A provider that never answers no longer blocks the next one (12s to start), SDK retries are off (all providers failing took 18s to reach the fallback, now under a second), and a reply stops generating when the visitor leaves.
- Chat logs carry the conversation id, so messages from one chat can be grouped, and no IP address.
- `/api/admin/logs` pages through every log, for both listing and purging.
- "Reopen the chat to start a fresh conversation" now works. The card stays mounted, so the 10 messages used to stick until a page reload.

Site

- `next build` no longer needs `cdn.jsdelivr.net`: the icon's joystick is inlined in `app/icon.tsx`. This was the failure noted in the entries of 24 Nov and 21 Dec.
- `/playground` had the homepage as its canonical URL and its title repeated the name. The structured data still listed AliveCor as the employer and linked the wrong GitHub profile.
- On phones the Playground colour picker sat on top of the chat button, and two Playground pages scrolled sideways. Between 768 and 1279px the pause control covered part of the nav, so it now sits below it.
- Neon Fintech had near-black text on black in dark mode. Coloured labels on `/links` and `/changelog` were below 3:1 in light mode.
- Two back links labelled Playground went to `/work`, and the Design System page's "Year In Review" link did too.
- Keyboard and screen reader: Playground photos can be opened from the keyboard, the lightbox, zoomed images and the chat return focus when closed, chat replies are announced, and the skills toggle on `/aboutme` keeps focus.
- Reduced motion now also covers seven page heroes, `/links`, the dark hero shader and the resting character.

Docs

- Added `docs/ARCHITECTURE.md` and replaced the March snapshot in `.claude/context.md` with a pointer to it. README corrected (status, default theme, chat providers).

Checked: `tsc`, lint, a full production build, 25 routes at 1440 and 390 in light and dark, and the chat and logs routes against local stand-ins for the providers and the log store. Not checked: the live providers and the live log store.

---

## 2026-12-30

### Visitor numbers with PostHog

- `instrumentation-client.ts` loads `posthog-js` (1.368.0) in its own chunk and counts one pageview per page, in-app navigation included. Shared first-load JS is unchanged (102 kB).
- Needs `NEXT_PUBLIC_POSTHOG_KEY` in Vercel, Production only. Without it nothing loads, so previews and local runs send nothing.
- Session recording is switched off in the code, because it is on by default in the PostHog project.
- Vercel Analytics stays. Its numbers can't be read through an API on the free plan, which is why PostHog was added.

Checked: `tsc`, a production build, and both kinds of navigation in a browser against a local stand-in for PostHog.
