const crypto = require('crypto');
const storage = require('./storage');

const revokedLocally = new Set();

function sign(value, secret) {
  return crypto.createHmac('sha256', secret).update(value).digest('base64url');
}

function timingSafeEqual(a, b) {
  const left = Buffer.from(String(a));
  const right = Buffer.from(String(b));
  return left.length === right.length && crypto.timingSafeEqual(left, right);
}

function checkOrigin(req) {
  const origin = req.headers.origin;
  if (!origin) return true;
  try {
    const originUrl = new URL(origin);
    const host = req.headers['x-forwarded-host'] || req.headers.host;
    return originUrl.host === host;
  } catch {
    return false;
  }
}

function parseCookies(req) {
  const header = req.headers.cookie;
  if (typeof header !== 'string') return {};
  return Object.fromEntries(header.split(';').map(part => {
    const index = part.indexOf('=');
    return [part.slice(0, index).trim(), decodeURIComponent(part.slice(index + 1))];
  }).filter(([key]) => key));
}

function sessionCookie(req, res, csrf) {
  const secret = process.env.ALATOO_ADMIN_SESSION_SECRET;
  if (!secret) return null;
  const payload = Buffer.from(JSON.stringify({ exp: Date.now() + 30 * 60 * 1000, nonce: crypto.randomUUID() })).toString('base64url');
  const token = `${payload}.${sign(payload, secret)}`;
  const secure = req.headers['x-forwarded-proto'] === 'https' ? '; Secure' : '';
  res.setHeader('Set-Cookie', [
    `alatoo_admin_session=${encodeURIComponent(token)}; HttpOnly; SameSite=Strict; Path=/; Max-Age=1800${secure}`,
    `alatoo_admin_csrf=${encodeURIComponent(csrf)}; SameSite=Strict; Path=/; Max-Age=1800${secure}`,
  ]);
  return token;
}

function verifySession(req) {
  const secret = process.env.ALATOO_ADMIN_SESSION_SECRET;
  if (!secret) return null;
  const cookies = parseCookies(req);
  const token = cookies.alatoo_admin_session;
  if (!token) return null;
  const dot = token.lastIndexOf('.');
  if (dot < 0) return null;
  const payload = token.slice(0, dot);
  const signature = token.slice(dot + 1);
  if (!timingSafeEqual(signature, sign(payload, secret))) return null;
  try {
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    if (!data.exp || data.exp < Date.now()) return null;
    return data;
  } catch {
    return null;
  }
}

async function revokeSession(req) {
  const session = verifySession(req);
  if (!session?.nonce) return;
  revokedLocally.add(session.nonce);
  try {
    await storage.write(`ALATOO:revoked-session:${session.nonce}`, { revoked: true, exp: session.exp });
  } catch {}
}

async function isSessionRevoked(req) {
  const session = verifySession(req);
  if (!session?.nonce) return false;
  if (revokedLocally.has(session.nonce)) return true;
  try {
    const result = await storage.read(`ALATOO:revoked-session:${session.nonce}`);
    return Boolean(result.value?.revoked);
  } catch {
    return false;
  }
}

async function requireProtected(req, res) {
  if (!checkOrigin(req)) {
    res.status(403).json({ error: 'Недопустимый источник запроса.' });
    return false;
  }
  const session = verifySession(req);
  if (!session || await isSessionRevoked(req)) {
    res.status(401).json({ error: 'Требуется вход.' });
    return false;
  }
  if (['POST', 'PUT', 'PATCH', 'DELETE'].includes(req.method)) {
    const cookies = parseCookies(req);
    const csrf = req.headers['x-csrf-token'];
    if (typeof csrf !== 'string' || !cookies.alatoo_admin_csrf || !timingSafeEqual(csrf, cookies.alatoo_admin_csrf)) {
      res.status(403).json({ error: 'CSRF-проверка не пройдена.' });
      return false;
    }
  }
  return true;
}

function clearSession(res) {
  res.setHeader('Set-Cookie', [
    'alatoo_admin_session=; HttpOnly; SameSite=Strict; Path=/; Max-Age=0',
    'alatoo_admin_csrf=; SameSite=Strict; Path=/; Max-Age=0',
  ]);
}

module.exports = { checkOrigin, sessionCookie, verifySession, requireProtected, clearSession, revokeSession, timingSafeEqual };
