const crypto = require('crypto');
const storage = require('../admin/storage');
const { getCustomer } = require('./auth');

const secret = () => process.env.ALATOO_CUSTOMER_SESSION_SECRET;
const base64url = value => Buffer.from(value).toString('base64url');

function sign(value) {
  return crypto.createHmac('sha256', secret()).update(value).digest('base64url');
}

function createState(linkCustomerId) {
  const payload = base64url(JSON.stringify({
    exp: Date.now() + 10 * 60 * 1000,
    nonce: crypto.randomBytes(24).toString('base64url'),
    linkCustomerId: linkCustomerId || null,
  }));
  return { token: `${payload}.${sign(payload)}`, payload: JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) };
}

function parseState(token) {
  if (typeof token !== 'string') return null;
  const dot = token.lastIndexOf('.');
  if (dot < 1) return null;
  const payload = token.slice(0, dot);
  const signature = token.slice(dot + 1);
  const expected = sign(payload);
  const a = Buffer.from(signature);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  try {
    const state = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    return state.exp > Date.now() && state.nonce ? state : null;
  } catch {
    return null;
  }
}

async function storeState(state) {
  const result = await storage.write(`ALATOO:google-oauth-state:${state.nonce}`, {
    exp: state.exp,
    linkCustomerId: state.linkCustomerId,
  });
  if (!result.configured) throw new Error('OAuth state storage is not configured');
}

async function consumeState(state) {
  const result = await storage.read(`ALATOO:google-oauth-state:${state.nonce}`);
  if (!result.configured || !result.value || result.value.exp < Date.now()) return null;
  await storage.remove(`ALATOO:google-oauth-state:${state.nonce}`);
  return result.value;
}

async function verifyGoogleIdToken(idToken, expectedNonce) {
  const parts = typeof idToken === 'string' ? idToken.split('.') : [];
  if (parts.length !== 3) throw new Error('Malformed Google ID token');
  const header = JSON.parse(Buffer.from(parts[0], 'base64url').toString('utf8'));
  const claims = JSON.parse(Buffer.from(parts[1], 'base64url').toString('utf8'));
  if (header.alg !== 'RS256' || !header.kid) throw new Error('Unsupported Google ID token');

  const keyResponse = await fetch('https://www.googleapis.com/oauth2/v3/certs');
  if (!keyResponse.ok) throw new Error('Unable to fetch Google signing keys');
  const keySet = await keyResponse.json();
  const jwk = keySet.keys?.find(key => key.kid === header.kid && key.use === 'sig');
  if (!jwk) throw new Error('Google signing key not found');
  const publicKey = crypto.createPublicKey({ key: jwk, format: 'jwk' });
  const verified = crypto.verify(
    'RSA-SHA256',
    Buffer.from(`${parts[0]}.${parts[1]}`),
    publicKey,
    Buffer.from(parts[2], 'base64url'),
  );
  const now = Math.floor(Date.now() / 1000);
  const issuerValid = claims.iss === 'https://accounts.google.com' || claims.iss === 'accounts.google.com';
  if (!verified || !issuerValid || claims.aud !== process.env.ALATOO_GOOGLE_CLIENT_ID ||
    !claims.sub || !claims.email || claims.email_verified !== true || claims.exp <= now ||
    claims.iat > now + 60 || claims.nonce !== expectedNonce) {
    throw new Error('Google ID token claims are invalid');
  }
  return claims;
}

function callbackUrl() {
  return process.env.ALATOO_GOOGLE_REDIRECT_URI;
}

function googleCustomerFromRequest(req) {
  return getCustomer(req);
}

module.exports = { createState, parseState, storeState, consumeState, verifyGoogleIdToken, callbackUrl, googleCustomerFromRequest };
