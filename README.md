# adityaoswal.in

Personal portfolio for [Aditya Oswal](https://adityaoswal.in) — Product Designer & Design Engineer based in Bangalore. Open to work.

How the site fits together: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Stack

- **Framework**: Next.js 15 (App Router), React 19, TypeScript
- **Styling**: Tailwind CSS v3, light mode by default, dark via the toggle (`darkMode: 'class'`)
- **Fonts**: Inter (body), Geist (small headings), Instrument Serif (dark headings), Faculty Glyphic (light headings), Geist Mono (mono)
- **Animation**: GSAP, Framer Motion
- **3D / Physics**: Three.js, @react-three/fiber, @react-three/drei, Matter.js
- **Deployment**: Vercel

## Project Structure

```
app/
  page.tsx            # Home (hero, collaborations, bento grid)
  aboutme/            # About page (bio, experience, skills, toolstack)
  work/               # Work index
  work/[slug]/        # Case study pages
  playground/         # Side projects gallery and case study pages
  writing/            # Writing list, post pages, per-post OG image
  projects/           # Side projects: status, number, links, related posts
  blogs/              # Redirects to /writing
  career-odyssey/     # Career timeline
  changelog/          # Site changelog
  api/chat/           # Adi.Os chat endpoint (Cloudflare Workers AI, then NVIDIA; streamed)
  api/admin/logs/     # Read and purge chat logs (needs LOGS_SECRET)
  links/              # Links page
  link-previews/      # Dev-only Link Previews tool (page.dev.tsx), 404 in production
  api/link-previews/  # Dev-only save, upload, video and source endpoints
  layout.tsx          # Root layout (Navbar, Footer, WanderingCharacter, ThemeProvider)
components/
  AdityaHoverText.tsx # Per-letter hover → image effect in hero
  WanderingCharacter.tsx # Pixel art character that wanders all pages
  Footer.tsx          # Footer with warm gradient + nav columns
  Navbar.tsx          # Sticky nav: Work / Projects / About + More menu, theme toggle
  AdiOs.tsx           # Floating chat card (bottom-right; bottom sheet on mobile)
  LineGraphics.tsx    # Hero label cards + light hero panel (grid, rulers)
  WorkCard.tsx        # Homepage work card: per-project tint, hover reveal, mockup
  WorkTile.tsx        # /work tile: flat panel with the mockup, text below
  writing/            # PostList, PostLink, Placeholder, SubscribeLine
  link-previews/      # Link Previews tool UI (dev-only)
  Collaborations.tsx
  GradientBlinds.tsx
content/
  writing/            # One TSX file per post, registered in index.ts
lib/
  data.ts             # Project/work data and SIDE_PROJECTS
  link-previews/      # Share image templates, capture, manifest helpers, linkPreview()
og/
  sources/            # Source images for the share images
og-images.json        # Share image manifest (pages, titles, crops, saved versions)
public/
  Aditya/             # Per-letter images for hover effect (A1-A2, D1-D2, etc.)
  assets/             # Project images
  og/                 # Saved share images, one 2400×1260 PNG per page
```

## Commands

```bash
npm run dev       # Start dev server → localhost:3000
npm run build     # Production build
npm run lint      # ESLint
npx tsc --noEmit  # Type check
vercel --prod     # Deploy to production
```

## Features

- **Wandering character** — small pixel art figure roams every page; hover to trigger speech bubble
- **Hover letter images** — each letter in "Aditya" on the hero swaps to a photo on hover
- **Physics skills** — Core Skills section has a Matter.js gravity sandbox (toggle between physics and list view)
- **Dither background** — WebGL dither effect on the dark hero that reacts to mouse
- **Dark/light mode** — light by default, green and white: white page, mint hero panel, forest `#18280E` buttons with a lime `#B2EB76` accent, thin line graphics and Faculty Glyphic headings. Dark is black, mono and glass
- **Hero label cards** — corner-ticked cards (role, company, focus, location) float over both heroes at `xl+`, drift on scroll and follow the cursor slightly
- **Share images** — every public page has its own link preview image. Edit them at `localhost:3000/link-previews` while `npm run dev` runs (dev only, 404 in production), then save; the PNGs land in `public/og/` and `og-images.json` is updated. New pages get an entry in `og-images.json` and `linkPreview()` in their metadata
- **Adi.Os chat** — floating chat card, 10 messages per session. Tries Cloudflare Workers AI, then NVIDIA, then shows a fallback message

## Environment

Copy `.env.example` to `.env.local` (gitignored) and restart `npm run dev`.

- `CLOUDFLARE_ACCOUNT_ID`, `CLOUDFLARE_API_TOKEN` — the Adi.Os chat (Workers AI). `CLOUDFLARE_CHAT_MODEL` optionally overrides the first model.
- `NVIDIA_API_KEY` — the chat's backup provider. With neither provider set, the chat shows its fallback message. Set them in every Vercel environment that needs chat.
- `NVIDIA_CHAT_MODEL` — optional model override. Defaults to `nv-mistralai/mistral-nemo-12b-instruct`. NVIDIA retires hosted models (the previous one returned `410 Gone` from 2026-08-26), so check `curl https://integrate.api.nvidia.com/v1/models` when chat stops answering.
- `BLOB_READ_WRITE_TOKEN` — optional, logs chat questions to Vercel Blob.
- `LOGS_SECRET` — optional, needed to use `/api/admin/logs`. Send it in the `x-logs-secret` header.
- `NEXT_PUBLIC_POSTHOG_KEY` — optional, visitor numbers in PostHog. Set it for Production only.

Don't run `npm run build` while `npm run dev` is running: both write to `.next`, and the dev server then fails with `__webpack_modules__[moduleId] is not a function` or `Cannot find module './873.js'`. Stop dev, delete `.next`, and start it again.

## Writing

Posts live in `content/writing/<slug>.tsx` and export a `post` with a slug, title, description, date, optional `draft` and `projects`, and a JSX body. Add the post to `ALL_POSTS` in `content/writing/index.ts`. Drafts show locally and on Vercel previews, never in production. To publish, set `draft: false` and the real date. No markdown parser is used.

## Conventions

- Named exports for all components
- `dark:` Tailwind variants on every colored element
- Framer Motion for interactive animations; GSAP for scroll-driven timelines
- Respect `prefers-reduced-motion`
- Images always include `alt` text

## Links

- Site: [adityaoswal.in](https://adityaoswal.in)
- Twitter: [@oswaluxd](https://twitter.com/oswaluxd)
- LinkedIn: [oswaladitya](https://linkedin.com/in/oswaladitya)
