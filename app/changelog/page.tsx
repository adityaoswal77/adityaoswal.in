import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

type ChangeType = "fix" | "feat" | "refactor" | "perf" | "content" | "seo" | "security";

interface Change {
  description: string;
  type?: ChangeType;
}

interface Entry {
  date: string;
  hash: string;
  title: string;
  changes: Change[];
}

const CHANGELOG: Entry[] = [
  {
    date: "2026-12-21",
    hash: "774ee8e",
    title: "Tax case study now names Instead",
    changes: [
      { type: "content", description: "The AI workspace case study is titled \"Instead x AI Workspace\", tagged Concept, and the copy names the product it was designed for" },
      { type: "content", description: "The clickable prototype shows the Instead wordmark, and the five final screens on the page are retaken to match" },
    ],
  },
  {
    date: "2026-11-24",
    hash: "f9259a6",
    title: "Clickable prototype on the rental case study",
    changes: [
      { type: "feat", description: "The rental website case study now links to a live version of the coded page. It opens in a new tab" },
      { type: "content", description: "The hosted copy leaves out prices, people and quotes, and is hidden from search" },
    ],
  },
  {
    date: "2026-11-24",
    hash: "32589f6",
    title: "Clickable prototype on the tax case study",
    changes: [
      { type: "feat", description: "The AI workspace case study now links to its clickable prototype. It opens in a new tab and has its own share image" },
      { type: "content", description: "The prototype uses a generic product name and neutral client names" },
    ],
  },
  {
    date: "2026-11-24",
    hash: "4f85cf1",
    title: "Two new case studies",
    changes: [
      { type: "feat", description: "Two concept case studies are up: a chat-first AI home screen for tax professionals, and a landing site with a booking flow for a short-term rental academy. Both say plainly that they are concept work, not shipped and not tested with users" },
      { type: "content", description: "The screens use neutral names, and the original page's testimonials, founder section and figures are left out. Where something was drafted with AI or not built, the page says so" },
      { type: "seo", description: "Both have their own share image, sitemap entry and work card. The Work page gets Product Design, Concept and Web Design filters" },
    ],
  },
  {
    date: "2026-11-24",
    hash: "2fa7dca",
    title: "Every page has its own link preview",
    changes: [
      { type: "seo", description: "Sharing a link now shows an image made for that page instead of one photo for the whole site. Each public page has its own share image in the site's type and colours, built from the page's own imagery, and pages without a strong image get a clean type-only card" },
      { type: "seo", description: "Open Graph and Twitter tags now point to those images on every page, with the page's own title and description. The Links and Career Odyssey pages had no metadata of their own and now have a title and description" },
      { type: "feat", description: "A local-only tool at /link-previews lets me edit each title, crop the image and pick a template, then saves the images as static files. It does not exist in production" },
      { type: "refactor", description: "The generated per-post image is now only a fallback, used for posts that don't have a saved image yet" },
    ],
  },
  {
    date: "2026-11-01",
    hash: "a15bd26",
    title: "Redesign merged into main",
    changes: [
      { type: "refactor", description: "The staging branch is merged into main, so main now matches what is live: the green and white light mode, the floating Adi.Os chat with its Cloudflare and NVIDIA provider chain, the open-to-work status, and no globe intro. Deploying from main no longer rolls the redesign back" },
    ],
  },
  {
    date: "2026-11-01",
    hash: "a65e13c",
    title: "Redesign and chat fix go live; the site now says open to work",
    changes: [
      { type: "fix", description: "The Adi.Os chat tries Cloudflare Workers AI first and NVIDIA second, and shows a fallback message if both fail. The old production build was still on the retired NVIDIA model, so chat returned nothing online" },
      { type: "feat", description: "The green and white light mode, calmer work cards, dark hero label cards and floating chat card are now in production" },
      { type: "content", description: "The hero card, site description, About page and chatbot now say open to work, freelance and new roles. The AliveCor role ends Oct '26" },
      { type: "perf", description: "Removed the full-screen globe intro that held every page back for at least 2.5 seconds. The globe now only shows while a route is genuinely loading" },
      { type: "refactor", description: "Removed the marker before hero card labels and deleted the unused redesign prototypes" },
    ],
  },
  {
    date: "2026-10-23",
    hash: "509c180",
    title: "Chatbot fixed after NVIDIA retired its model; failures now show a message instead of nothing",
    changes: [
      { type: "fix", description: "NVIDIA ended life for meta/llama-3.1-8b-instruct on 26 August and answers every request with 410 Gone, so the Adi.Os chat has been silent since then. The route now uses nv-mistralai/mistral-nemo-12b-instruct, and `NVIDIA_CHAT_MODEL` lets me change it in Vercel without a code change" },
      { type: "fix", description: "The AI SDK reports API errors through a callback and ends the text stream without throwing, so the fallback message never ran and the chat just showed nothing. An empty stream now counts as a failure and sends the fallback" },
      { type: "refactor", description: "Removed the \"Powered by Claude\" line from the chat card" },
    ],
  },
  {
    date: "2026-10-23",
    hash: "38a572a",
    title: "Chat is now a floating card, the dark hero gets the label cards, and the clipped J is fixed",
    changes: [
      { type: "feat", description: "Adi.Os is a floating card at the bottom right (a bottom sheet on phones) instead of a full-height sidebar: avatar header, tinted greeting, suggestion chips, a rounded input with a square send button, and Escape to close. The page stays usable while it is open, and the chat button turns into a close button" },
      { type: "feat", description: "The dark hero shows the same four corner-ticked label cards as light mode (role, company, focus, location). They drift on scroll and follow the cursor slightly, only at wide screens, and stay still with reduced motion" },
      { type: "fix", description: "Headings that reveal word by word clipped the tail of the J in PROJECTS (and the p and y in other words) because each word sits in an overflow-hidden box. The boxes now have bottom padding with a matching negative margin, so descenders fit and line spacing is unchanged. Applied to the homepage, /work and the footer" },
    ],
  },
  {
    date: "2026-10-20",
    hash: "a70cb12",
    title: "Light mode redesigned: green and white, line graphics, new heading font",
    changes: [
      { type: "feat", description: "Light mode moves from pastels and tangerine to a green and white palette inspired by spade.com: a white page, near-black green ink, a mint hero panel, forest buttons with lime text, and one lime accent. Dark mode keeps its black look" },
      { type: "feat", description: "The light hero has a masked grid, ruler ticks on the page edges and floating label cards, with a lime highlighter under \"Product designer\". Headings use Faculty Glyphic and small labels use Geist Mono" },
      { type: "refactor", description: "About 45 files had the old ink, cream, lavender and tangerine colour values swapped for the new palette, so inner pages follow the new theme. The per-project card tints are now four greens" },
      { type: "refactor", description: "A forest band with the same label cards was added below the logos, then removed on 22 October because it made the homepage read as two heroes" },
    ],
  },
  {
    date: "2026-10-20",
    hash: "942cfd9",
    title: "Work cards toned down: softer gradients, calmer hover, readable on touch",
    changes: [
      { type: "refactor", description: "Light card gradients are a soft wash of each project's tint instead of saturated stops, with a slower drift, fainter borders and a smaller hover lift. Dark cards use a faint accent glow. The arrow chip is a small glass circle instead of a solid disc" },
      { type: "fix", description: "On touch screens the description and arrow are visible without hover, and the mockup is no longer blurred" },
      { type: "fix", description: "The /work glow was sized to 100vw, which caused horizontal scroll on phones. It now matches the page width" },
      { type: "content", description: "Freshfolios is described as a design studio for listed Indian companies, and Interesting Places as a handpicked, veg-friendly guide to places to eat in India and Singapore" },
    ],
  },
  {
    date: "2026-10-16",
    hash: "39fdd9b",
    title: "Three redesign directions built as hidden prototypes",
    changes: [
      { type: "feat", description: "/directions/specimens (interactive project cards), /directions/list (a typographic project list with cursor-following previews) and /directions/desk (draggable polaroids and stickers) were built side by side to compare. They are hidden from search engines and meant to be deleted once a direction is chosen" },
      { type: "refactor", description: "Removed unused imports and a duplicate GSAP plugin registration from the homepage" },
    ],
  },
  {
    date: "2026-10-06",
    hash: "6c302e3",
    title: "Navbar cut down to four links and a More menu; writing and projects pages use one font",
    changes: [
      { type: "refactor", description: "Desktop nav went from seven links to Work, Projects and About plus a More menu holding Writing, Playground and Links. Home is gone from the bar since the logo already links home. The menu is a Headless UI Menu (already a dependency), so it is keyboard accessible" },
      { type: "fix", description: "The mobile menu pill had no background because `bg-[var(--card)]/90` compiles to nothing in Tailwind 3 (opacity modifiers on CSS vars are dropped), and the open menu panel let page text show through. Both now use a solid background" },
      { type: "fix", description: "Menu button had no visible keyboard focus, and the active nav state missed nested routes like /writing/<slug> and had no aria-current. All three fixed" },
      { type: "refactor", description: "Writing and Projects pages use the body font (Inter) only. The serif page titles, small mono labels and all-caps headings are gone from those pages" },
    ],
  },
  {
    date: "2026-10-06",
    hash: "3cdd835",
    title: "Writing section and Projects page added — the site is now a hub for what I build",
    changes: [
      { type: "feat", description: "/writing: a single narrow column of posts (title and date), post pages with a Read next list, a per-post share image, canonical and article metadata. Posts are TSX files in `content/writing`, so no markdown or MDX parser was added. Drafts show on local and preview builds and are hidden in production, including from the sitemap" },
      { type: "feat", description: "/projects: Interesting Places and Freshfolios, each with a one-line description, status, one number, the live link, a case study link and any related posts. Unfilled placeholder values are hidden in production" },
      { type: "feat", description: "A Friday email line sits at the end of every post. It stays hidden until there is a real signup URL, since no public signup exists yet" },
      { type: "content", description: "First post, 428 places, almost no visitors, is live in a plain, casual voice. Two more posts are written as drafts" },
      { type: "content", description: "Numbers and claims were checked against PostHog, Supabase and Vercel before publishing: the Telegram bot is an owner-only tool rather than community intake, and there is no public email signup yet. Malaysia currently has no published places, so /projects and the posts say India and Singapore" },
      { type: "seo", description: "/blogs now redirects to /writing. Writing and Projects are in the sitemap" },
      { type: "fix", description: "Accessibility pass on the new pages: link underlines that passed 3:1 contrast in both themes, screen-reader text for new-tab and per-project links, list semantics kept in Safari, and scroll padding so focused links are not hidden under the fixed nav" },
    ],
  },
  {
    date: "2026-08-11",
    hash: "landing-page-perf-pass",
    title: "Landing page lag traced and fixed — repaints, layout thrash, and wasted WebGL work",
    changes: [
      { type: "perf", description: "Work card idle-drift gradient (light and dark) was animating `background-position` on every visible card simultaneously, forcing a full repaint each frame — switched to a `translate3d` transform on an oversized child layer instead, same visual drift, now GPU-composited" },
      { type: "perf", description: "Work card video mockups had bare `autoPlay loop`, so an off-screen video (6.5MB) downloaded and decoded in full during landing-page load and kept decoding once scrolled past — now `preload=\"none\"` with an `IntersectionObserver` gating play/pause, and a still frame under `prefers-reduced-motion`" },
      { type: "perf", description: "The wandering mascot (mounted globally, so this ran on every page) wrote `style.left`/`style.top` every animation frame, forcing a layout plus a repaint of its drop-shadowed sprite — switched to `translate3d`" },
      { type: "perf", description: "Dither WebGL hero background had `antialias` and `preserveDrawingBuffer` on, both allocating/resolving a full extra framebuffer per frame for a canvas nothing reads back and whose output is quantized by the dither pass anyway (no edges to smooth) — both off, zero visual change" },
      { type: "perf", description: "Hero's light-mode edge-fade blur ring was `backdrop-blur`-ing the full viewport before a mask hid the already-fully-transparent center — filter runs before mask, so the center was blurred for nothing; added a `clip-path` cutout over that dead area. Bottom frosted-glass band dropped a redundant second stacked blur layer (was compounding two full-resolution blur passes into a ~4.5% larger radius near the bottom edge, where the gradient underneath already does the work)" },
      { type: "fix", description: "Character's per-frame hover poll (checks only the small sprite hitbox) was fighting real DOM hover once actually hovering, causing a new \"pause here\" bubble below the speech bubble to vanish before a click registered — poll now defers to native hover once truly hovering, and a dead `mb-2` gap between bubble and button (outside any hoverable element) that caused the same symptom is now `pb-2`, inside the hover box" },
      { type: "fix", description: "Reduced-motion users could get the character's leg-cycle animation stuck running forever after a single hover, despite the character never actually moving (the walk loop that drives position never starts under reduced motion, but `isWalking` was still being set true) — `pickNewTarget()` now gates on reduced motion at every call site" },
      { type: "content", description: "Not fixed: `interestingplaces-video.mov` (6.5MB) still needs re-encoding to `.webm` — blocked on `ffmpeg` not being available on this machine" },
    ],
  },
  {
    date: "2026-08-07",
    hash: "design-system-case-study-live",
    title: "Design System case study made discoverable — was built but never linked anywhere",
    changes: [
      { type: "fix", description: "Found the case study missing from `lib/data.ts` PROJECTS and `app/sitemap.ts` — it had a real page and metadata but no card on /work and no sitemap entry, so it was unreachable by browsing and invisible to search crawlers. Added both." },
      { type: "content", description: "Dropped \"Kardia\" from the case study title — hero now reads \"Design / System\" (was \"Kardia / Design System\"), browser tab title is \"Design System — Alivecor\" (was \"Kardia Design System — Alivecor\"), background watermark word updated to match" },
      { type: "feat", description: "Added a /work card for it — Design System category, teal accent, frameless landscape mockup of the button spec sheet bleeding off the card fold" },
    ],
  },
  {
    date: "2026-08-07",
    hash: "aboutme-resume-sync",
    title: "About page work history and skills synced against the current resume",
    changes: [
      { type: "content", description: "Re-mapped Experience role ownership to match the resume: KardiaStation Mobile and KardiaRx mobile ownership moved to the current Product Designer role; Associate role scoped to KardiaComplete plus KardiaRx collaboration, not ownership" },
      { type: "content", description: "Corrected the EKG report redesign savings figure from an unconfirmed \"$100K+\" to the resume-confirmed \"$200K+\" annually, and added the Kardia Mobile Design System and AI-tooling bullets with resume-confirmed adoption scope" },
      { type: "content", description: "Added resume-listed skills/tools missing from the page: Product Strategy, Data Analysis, Git, Supabase, Vercel, UserInterviews" },
      { type: "fix", description: "Hero role label corrected from \"Designer\" to \"Product Designer\" to match the resume title" },
    ],
  },
  {
    date: "2026-08-07",
    hash: "kardia-ds-real-exports",
    title: "Kardia Design System case study: last placeholder swapped for a real export",
    changes: [
      { type: "content", description: "Replaced the Problem section's placeholder account-deletion exhibit (`/assets/img1.jpg`) with a real export — a KardiaCard Tutorial popup screenshot showing 8 variants of the same component side by side in the file" },
      { type: "content", description: "Rewrote the exhibit copy to match what the new image actually shows: two competing step-navigation patterns, a literal unfilled `TEXT` button label on 4 of 8 variants, and inconsistent close/illustration treatment — dropped the prior account-deletion-specific facts (`Action_Button/OLDandCrusty` layer, hardcoded hex) that no longer applied to this exhibit" },
      { type: "content", description: "Synced `CLAUDE.md` and `kardia-design-system-deck.md` — the case study now has zero placeholder images, all exhibits pull from `/assets/kardia-ds/`" },
    ],
  },
  {
    date: "2026-08-04",
    hash: "kardia-ds-case-study",
    title: "Kardia Design System case study built out from a Hero + \"coming soon\" placeholder",
    changes: [
      { type: "feat", description: "Ported the full Kardia Design System case study from the user's Figma deck — Context, Problem, System, Color Foundations, Typography, Buttons, Tokens in Code, Process, Impact, and Learnings, 10 sections total" },
      { type: "refactor", description: "Rewrote the page's layout from bordered/tinted card grids to the site's existing paragraph + plain bullet convention (single-column, `divide-y` rhythm) — matches `guest-user`, not a slide-deck look" },
      { type: "content", description: "Rewrote section titles as literal labels (\"Context\", \"The Problem\", \"Typography\"...) instead of the source deck's marketing-style sentence headlines" },
      { type: "content", description: "Stripped unconfirmed numeric stats ported from the deck (workflow/typeface counts, ROI percentages, dollar figures) — kept only structural spec facts (token hex values, px sizes) and the timeline confirmed in chat" },
      { type: "fix", description: "Hero credit corrected to Lead Designer / 4 Weeks with a design-contractor mention, replacing the deck's placeholder \"Aditi\" attribution and the page's stale \"4 Months\" framing" },
      { type: "content", description: "Delete-account-modal and pre-DS button mockups are temporary `next/image` placeholders (`/assets/img1.jpg`, `/assets/img2.jpg`) pending the real exports" },
    ],
  },
  {
    date: "2026-08-01",
    hash: "hero-simplify-quote-cleanup",
    title: "Simplified homepage hero, redesigned Collaborations, removed fabricated case-study quotes",
    changes: [
      { type: "refactor", description: "Homepage hero (light mode) simplified — removed the animated PastelField gradient backdrop, atmospheric glow, and marker-highlight underline; CTA/heading accent/badge dot switched from tangerine to a one-off blue (#2554EB) per feedback that the original had too much going on" },
      { type: "fix", description: "Hero intro GSAP timeline referenced a descriptionRef pointing at an element removed from the JSX in an earlier pass — the dangling null target stalled the whole entrance animation; ref removed" },
      { type: "feat", description: "Collaborations (\"companies I've worked with\") section redesigned as a slow-scrolling marquee of equally-spaced rectangle logo cards on the section's off-white/black background, instead of bare logos" },
      { type: "content", description: "Removed fabricated attributed pull-quotes (\"— Product Lead\", \"— Marketing Director\", etc.) from Year in Review, Kardia Design System, Website Redesign, and Neon Fintech case studies — nobody said these; quotes should never be invented" },
      { type: "refactor", description: "Year in Review's Strategy and Challenge sections rewritten from 3/4-card grids into a single paragraph followed by a plain bullet list; bullets switched from dot+margin spacing (uneven when items wrapped) to a divide-y border rhythm for consistent spacing regardless of line count" },
      { type: "feat", description: "Work page card mockups now support video files (.mov/.mp4/.webm) via an autoplaying muted <video>, same blur/sharpen hover reveal as image mockups — Interesting Places card now shows its demo video instead of the skeleton placeholder" },
    ],
  },
  {
    date: "2026-07-02",
    hash: "nvidia-llama",
    title: "Adi.Os chatbot switched to Llama 3.1 8B via NVIDIA API",
    changes: [
      { type: "refactor", description: "Replaced Anthropic claude-haiku with meta/llama-3.1-8b-instruct via NVIDIA's free API — same chatbot experience, no API cost" },
      { type: "refactor", description: "Swapped @ai-sdk/anthropic for @ai-sdk/openai (v3) pointed at integrate.api.nvidia.com — uses .chat() to target the Chat Completions endpoint" },
    ],
  },
  {
    date: "2026-05-19",
    hash: "playground-gallery",
    title: "Playground gallery — dense grid, lightbox navigation & work card spotlight",
    changes: [
      { type: "feat", description: "Playground gallery grid now uses CSS grid-auto-flow: dense — backfills gaps left by wide/tall items automatically" },
      { type: "feat", description: "Lightbox prev/next chevron arrows overlaid inside the image — navigate without closing" },
      { type: "feat", description: "Keyboard navigation in lightbox: ← → to browse, Escape to close" },
      { type: "feat", description: "Image counter (e.g. 3 / 11) shown in lightbox caption" },
      { type: "feat", description: "Work page cards: mouse-tracking radial spotlight follows cursor within each card using that project's accent color — replaces the static gradient opacity transition" },
      { type: "feat", description: "Work cards now reveal project description on hover (was never shown despite being in the data)" },
    ],
  },
  {
    date: "2026-05-18",
    hash: "e489bd1",
    title: "/r short link for resume",
    changes: [
      { type: "feat", description: "adityaoswal.in/r redirects directly to the Google Doc resume — faster to share than the full URL" },
    ],
  },
  {
    date: "2026-05-14",
    hash: "footer-reveal-fix",
    title: "Footer heading reveal — scroll-scrub replaced with entrance animation",
    changes: [
      { type: "fix", description: "Footer 'Let's build something crazy.' word reveal was stuck mid-animation because scrub:1 tied progress to scroll distance — replaced with a one-shot entrance animation (toggleActions play) so all words fully reveal as soon as the footer enters the viewport" },
    ],
  },
  {
    date: "2026-05-04",
    hash: "bf48a49",
    title: "Scroll-scrubbed reveals & work progress bar",
    changes: [
      { type: "feat", description: "Scroll-scrubbed word reveal on homepage BentoGrid, /work page, and footer — words slide up proportional to scroll position via GSAP scrub:1 (respects prefers-reduced-motion)" },
      { type: "feat", description: "ScrollProgress bar wired into /work layout — was previously only available in /playground" },
    ],
  },
  {
    date: "2026-05-03",
    hash: "utm-redirects",
    title: "UTM tracking short links",
    changes: [
      { type: "feat", description: "Add /linkedin, /twitter, /instagram, /github, /luma, /resume short links — each redirects to /?utm_source=<platform>&utm_medium=<type> for Vercel Analytics tracking" },
      { type: "seo", description: "utm_medium set per platform type (social, profile, event, document) for richer traffic segmentation in analytics" },
    ],
  },
  {
    date: "2026-04-27",
    hash: "86ac50a",
    title: "Adi.Os — security, rate limiting, logging & content updates",
    changes: [
      { type: "feat", description: "Persist chat logs to Vercel Blob (logs/YYYY-MM-DD/*.json) — permanent storage, zero cost, fire-and-forget so it never slows the stream" },
      { type: "feat", description: "Protected /api/admin/logs endpoint — filter by date, paginate, and purge old entries via DELETE" },
      { type: "feat", description: "10-message session rate limit with X/10 counter in the UI; input swaps to a friendly note when the limit is hit" },
      { type: "security", description: "XSS fix: renderWithLinks now only allows https:// URLs, blocking javascript: and data: URI injection from model output" },
      { type: "security", description: "Server-side request validation: reject malformed bodies, cap message history to 10, truncate each message to 500 chars" },
      { type: "security", description: "System prompt hardened against prompt injection, persona switching, jailbreaks, and system prompt disclosure" },
      { type: "fix", description: "Resume link in chatbot now renders as a clickable hyperlink; Navbar resume button fixed from stale Google Drive folder to correct Google Doc URL" },
      { type: "content", description: "Certifications in Adi.Os system prompt updated from LinkedIn — 9 certs with issuers and dates (was 3-item stub)" },
    ],
  },
  {
    date: "2026-04-27",
    hash: "09b1440",
    title: "WanderingCharacter — pause toggle & ambient speech bubbles",
    changes: [
      { type: "feat", description: "Add pause/resume button (top-right, desktop only) — docks the pixel character to the bottom-center of the screen and stops wandering" },
      { type: "feat", description: "Pulsing ping ring on the pause button until first click; expands to show '— click to stop Adi.Os' for the first few seconds" },
      { type: "feat", description: "Character shows an intro speech bubble on mount: 'you can pause me by clicking on the top right'" },
      { type: "feat", description: "Character randomly pops a speech bubble every 8–15 s while wandering (suppressed when paused, hovering, or chatting)" },
      { type: "fix", description: "Clear random-exclamation state when opening chat so bubble can't flash back after drawer closes" },
      { type: "fix", description: "Reposition docked character on window resize so it stays centred at the bottom" },
    ],
  },
  {
    date: "2026-04-25",
    hash: "8434654",
    title: "Adi.Os — Claude-powered chat drawer",
    changes: [
      { type: "feat", description: "Add Adi.Os chat drawer — click the wandering pixel character to open a Claude Haiku-powered side panel and ask questions about Aditya" },
      { type: "feat", description: "Streaming responses via Vercel AI SDK v6 (TextStreamChatTransport + streamText)" },
      { type: "feat", description: "Resizable drawer on desktop — drag the left edge between 260–620px" },
      { type: "feat", description: "Mobile FAB at bottom-right opens the chat drawer on small screens" },
      { type: "feat", description: "Suggested prompts shown before first message; suggestions submit directly" },
      { type: "feat", description: "Playful error state: 'Aditya stepped out for coffee ☕'" },
      { type: "feat", description: "iOS safe-area-inset-bottom on drawer footer" },
    ],
  },
  {
    date: "2026-04-25",
    hash: "8266276",
    title: "Wandering character, hover letter images, footer redesign & site polish",
    changes: [
      { type: "feat", description: "Add pixel art WanderingCharacter — roams all pages, pauses on hover with a speech bubble and random exclamations" },
      { type: "feat", description: "Add AdityaHoverText — each letter in 'Aditya' on the hero crossfades to its corresponding image on hover, alternating between two versions" },
      { type: "feat", description: "Redesign Footer — 108 Supply-inspired layout with warm amber radial gradient, nav columns (Work/About/Playground/Links + Resume/LinkedIn/GitHub/Twitter), and a 4-column bottom info strip" },
      { type: "feat", description: "Light mode now uses a warm beige palette (#FAF8F5 bg, #1A1208 fg, #8A7B6F muted) instead of plain white" },
      { type: "refactor", description: "Toolstack section on About page: remove nested GlassIcons and GSAP animation, direct icon + label grid" },
      { type: "refactor", description: "Core Skills: physics view restored with monochrome pills; toggle added back between physics and clean pill-tag list view" },
      { type: "content", description: "WorkExperience descriptions synced with resume — added $100K savings metric, 21% CTR, DNG Technologies client, veritaslogistics.com, TypeScript in Frontend Intern entry" },
      { type: "content", description: "Updated skills list with current HR/ATS keywords: Design Tokens, Component Architecture, 0-to-1 Product Design, AI-Assisted Design, Healthcare UX, etc." },
      { type: "fix", description: "Resume link updated from Google Drive folder to correct Google Doc" },
    ],
  },
  {
    date: "2026-03-17",
    hash: "911e503",
    title: "Code quality pass, SEO & sitemap",
    changes: [
      { type: "fix", description: "Replace CDN-loaded GSAP with direct npm imports across all case study pages — eliminates flash of unanimated content" },
      { type: "fix", description: "Remove nested <main> tags in all work pages (layout already provides the landmark)" },
      { type: "fix", description: "Move gsap.registerPlugin(ScrollTrigger) to module level; remove per-component re-registration" },
      { type: "fix", description: "Remove unused Footer import, redundant ternaries, and dead commented code from homepage" },
      { type: "fix", description: "Fix scroll CTA button to use getElementById instead of querySelector('.bento-grid-section')" },
      { type: "fix", description: "Typo: 'Reachout' → 'reach out'" },
      { type: "refactor", description: "Move @types/three from dependencies to devDependencies; remove duplicate tailwind.config.js" },
      { type: "seo", description: "Add sitemap.ts and robots.ts for crawler discoverability" },
      { type: "seo", description: "Enrich layout metadata: keywords targeting UX Designer, Product Designer, Design Engineer, Nocode Developer searches" },
      { type: "seo", description: "Add JSON-LD Person schema with jobTitle, knowsAbout, worksFor, address, and sameAs social links" },
      { type: "seo", description: "Add OG image and Twitter card image to root metadata" },
      { type: "seo", description: "Create per-route layout.tsx for all 5 case study pages with targeted title, description, and canonical URL" },
    ],
  },
  {
    date: "2026-02-21",
    hash: "60be38b",
    title: "About me page, logos, collaborations, bug fixes",
    changes: [
      { type: "content", description: "Updated logos and collaboration data on homepage" },
      { type: "content", description: "Revised about me page copy and layout" },
      { type: "fix", description: "Updated favicon" },
      { type: "fix", description: "Fixed apostrophe lint error (&apos)" },
    ],
  },
  {
    date: "2026-02-18",
    hash: "ad1d475",
    title: "Interactive skills & collaborations sections",
    changes: [
      { type: "feat", description: "Added interactive skills section with physics-based gravity component to about me page" },
      { type: "feat", description: "Added collaborations section to about me page" },
    ],
  },
  {
    date: "2026-02-17",
    hash: "4b26d09",
    title: "Dither background mouse interaction & project card polish",
    changes: [
      { type: "feat", description: "Dither background now reacts to mouse movement" },
      { type: "refactor", description: "Refactored project data into a centralized data file" },
      { type: "fix", description: "Refined project card styling and hover states" },
    ],
  },
  {
    date: "2026-02-17",
    hash: "33ac7d4",
    title: "Full website redevelopment",
    changes: [
      { type: "feat", description: "Rebuilt entire site from scratch using Next.js 15, Framer Motion, Tailwind CSS, and Three.js" },
      { type: "feat", description: "New homepage with GSAP scroll animations and dithered background" },
      { type: "feat", description: "Case study pages for Kardia guest mode, design system, Neon Fintech, and website redesign" },
    ],
  },
];

const TYPE_STYLES: Record<ChangeType, { label: string; className: string }> = {
  fix:      { label: "fix",      className: "text-orange-700 dark:text-orange-400 border-orange-400/30 bg-orange-400/5" },
  feat:     { label: "feat",     className: "text-indigo-700 dark:text-indigo-400 border-indigo-400/30 bg-indigo-400/5" },
  refactor: { label: "refactor", className: "text-purple-700 dark:text-purple-400 border-purple-400/30 bg-purple-400/5" },
  perf:     { label: "perf",     className: "text-yellow-700 dark:text-yellow-400 border-yellow-400/30 bg-yellow-400/5" },
  content:  { label: "content",  className: "text-teal-700 dark:text-teal-400   border-teal-400/30   bg-teal-400/5"   },
  seo:      { label: "seo",      className: "text-green-700 dark:text-green-400  border-green-400/30  bg-green-400/5"  },
  security: { label: "security", className: "text-red-700 dark:text-red-400    border-red-400/30    bg-red-400/5"    },
};

export default function ChangelogPage() {
  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)] font-sans antialiased">
      <div className="max-w-3xl mx-auto px-6 py-32">

        {/* Header */}
        <div className="mb-20">
          <Link
            href="/"
            className="inline-flex items-center gap-2 mb-12 text-[var(--muted)] hover:text-[var(--foreground)] transition-colors font-mono text-[13px] uppercase tracking-widest"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Home
          </Link>

          <div className="flex items-center gap-3 mb-6">
            <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
            <span className="font-mono text-[13px] uppercase tracking-[0.2em] text-[var(--muted)]">
              adityaoswal.in
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tight text-[var(--foreground)] leading-[0.9] mb-6">
            Changelog
          </h1>
          <p className="text-[var(--muted)] font-medium text-lg max-w-xl leading-relaxed">
            A running log of updates, fixes, and improvements to this site.
            Synced with git commits.
          </p>
        </div>

        {/* Entries */}
        <div className="space-y-0">
          {CHANGELOG.map((entry, i) => (
            <div key={entry.hash} className="relative">
              {/* Timeline line */}
              {i < CHANGELOG.length - 1 && (
                <div className="absolute left-[7px] top-10 bottom-0 w-px bg-[var(--border)]" />
              )}

              <div className="flex gap-6 pb-16">
                {/* Dot */}
                <div className="flex-none mt-2.5">
                  <div className="w-3.5 h-3.5 rounded-full border-2 border-[var(--foreground)] bg-[var(--background)]" />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-baseline gap-3 mb-4">
                    <time
                      dateTime={entry.date}
                      className="font-mono text-[13px] text-[var(--muted)] tracking-wider"
                    >
                      {new Date(entry.date).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </time>
                    <a
                      href={`https://github.com/adityaoswal77/adityaoswal.in/commit/${entry.hash}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-[12px] text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
                    >
                      {entry.hash}
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  </div>

                  <h2 className="text-xl font-bold text-[var(--foreground)] mb-5 leading-snug">
                    {entry.title}
                  </h2>

                  <ul className="space-y-3">
                    {entry.changes.map((change, j) => (
                      <li key={j} className="flex items-start gap-3">
                        {change.type && (
                          <span
                            className={`flex-none mt-0.5 font-mono text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded border ${TYPE_STYLES[change.type].className}`}
                          >
                            {TYPE_STYLES[change.type].label}
                          </span>
                        )}
                        <span className="text-[var(--muted)] text-[15px] leading-relaxed font-medium">
                          {change.description}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer note */}
        <div className="border-t border-[var(--border)] pt-12 mt-4">
          <p className="font-mono text-[13px] text-[var(--muted)] tracking-wider">
            Older commits available on{" "}
            <a
              href="https://github.com/adityaoswal77/adityaoswal.in/commits/main"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--foreground)] hover:opacity-70 transition-opacity inline-flex items-center gap-1"
            >
              GitHub
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </p>
        </div>

      </div>
    </div>
  );
}
