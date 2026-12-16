const crypto = require('crypto');
const storage = require('../../lib/admin/storage');
const { setCustomerCookie, getCustomer, isCustomerSessionRevoked } = require('../../lib/account/auth');
const { parseState, consumeState, verifyGoogleIdToken, callbackUrl } = require('../../lib/account/google-oauth');

function accountRedirect(res, result) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Location', `/account?google=${encodeURIComponent(result)}`);
  return res.status(302).end();
}

async function getAccountById(id) {
  const result = await storage.read(`ALATOO:customer:${id}`);
  return result.value || null;
}

module.exports = async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).end();
  }
  if (!process.env.ALATOO_GOOGLE_CLIENT_ID || !process.env.ALATOO_GOOGLE_CLIENT_SECRET ||
    !process.env.ALATOO_GOOGLE_REDIRECT_URI || !process.env.ALATOO_CUSTOMER_SESSION_SECRET) {
    return accountRedirect(res, 'google-error');
  }
  const url = new URL(req.url, `https://${req.headers.host || 'localhost'}`);
  if (url.searchParams.has('error')) return accountRedirect(res, 'cancelled');
  const code = url.searchParams.get('code');
  const stateToken = url.searchParams.get('state');
  let state;
  try {
    state = parseState(stateToken);
  } catch {
    return accountRedirect(res, 'invalid-state');
  }
  if (!code || !state) return accountRedirect(res, 'invalid-state');

  try {
    const storedState = await consumeState(state);
    if (!storedState || storedState.exp !== state.exp || storedState.linkCustomerId !== state.linkCustomerId) {
      return accountRedirect(res, 'invalid-state');
    }

    const tokenResponse = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        code,
        client_id: process.env.ALATOO_GOOGLE_CLIENT_ID,
        client_secret: process.env.ALATOO_GOOGLE_CLIENT_SECRET,
        redirect_uri: callbackUrl(),
        grant_type: 'authorization_code',
      }),
    });
    if (!tokenResponse.ok) return accountRedirect(res, 'google-error');
    const tokenData = await tokenResponse.json();
    const google = await verifyGoogleIdToken(tokenData.id_token, state.nonce);

    const googleIndex = await storage.read(`ALATOO:customer-google:${encodeURIComponent(google.sub)}`);
    if (!googleIndex.configured) return accountRedirect(res, 'storage-error');

    if (storedState.linkCustomerId) {
      const currentSession = getCustomer(req);
      if (!currentSession || await isCustomerSessionRevoked(req) || currentSession.id !== storedState.linkCustomerId) {
        return accountRedirect(res, 'login-required');
      }
      if (googleIndex.value?.id && googleIndex.value.id !== currentSession.id) {
        return accountRedirect(res, 'google-linked-elsewhere');
      }
      const account = await getAccountById(currentSession.id);
      if (!account) return accountRedirect(res, 'account-missing');
      if (account.googleSub && account.googleSub !== google.sub) return accountRedirect(res, 'google-already-linked');
      const linked = { ...account, googleSub: google.sub, googleEmail: google.email };
      await storage.write(`ALATOO:customer:${account.id}`, linked);
      await storage.write(`ALATOO:customer-google:${encodeURIComponent(google.sub)}`, { id: account.id });
      setCustomerCookie(req, res, linked);
      return accountRedirect(res, 'linked');
    }

    if (googleIndex.value?.id) {
      const account = await getAccountById(googleIndex.value.id);
      if (!account) return accountRedirect(res, 'account-missing');
      setCustomerCookie(req, res, account);
      return accountRedirect(res, 'success');
    }

    const email = String(google.email).trim().toLowerCase();
    const emailIndex = await storage.read(`ALATOO:customer-email:${encodeURIComponent(email)}`);
    if (emailIndex.value?.id) return accountRedirect(res, 'link-required');

    const accountId = crypto.randomUUID();
    const account = {
      id: accountId,
      name: String(google.name || email.split('@')[0]).slice(0, 80),
      email,
      googleSub: google.sub,
      googleEmail: google.email,
      createdAt: new Date().toISOString(),
    };
    await storage.write(`ALATOO:customer:${accountId}`, account);
    await storage.write(`ALATOO:customer-email:${encodeURIComponent(email)}`, { id: accountId });
    await storage.write(`ALATOO:customer-google:${encodeURIComponent(google.sub)}`, { id: accountId });
    setCustomerCookie(req, res, account);
    return accountRedirect(res, 'success');
  } catch {
    return accountRedirect(res, 'google-error');
  }
};
