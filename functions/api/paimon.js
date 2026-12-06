const MODEL = "gemini-3.8-flash";
const MAX_MESSAGES = 14;
const MAX_CHARS = 30000;
const WINDOW_MS = 60_000;
const MAX_REQUESTS = 12;
const buckets = new Map();

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store"
    }
  });
}

function tooMany(ip) {
  const now = Date.now();
  const bucket = buckets.get(ip) || { start: now, count: 0 };
  if (now - bucket.start >= WINDOW_MS) {
    bucket.start = now;
    bucket.count = 0;
  }
  bucket.count++;
  buckets.set(ip, bucket);
  if (buckets.size > 4000) {
    for (const [key, value] of buckets) {
      if (now - value.start >= WINDOW_MS) buckets.delete(key);
    }
  }
  return bucket.count > MAX_REQUESTS;
}

export async function onRequestPost({ request, env }) {
  if (!env.GEMINI_API_KEY) {
    return json({ error: { message: "Paimon's Gemini API key hasn't been added to Cloudflare yet." } }, 503);
  }

  const ip = request.headers.get("CF-Connecting-IP") || "unknown";
  if (tooMany(ip)) {
    return json({ error: { message: "Paimon's getting too many messages at once! Please wait a moment." } }, 429);
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: { message: "Paimon couldn't understand that request." } }, 400);
  }

  if (!Array.isArray(body.messages) || body.messages.length < 1 || body.messages.length > MAX_MESSAGES) {
    return json({ error: { message: "Invalid chat length." } }, 400);
  }

  let systemInstruction = "";
  const contents = [];
  let total = 0;

  for (const message of body.messages) {
    if (!message || !["system", "user", "assistant"].includes(message.role) || typeof message.content !== "string") {
      return json({ error: { message: "Invalid chat message." } }, 400);
    }
    total += message.content.length;
    if (message.content.length > 12000 || total > MAX_CHARS) {
      return json({ error: { message: "That conversation is too long. Please shorten your message." } }, 413);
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

  if (!contents.some(item => item.role === "user")) {
    return json({ error: { message: "Paimon needs a question first!" } }, 400);
  }

  let upstream;
  try {
    upstream = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/" + MODEL + ":generateContent",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": env.GEMINI_API_KEY
        },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemInstruction }] },
          contents,
          generationConfig: { temperature: 0.8, maxOutputTokens: 900 }
        })
      }
    );
  } catch {
    return json({ error: { message: "Paimon couldn't connect to Google Gemini. Try again in a moment." } }, 502);
  }

  const raw = await upstream.text();
  let result;
  try {
    result = JSON.parse(raw);
  } catch {
    return json({ error: { message: "Gemini returned an unreadable response." } }, 502);
  }

  if (!upstream.ok) {
    const message = result?.error?.message || "Gemini API request failed.";
    return json({ error: { message } }, upstream.status);
  }

  const answer = (result?.candidates?.[0]?.content?.parts || [])
    .filter(part => typeof part.text === "string")
    .map(part => part.text)
    .join("\n")
    .trim();

  if (!answer) {
    return json({ error: { message: "Gemini didn't return a text response. Please try again." } }, 502);
  }

  return json({ choices: [{ message: { role: "assistant", content: answer } }] });
}

export async function onRequest(context) {
  if (context.request.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: { "Allow": "POST, OPTIONS" } });
  }
  return json({ error: { message: "Use POST to chat with Paimon." } }, 405);
}
