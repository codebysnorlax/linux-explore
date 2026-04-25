// Cloudflare Pages Function — GET /api/visits
// Returns the current global visitor count from KV store

export async function onRequestGet(context) {
  const { env } = context;

  try {
    const count = await env.VISITORS.get("total_count");
    return new Response(
      JSON.stringify({ visitors: parseInt(count || "0", 10) }),
      {
        headers: {
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": "*",
        },
      }
    );
  } catch (err) {
    return new Response(
      JSON.stringify({ visitors: 0, error: "KV not configured yet" }),
      {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }
    );
  }
}

// POST /api/visits — Increment visitor count (server-side dedup via IP hash)
export async function onRequestPost(context) {
  const { env, request } = context;

  try {
    // Create a privacy-safe fingerprint from IP + User-Agent
    const ip = request.headers.get("CF-Connecting-IP") || "unknown";
    const ua = request.headers.get("User-Agent") || "unknown";
    const raw = `${ip}::${ua}`;

    // SHA-256 hash the fingerprint — no raw data stored
    const encoder = new TextEncoder();
    const data = encoder.encode(raw);
    const hashBuffer = await crypto.subtle.digest("SHA-256", data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const hash = hashArray.map(b => b.toString(16).padStart(2, "0")).join("");

    // Check if this visitor hash already exists in KV
    const existing = await env.VISITORS.get(`visitor:${hash}`);

    if (existing) {
      // Already counted — return current count without incrementing
      const count = parseInt(await env.VISITORS.get("total_count") || "0", 10);
      return new Response(
        JSON.stringify({ success: false, duplicate: true, visitors: count }),
        { headers: { "Content-Type": "application/json" } }
      );
    }

    // New unique visitor — increment count
    const currentCount = parseInt(await env.VISITORS.get("total_count") || "0", 10);
    const newCount = currentCount + 1;

    // Store the new count and mark this visitor hash (expire after 365 days)
    await env.VISITORS.put("total_count", String(newCount));
    await env.VISITORS.put(`visitor:${hash}`, "1", {
      expirationTtl: 60 * 60 * 24 * 365,
    });

    return new Response(
      JSON.stringify({ success: true, visitors: newCount }),
      { headers: { "Content-Type": "application/json" } }
    );
  } catch (err) {
    // Graceful fallback if KV is not bound yet
    return new Response(
      JSON.stringify({ success: false, visitors: 0, error: "KV not configured" }),
      {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }
    );
  }
}
