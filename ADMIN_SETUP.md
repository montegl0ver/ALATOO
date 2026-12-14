# ALATOO admin setup

The `/admin` editor is protected by server-side environment variables and CSRF checks.

## Required environment variables

- `ALATOO_ADMIN_PASSWORD` - administrator password.
- `ALATOO_ADMIN_SESSION_SECRET` - random long secret for 30-minute signed sessions.
- `UPSTASH_REDIS_REST_URL` - Upstash Redis REST URL.
- `UPSTASH_REDIS_REST_TOKEN` - Upstash Redis REST token.
- `ALATOO_CUSTOMER_SESSION_SECRET` - separate random secret for client account sessions.
- `ALATOO_GOOGLE_CLIENT_ID` - Google OAuth web client ID.
- `ALATOO_GOOGLE_CLIENT_SECRET` - Google OAuth web client secret; server-side only.
- `ALATOO_GOOGLE_REDIRECT_URI` - exact callback URL registered in Google Cloud, for example `https://YOUR_DOMAIN/api/account/google-callback`.

Optional:

- `ALATOO_USD_RATE` - confirmed som-to-one-dollar rate. Without it, the public form keeps som prices and marks USD estimates unavailable.

For client accounts, add `ALATOO_CUSTOMER_SESSION_SECRET` as a separate random secret. It signs customer HttpOnly cookies and is independent of `ALATOO_ADMIN_SESSION_SECRET`.

## Persistence

Content is stored under `ALATOO:public-content:v1` in Upstash Redis. Without all three admin variables and both Upstash variables, the public site continues to use `dist/languages.js` and admin saves are rejected with HTTP 503.

Use an Upstash free Redis database REST API. This does not require an SDK or a paid Vercel storage product. Set the variables in Vercel Project Settings before deployment:

1. Create an Upstash Redis database and open REST API credentials.
2. Set `UPSTASH_REDIS_REST_URL` to the REST URL, including `https://`.
3. Set `UPSTASH_REDIS_REST_TOKEN` to the REST token.
4. Set `ALATOO_ADMIN_PASSWORD` to a strong administrator password.
5. Generate a random `ALATOO_ADMIN_SESSION_SECRET`, for example with `openssl rand -base64 48`.
6. Generate a separate random `ALATOO_CUSTOMER_SESSION_SECRET`.
7. In Google Cloud, create an OAuth 2.0 Web application client. Add `https://YOUR_DOMAIN/api/account/google-callback` as an authorized redirect URI; set the same exact URL as `ALATOO_GOOGLE_REDIRECT_URI`.
8. Add the Google client ID and secret to Vercel environment variables. Keep the secret server-side; never put it in `dist` or browser JavaScript.
9. Optionally set `ALATOO_USD_RATE` only to a confirmed som-to-dollar rate. The existing som prices remain the source of truth.
10. Redeploy once. Do not add or expose Telegram token values in this setup or in `dist`.

## Security

- Sessions expire after 30 minutes.
- Session and CSRF cookies use `HttpOnly`, `Secure` on HTTPS, `SameSite=Strict`, and `/` scope.
- Mutating requests require `X-CSRF-Token` matching the CSRF cookie and must come from the matching origin.
- Telegram credentials remain unchanged in `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID`.
