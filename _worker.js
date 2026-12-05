const JSON_HEADERS = {
  "Cache-Control": "no-store",
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Handle /api/visits endpoint using the VISITORS KV binding
    if (url.pathname === "/api/visits") {
      if (request.method === "OPTIONS") {
        return new Response(null, { status: 204, headers: JSON_HEADERS });
      }
      if (request.method === "GET") {
        return handleGet(env);
      }
      if (request.method === "POST") {
        return handlePost(request, env);
      }
      return Response.json(
        { error: "Method not allowed" },
        { status: 405, headers: JSON_HEADERS }
      );
    }

    // Serve static assets (HTML/CSS/JS) via Workers Static Assets binding
    return env.ASSETS.fetch(request);
  },
};

async function handleGet(env) {
  try {
    const count = await env.VISITORS.get("total_count");
    return Response.json(
      { visitors: parseInt(count || "0", 10) },
      { headers: JSON_HEADERS }
    );
  } catch {
    return Response.json(
      { visitors: 0, error: "KV not configured yet" },
      { status: 200, headers: JSON_HEADERS }
    );
  }
}

async function handlePost(request, env) {
  try {
    // Privacy-safe fingerprint from IP + User-Agent (no raw PII stored)
    const ip = request.headers.get("CF-Connecting-IP") || "unknown";
    const ua = request.headers.get("User-Agent") || "unknown";
    const data = new TextEncoder().encode(`${ip}::${ua}`);
    const hashBuffer = await crypto.subtle.digest("SHA-256", data);
    const hash = Array.from(new Uint8Array(hashBuffer))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");

    const existing = await env.VISITORS.get(`visitor:${hash}`);
    if (existing) {
      const count = parseInt((await env.VISITORS.get("total_count")) || "0", 10);
      return Response.json(
        { success: false, duplicate: true, visitors: count },
        { headers: JSON_HEADERS }
      );
    }

    const currentCount = parseInt((await env.VISITORS.get("total_count")) || "0", 10);
    const newCount = currentCount + 1;

    await env.VISITORS.put("total_count", String(newCount));
    await env.VISITORS.put(`visitor:${hash}`, "1", {
      expirationTtl: 60 * 60 * 24 * 365,
    });

    return Response.json(
      { success: true, visitors: newCount },
      { headers: JSON_HEADERS }
    );
  } catch {
    return Response.json(
      { success: false, visitors: 0, error: "KV not configured" },
      { status: 200, headers: JSON_HEADERS }
    );
  }
}
