import { list, del, type ListBlobResult } from "@vercel/blob";
import { NextRequest } from "next/server";

export const runtime = "nodejs";

function isAuthorized(req: NextRequest) {
  const secret = process.env.LOGS_SECRET;
  if (!secret) return false;
  const header = req.headers.get("x-logs-secret");
  const query = req.nextUrl.searchParams.get("secret");
  return header === secret || query === secret;
}

// Every log under a prefix. Logs sit in one folder per day, so the listing has to be expanded (the
// default) rather than folded, and it comes back oldest first, one page at a time.
async function listLogs(prefix: string) {
  const blobs: ListBlobResult["blobs"] = [];
  let cursor: string | undefined;
  do {
    const page = await list({ prefix, cursor, limit: 1000 });
    blobs.push(...page.blobs);
    cursor = page.hasMore ? page.cursor : undefined;
  } while (cursor);
  return blobs;
}

export async function GET(req: NextRequest) {
  if (!isAuthorized(req)) {
    return new Response("Unauthorized", { status: 401 });
  }

  const date = req.nextUrl.searchParams.get("date"); // e.g. 2026-04-27
  const prefix = date ? `logs/${date}/` : "logs/";
  const limit = Math.min(Math.max(Number(req.nextUrl.searchParams.get("limit")) || 200, 1), 500);

  const blobs = await listLogs(prefix);

  // Fetch and parse the newest entries in parallel
  const entries = await Promise.all(
    blobs
      .sort((a, b) => b.uploadedAt.getTime() - a.uploadedAt.getTime())
      .slice(0, limit)
      .map(async (blob) => {
        try {
          const res = await fetch(blob.url);
          return await res.json();
        } catch {
          return { error: "parse failed", url: blob.url };
        }
      })
  );

  return Response.json({
    total: blobs.length,
    date: date ?? "all",
    entries,
  });
}

// DELETE ?secret=... — purge all logs older than N days (default 30)
export async function DELETE(req: NextRequest) {
  if (!isAuthorized(req)) {
    return new Response("Unauthorized", { status: 401 });
  }

  const daysParam = req.nextUrl.searchParams.get("days") ?? "30";
  if (!/^\d+$/.test(daysParam)) {
    return new Response("days must be a whole number", { status: 400 });
  }
  const cutoff = Date.now() - Number(daysParam) * 24 * 60 * 60 * 1000;

  const old = (await listLogs("logs/")).filter((b) => b.uploadedAt.getTime() < cutoff);

  for (let i = 0; i < old.length; i += 500) {
    await del(old.slice(i, i + 500).map((b) => b.url));
  }

  return Response.json({ deleted: old.length });
}
