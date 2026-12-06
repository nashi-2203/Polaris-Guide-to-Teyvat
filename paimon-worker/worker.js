const ALLOWED_ORIGINS = new Set([
  "https://nashi-2203.github.io",
  "http://localhost:8000",
  "http://127.0.0.1:8000"
]);
const MODEL = "qwen3.5-flash";
const MAX_MESSAGES = 14;
const MAX_MESSAGE_CHARS = 12000;
const WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_WINDOW = 10;
const requestBuckets = new Map();

function corsHeaders(origin) {
  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
    "Vary": "Origin"
  };
}
function json(data, status, origin) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", ...corsHeaders(origin) }
  });
}
function rateLimited(ip) {
  const now = Date.now();
  const bucket = requestBuckets.get(ip) || { start: now, count: 0 };
  if (now - bucket.start >= WINDOW_MS) { bucket.start = now; bucket.count = 0; }
  bucket.count++;
  requestBuckets.set(ip, bucket);
  if (requestBuckets.size > 5000) {
    for (const [key, value] of requestBuckets) if (now - value.start >= WINDOW_MS) requestBuckets.delete(key);
  }
  return bucket.count > MAX_REQUESTS_PER_WINDOW;
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    if (!ALLOWED_ORIGINS.has(origin)) return new Response("Origin not allowed", { status: 403 });
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: corsHeaders(origin) });
    if (request.method !== "POST") return json({ error: "Method not allowed" }, 405, origin);
    if (!env.QWEN_API_KEY || !env.QWEN_API_BASE_URL) return json({ error: "Qwen server configuration is incomplete." }, 503, origin);

    const ip = request.headers.get("CF-Connecting-IP") || "unknown";
    if (rateLimited(ip)) return json({ error: "Paimon's receiving too many requests. Please wait a little and try again." }, 429, origin);

    let body;
    try { body = await request.json(); } catch { return json({ error: "Invalid JSON request." }, 400, origin); }
    if (!Array.isArray(body.messages) || body.messages.length < 1 || body.messages.length > MAX_MESSAGES) {
      return json({ error: "Invalid conversation length." }, 400, origin);
    }
    const messages = [];
    let totalChars = 0;
    for (const message of body.messages) {
      if (!message || !["system", "user", "assistant"].includes(message.role) || typeof message.content !== "string") {
        return json({ error: "Invalid message format." }, 400, origin);
      }
      totalChars += message.content.length;
      if (message.content.length > MAX_MESSAGE_CHARS || totalChars > 30000) {
        return json({ error: "This message is too long. Please shorten it." }, 413, origin);
      }
      messages.push({ role: message.role, content: message.content });
    }

    const base = env.QWEN_API_BASE_URL.endsWith("/") ? env.QWEN_API_BASE_URL.slice(0, -1) : env.QWEN_API_BASE_URL;
    let upstream;
    try {
      upstream = await fetch(base + "/chat/completions", {
        method: "POST",
        headers: {
          "Authorization": "Bearer " + env.QWEN_API_KEY,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: MODEL,
          messages,
          max_tokens: 850,
          temperature: 0.78,
          stream: false
        })
      });
    } catch {
      return json({ error: "Could not connect to the Qwen service." }, 502, origin);
    }
    const raw = await upstream.text();
    let data;
    try { data = JSON.parse(raw); } catch { data = { error: { message: "Qwen returned an unreadable response." } }; }
    return json(data, upstream.status, origin);
  }
};
