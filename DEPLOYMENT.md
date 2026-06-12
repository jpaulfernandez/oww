# Deployment — One Wish Willow

The app is a Vite + React static frontend plus one Vercel serverless function (`api/wish.js`).
Vercel auto-detects both: the frontend builds with `vite build`, and anything in `api/` becomes
a serverless endpoint. No `vercel.json` needed.

## 1. Get an OpenRouter API key

1. Sign up / log in at https://openrouter.ai
2. Add credits: **Settings → Credits** (a few dollars goes a very long way with Haiku-class models).
3. Create a key: **Settings → API Keys → Create Key**. Copy it — it's shown once.
   - Optional but recommended: set a **credit limit** on the key so a leaked/abused key can't drain your balance.

The key is used **only** inside `api/wish.js` via `process.env.OPENROUTER_API_KEY`.
It is never bundled into the frontend — don't ever rename it with a `VITE_` prefix,
because Vite exposes those to the browser.

### How the connection works

`api/wish.js` makes one plain HTTPS call (OpenRouter is OpenAI-compatible):

```
POST https://openrouter.ai/api/v1/chat/completions
Authorization: Bearer $OPENROUTER_API_KEY
{ "model": "anthropic/claude-haiku-4.5", "messages": [...] }
```

- **Change the model**: edit the `MODEL` const at the top of `api/wish.js`.
  Browse ids at https://openrouter.ai/models (e.g. `openai/gpt-4o-mini`, or `:free` variants).
- **No key / call fails**: the function silently returns one of the canned fallback stories,
  so the app never breaks — it just stops being AI-generated.

## 2. Deploy to Vercel

### Option A — Vercel CLI (fastest)

```bash
npm i -g vercel
cd /Users/polaris/projects/oww
vercel                      # first run: link/create the project, accept defaults
vercel env add OPENROUTER_API_KEY production   # paste the key when prompted
vercel --prod
```

### Option B — GitHub + Vercel dashboard (auto-deploys on push)

1. Push the repo to GitHub:
   ```bash
   git init && git add -A && git commit -m "one wish willow"
   gh repo create one-wish-willow --private --source . --push
   ```
2. On https://vercel.com → **Add New → Project** → import the repo.
   Framework preset: **Vite** (auto-detected). Leave build settings as-is.
3. Before (or after) the first deploy: **Project → Settings → Environment Variables** →
   add `OPENROUTER_API_KEY` = your key, for **Production** (and Preview if you want).
   If you add it after deploying, trigger a **Redeploy** so the function picks it up.

## 3. Test locally with the real API

Plain `npm run dev` serves only the frontend — `/api/wish` 404s and you'll always
get fallback stories. To run the function locally:

```bash
echo "OPENROUTER_API_KEY=sk-or-..." > .env   # already gitignored
vercel dev                                   # serves Vite + api/ together
```

## 4. Verify after deploy

- Open the production URL, make a wish — the story should be novel (not one of the
  canned fallbacks) and tailored to the wish text.
- Check the function directly:
  ```bash
  curl -s -X POST https://<your-app>.vercel.app/api/wish \
    -H "Content-Type: application/json" \
    -d '{"wish":"I wish I had a million dollars"}'
  ```
- If you get fallback-looking stories on every try, the env var isn't reaching the
  function: check **Vercel → Project → Logs** and the env var scope, then redeploy.
- Usage and spend per request: https://openrouter.ai/activity

## Notes

- `?reset` on any URL clears the one-wish lock (handy for demos).
- The endpoint is public and unauthenticated — anyone who finds it can spend your
  OpenRouter credits. The per-key credit limit (step 1) is the cheap guard; rate
  limiting can be added later if it ever matters.
