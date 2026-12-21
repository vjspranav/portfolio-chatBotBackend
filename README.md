# vjsdev-chat — portfolio chatbot backend

AWS Lambda (`vjsdev-chat`, ap-south-1) behind API Gateway (`vjsdev-chat-API`) that powers the chatbot on [vjspranav.dev](https://vjspranav.dev). It answers as VJS Pranavasri, grounded only in `profile.js`.

## How it works

1. The frontend POSTs `{ conversationContext: [{ role: "user" | "model", parts: [{ text }] }] }`.
2. `index.js` trims the history and sends it to Gemini in a single call, with a system instruction (persona, tone adaptation, boundaries, prompt-injection rules) plus the full profile.
3. Models are tried in order (default `gemini-3.5-flash-lite` → `gemini-3.1-flash-lite` → `gemini-3-flash-preview`). On 429/5xx/timeout it falls through to the next model. Each model has its own free-tier quota, so the chain also raises the daily limit. Override with the `GEMINI_MODELS` env var (comma-separated).
4. It returns `{ statusCode, body: JSON.stringify({ candidates: [{ content: { parts: [{ text }] } }], model }) }`. API Gateway uses a non-proxy integration, so this whole object is the HTTP response body.

## Updating what the bot knows

Edit `profile.js`. Keep it in sync with the resume (`../Resume`, `Resume-TwoColumn/PlushCV.tex`) and the site (`src/portfolio.js` in masterPortfolio).

## Local development

```sh
# .env (git-ignored) needs GEMINI_API_KEY=...
npm start          # http://localhost:3001, mimics API Gateway
```

The portfolio's dev server uses it via `REACT_APP_CHAT_API_URL=http://localhost:3001` in `.env.development.local`.

## Deploy

```sh
aws login
npm run deploy     # zips index.js + profile.js and updates the Lambda
```
