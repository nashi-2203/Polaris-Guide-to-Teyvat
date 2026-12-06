const ALLOWED_ORIGINS = new Set([
  "https://nashi-2203.github.io",
  "http://localhost:8000",
  "http://127.0.0.1:8000"
]);
const MODEL = "gemini-3.8-flash";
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
    if (!env.GEMINI_API_KEY) return json({ error: "Gemini server configuration is incomplete." }, 503, origin);

    const ip = request.headers.get("CF-Connecting-IP") || "unknown";
    if (rateLimited(ip)) return json({ error: "Paimon's receiving too many requests. Please wait a little and try again." }, 429, origin);

    let body;
    try { body = await request.json(); } catch { return json({ error: "Invalid JSON request." }, 400, origin); }
    if (!Array.isArray(body.messages) || body.messages.length < 1 || body.messages.length > MAX_MESSAGES) {
      return json({ error: "Invalid conversation length." }, 400, origin);
    }

    let systemInstruction = "";
    const contents = [];
    let totalChars = 0;
    for (const message of body.messages) {
      if (!message || !["system", "user", "assistant"].includes(message.role) || typeof message.content !== "string") {
        return json({ error: "Invalid message format." }, 400, origin);
      }
      totalChars += message.content.length;
      if (message.content.length > MAX_MESSAGE_CHARS || totalChars > 30000) {
        return json({ error: "This conversation is too long. Please shorten it." }, 413, origin);
      }
      if (message.role === "system") {
        systemInstruction += (systemInstruction ? "\n\n" : "") + message.content;
      } else {
        contents.push({
          role: message.role === "assistant" ? "model" : "user",
          parts: [{ text: message.content }]
        });
      }
    }
    if (!contents.length) return json({ error: "No user message was supplied." }, 400, origin);

    let upstream;
    try {
      upstream = await fetch("https://generativelanguage.googleapis.com/v1beta/models/" + MODEL + ":generateContent", {
        method: "POST",
        headers: {
          "x-goog-api-key": env.GEMINI_API_KEY,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemInstruction }] },
          contents,
          generationConfig: {
            maxOutputTokens: 900,
            temperature: 0.8
          }
        })
      });
    } catch {
      return json({ error: "Could not connect to the Gemini service." }, 502, origin);
    }

    const raw = await upstream.text();
    let data;
    try { data = JSON.parse(raw); } catch { data = { error: { message: "Gemini returned an unreadable response." } }; }
    if (!upstream.ok) {
      const message = data?.error?.message || "Gemini API request failed.";
      return json({ error: { message } }, upstream.status, origin);
    }
    const answer = (data?.candidates?.[0]?.content?.parts || [])
      .filter(part => typeof part.text === "string")
      .map(part => part.text)
      .join("\n")
      .trim();
    if (!answer) return json({ error: { message: "Gemini did not return a text response." } }, 502, origin);
    return json({
      choices: [{ message: { role: "assistant", content: answer } }]
    }, 200, origin);
  }
};
