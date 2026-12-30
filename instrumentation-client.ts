// Visitor numbers (PostHog). Runs once in the browser on every page load.
// The key is set for Production only in Vercel, so previews and local runs send nothing.
const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;

if (key) {
  import("posthog-js") // its own chunk, so it doesn't slow the first paint
    .then(({ default: posthog }) => {
      posthog.init(key, {
        api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://eu.i.posthog.com",
        defaults: "2026-01-30", // includes a pageview on every in-app navigation
        person_profiles: "identified_only",
        disable_session_recording: true, // on by default in the PostHog project
      });
    })
    .catch(() => {}); // blocked or offline: the site doesn't depend on it
}
