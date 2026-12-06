# Paimon — Google Gemini API proxy

Paimon uses Google's Gemini Developer API through a Cloudflare Worker. The website never receives or stores the Gemini API key.

## 1. Revoke any key shared in chat or screenshots

If an API key has been pasted into a chat, screenshot, source file, or public repository, delete/revoke it in Google AI Studio and create a replacement. Do not send the replacement key to anyone or commit it to GitHub.

## 2. Confirm free-tier access

1. Open https://aistudio.google.com/apikey
2. Create a new Gemini API key after revoking any exposed key.
3. Check https://ai.google.dev/gemini-api/docs/pricing for the current free-tier model availability and limits.
4. Keep the project on the free tier; do not enable paid billing unless you intentionally want paid usage.

This Worker uses `gemini-3.8-flash`. Model availability and free-tier quotas can vary by project and region. If AI Studio does not allow this model on the project, change the `MODEL` constant in `worker.js` to a model listed as available in that project's AI Studio.

## 3. Deploy the Worker

1. Open https://dash.cloudflare.com/ and go to **Workers & Pages**.
2. Create a Worker named `paimon-gemini-api`.
3. Paste the contents of `worker.js` into the editor and deploy.
4. Open **Settings → Variables and Secrets**.
5. Add a secret named `GEMINI_API_KEY` and paste the replacement key there.
6. Save/deploy and copy the Worker URL, e.g. `https://paimon-gemini-api.YOUR-SUBDOMAIN.workers.dev`.

Do not put the API key in GitHub, `paimon-config.js`, browser JavaScript, or chat messages.

## 4. Connect the website

Edit `paimon-config.js` and set the Worker URL (no path suffix):

```js
window.PAIMON_API_URL = "https://YOUR-WORKER-URL.workers.dev";
```

Commit the change to GitHub. The existing Paimon frontend sends temporary chat messages to this endpoint. The Worker converts them to Gemini's `generateContent` request and returns the answer in the chat client's expected format.

## Privacy and abuse controls

- The Worker does not write chat messages to storage or a database.
- Messages are forwarded to Google Gemini for inference. Review Google's current API terms and data-use policy for free-tier requests.
- The browser clears temporary chat messages when the Paimon window closes.
- The Worker has an in-memory per-IP rate limit. It is best-effort and can reset when Cloudflare changes Worker isolates. Before public launch, add Cloudflare rate limiting/WAF rules to protect the free quota.
- CORS only restricts browser origins; it is not authentication. Anyone can imitate browser requests. Never assume the Worker URL is secret.
