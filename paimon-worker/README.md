# Paimon — official Qwen API proxy

The public GitHub Pages site must never contain the Qwen API key. This Cloudflare Worker keeps the key server-side and forwards chat requests to Alibaba Cloud Model Studio (Singapore).

## 1. Create the Qwen API access

1. Create/sign in to an Alibaba Cloud account and activate **Model Studio in Singapore**.
2. Create an API key in the Singapore workspace.
3. Enable **Free Quota Only** before making requests. The free quota is time-limited (currently 90 days for eligible new-user quotas); this setting prevents requests from switching to paid billing when free quota is exhausted.
4. Copy the Singapore workspace-specific OpenAI-compatible base URL from Model Studio. It has this shape: `https://YOUR_WORKSPACE_ID.ap-southeast-1.maas.aliyuncs.com/compatible-mode/v1`.
5. Use model `qwen3.5-flash`.

Official docs:
- API compatibility and Singapore endpoint: https://www.alibabacloud.com/help/en/model-studio/compatibility-of-openai-with-dashscope
- Free quota and Free Quota Only: https://www.alibabacloud.com/help/en/model-studio/new-free-quota
- Model prices and quota eligibility: https://www.alibabacloud.com/help/en/model-studio/model-pricing

## 2. Deploy this Worker

1. Create a Cloudflare account and open **Workers & Pages**.
2. Create a Worker named `paimon-qwen-api`.
3. Paste the contents of `worker.js` into the Worker editor and deploy.
4. In Worker **Settings → Variables and Secrets**, add:
   - Secret: `QWEN_API_KEY` = your Singapore API key
   - Variable: `QWEN_API_BASE_URL` = your Singapore workspace base URL, ending in `/compatible-mode/v1`
5. Redeploy if prompted and copy the Worker URL, e.g. `https://paimon-qwen-api.YOUR-SUBDOMAIN.workers.dev`.

Do not put the API key in GitHub, `paimon.js`, or any browser-visible configuration.

## 3. Connect the website

In `index.html`, set `window.PAIMON_API_URL` to the Worker URL plus `/chat/completions`, before `paimon.js` loads:

```html
<script>window.PAIMON_API_URL = "https://YOUR-WORKER-URL.workers.dev";</script>
<script src="./paimon.js"></script>
```

The Worker accepts POST requests at its root URL (no extra path is required). Keep the allowed website origin list in `worker.js` restricted to the Polaris GitHub Pages origin.

## Privacy and limits

- This Worker does not save chat messages or conversation history.
- Messages are forwarded to Alibaba Cloud Model Studio for inference; provider processing/retention is governed by its terms.
- The browser clears its temporary conversation when the chat closes.
- The included in-memory IP limiter is best-effort and resets when Worker isolates restart. Configure Cloudflare rate limiting for stronger abuse protection before opening the service broadly.
