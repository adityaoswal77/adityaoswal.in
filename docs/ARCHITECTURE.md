# Architecture

How the site fits together. Design rules, page-by-page history and content rules are in [CLAUDE.md](../CLAUDE.md); the dated work log is [DEVLOG.md](../DEVLOG.md).

Next.js 15 App Router on Vercel. No database: content is TypeScript, images are files in `public/`. Every page is prerendered at build time. On the server there are only the two API routes below, plus the generated share image for a post that has no saved one.

## Request paths

| Path | Runs | Code |
|---|---|---|
| Pages | Static, built from `app/**/page.tsx` | content from `lib/data.ts`, `lib/links.ts`, `content/writing/*` |
| `POST /api/chat` | Per request | `app/api/chat/route.ts` |
| `GET`, `DELETE /api/admin/logs` | Per request, needs `LOGS_SECRET` | `app/api/admin/logs/route.ts` |
| `/r`, `/deck`, `/blogs`, `/linkedin`, ... | Redirects | `next.config.js` |
| `/link-previews`, `/api/link-previews/*` | `next dev` only, 404 in production | `*.dev.ts(x)` files, enabled by `pageExtensions` in `next.config.js` |

## Where content lives

| To change | Edit |
|---|---|
| Work cards and `/work` filters | `PROJECTS` in `lib/data.ts` (the homepage shows the first two) |
| `/projects` list | `SIDE_PROJECTS` in `lib/data.ts` |
| Bookmarks and communities on `/links` | `lib/links.ts` |
| A post | `content/writing/<slug>.tsx`, registered in `content/writing/index.ts` |
| A case study | `app/work/<slug>/page.tsx` for the page, `layout.tsx` next to it for title, description, canonical and share image |
| What the chatbot knows | `SYSTEM_PROMPT` in `app/api/chat/route.ts` |
| Share images | `og-images.json` and `public/og/`, through the Link Previews tool |

A new public page needs: its own `metadata` with a `canonical` (the root layout's canonical is the homepage, and pages without one inherit it), an `og-images.json` entry, and a line in `app/sitemap.ts`.

## Shell

`app/layout.tsx` wraps every page in `ThemeProvider` (next-themes, `.light` or `.dark` on `<html>`), then `Navbar`, `<main>`, `Footer` and `WanderingCharacter`. `HideOnInstead` removes that chrome on `/instead*`, the tax prototype and the Link Previews tool. The layout already provides `<main>`, so pages should not add their own.

`WanderingCharacter` stays mounted across navigations. It owns the walking character, the pause control, the chat button and the open state of the chat card (`AdiOs`).

Animations: GSAP for entrance and scroll timelines, Framer Motion for interaction, Three.js for the dark hero (`Dither`). GSAP effects start with a `prefers-reduced-motion` check and return early.

## Chat

1. `AdiOs` sends the conversation with `useChat` and reads a plain text stream.
2. The route rate limits by address, rejects bodies that are not a list of user and assistant text messages, and applies the 10 message session limit.
3. It logs the time, conversation id, message number and first 300 characters of the question to the function log and to Vercel Blob under `logs/YYYY-MM-DD/`. No IP address is stored.
4. It tries each configured provider in order (Cloudflare 8B, Cloudflare 70B, NVIDIA). A provider that errors, streams nothing or takes over 12 seconds to start is skipped. If all fail, the visitor gets a message with a LinkedIn link.

The limits are constants above `POST` in the route. Failures log `adios_stream_error` with the provider name; no provider configured logs `adios_no_provider`.

To read the logs: `curl -H "x-logs-secret: $LOGS_SECRET" "https://adityaoswal.in/api/admin/logs?date=YYYY-MM-DD"`. `limit` is 200 by default, 500 at most, newest first. `DELETE` with `?days=30` removes logs older than that. Nothing runs it on a schedule.

## Environment variables

`.env.example` lists them all. The site builds and runs with none set: the chat then shows its fallback message, logs are not saved and the logs endpoint returns 401. `VERCEL_ENV` decides whether draft posts and unfilled placeholders show. `NEXT_PUBLIC_POSTHOG_KEY` (Production only) turns on visitor numbers, `instrumentation-client.ts`.

## Checks

`npx tsc --noEmit`, `npm run lint`, `npm run build`. There are no automated tests and no CI. The build needs network access for the two Google fonts used by `/instead`.
