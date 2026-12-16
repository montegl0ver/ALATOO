const { getCustomer, checkOrigin } = require('../../lib/account/auth');
const { createState, storeState, callbackUrl } = require('../../lib/account/google-oauth');

module.exports = async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method not allowed.' });
  }
  if (req.headers.origin && !checkOrigin(req)) {
    return res.status(403).json({ error: 'Invalid request origin.' });
  }
  const clientId = process.env.ALATOO_GOOGLE_CLIENT_ID;
  const redirectUri = callbackUrl();
  if (!clientId || !process.env.ALATOO_GOOGLE_CLIENT_SECRET || !redirectUri || !process.env.ALATOO_CUSTOMER_SESSION_SECRET) {
    return res.status(503).json({ error: 'Google sign-in is not configured.' });
  }

  try {
    const linkCustomer = getCustomer(req);
    const { token, payload } = createState(linkCustomer?.id);
    await storeState(payload);
    const params = new URLSearchParams({
      client_id: clientId,
      redirect_uri: redirectUri,
      response_type: 'code',
      scope: 'openid email profile',
      state: token,
      nonce: payload.nonce,
      prompt: 'select_account',
    });
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('Location', `https://accounts.google.com/o/oauth2/v2/auth?${params}`);
    return res.status(302).end();
  } catch {
    return res.status(503).json({ error: 'Unable to start Google sign-in.' });
  }
};
