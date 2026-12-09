# ALATOO admin setup

The `/admin` editor is protected by server-side environment variables and CSRF checks.

## Required environment variables

- `ALATOO_ADMIN_PASSWORD` - administrator password.
- `ALATOO_ADMIN_SESSION_SECRET` - random long secret for 30-minute signed sessions.
- `UPSTASH_REDIS_REST_URL` - Upstash Redis REST URL.
- `UPSTASH_REDIS_REST_TOKEN` - Upstash Redis REST token.

Optional:

- `ALATOO_USD_RATE` - confirmed som-to-one-dollar rate. Without it, the public form keeps som prices and marks USD estimates unavailable.

## Persistence

Content is stored under `ALATOO:public-content:v1` in Upstash Redis. Without all three admin variables and both Upstash variables, the public site continues to use `dist/languages.js` and admin saves are rejected with HTTP 503.

Use an Upstash free Redis database REST API. This does not require an SDK or a paid Vercel storage product. Set the variables in Vercel Project Settings before deployment:

1. Create an Upstash Redis database and open REST API credentials.
2. Set `UPSTASH_REDIS_REST_URL` to the REST URL, including `https://`.
3. Set `UPSTASH_REDIS_REST_TOKEN` to the REST token.
4. Set `ALATOO_ADMIN_PASSWORD` to a strong administrator password.
5. Generate a random `ALATOO_ADMIN_SESSION_SECRET`, for example with `openssl rand -base64 48`.
6. Optionally set `ALATOO_USD_RATE` only to a confirmed som-to-dollar rate. The existing som prices remain the source of truth.
7. Redeploy once. Do not add or expose Telegram token values in this setup or in `dist`.

## Security

- Sessions expire after 30 minutes.
- Session and CSRF cookies use `HttpOnly`, `Secure` on HTTPS, `SameSite=Strict`, and `/` scope.
- Mutating requests require `X-CSRF-Token` matching the CSRF cookie and must come from the matching origin.
- Telegram credentials remain unchanged in `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID`.
