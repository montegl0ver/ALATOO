const crypto = require('crypto');
const storage = require('../admin/storage');

const revokedCustomerSessions = new Set();

function parseCookies(req) {
  const header = req.headers.cookie;
  if (typeof header !== 'string') return {};
  return Object.fromEntries(header.split(';').map(part => {
    const index = part.indexOf('=');
    if (index < 0) return ['', ''];
    return [part.slice(0, index).trim(), decodeURIComponent(part.slice(index + 1))];
  }).filter(([key]) => key));
}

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

function customerSecret() {
  return process.env.ALATOO_CUSTOMER_SESSION_SECRET;
}

function setCustomerCookie(req, res, account) {
  const secret = customerSecret();
  if (!secret) return null;
  const payload = Buffer.from(JSON.stringify({
    id: account.id,
    exp: Date.now() + 7 * 24 * 60 * 60 * 1000,
    nonce: crypto.randomUUID(),
  })).toString('base64url');
  const token = `${payload}.${sign(payload, secret)}`;
  const csrf = crypto.randomBytes(32).toString('base64url');
  const secure = req.headers['x-forwarded-proto'] === 'https' ? '; Secure' : '';
  res.setHeader('Set-Cookie', [
    `alatoo_customer_session=${encodeURIComponent(token)}; HttpOnly; SameSite=Lax; Path=/; Max-Age=604800${secure}`,
    `alatoo_customer_csrf=${encodeURIComponent(csrf)}; SameSite=Strict; Path=/; Max-Age=604800${secure}`,
  ]);
  return csrf;
}

function clearCustomerCookie(res) {
  res.setHeader('Set-Cookie', [
    'alatoo_customer_session=; HttpOnly; SameSite=Strict; Path=/; Max-Age=0',
    'alatoo_customer_csrf=; SameSite=Strict; Path=/; Max-Age=0',
  ]);
}

function getCustomer(req) {
  const secret = customerSecret();
  if (!secret) return null;
  const token = parseCookies(req).alatoo_customer_session;
  if (!token) return null;
  const dot = token.lastIndexOf('.');
  if (dot < 0) return null;
  const payload = token.slice(0, dot);
  const signature = token.slice(dot + 1);
  if (!timingSafeEqual(signature, sign(payload, secret))) return null;
  try {
    const session = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    if (!session.id || !session.exp || session.exp < Date.now()) return null;
    return session;
  } catch {
    return null;
  }
}

async function isCustomerSessionRevoked(req) {
  const customer = getCustomer(req);
  if (!customer?.nonce) return false;
  if (revokedCustomerSessions.has(customer.nonce)) return true;
  try {
    const result = await storage.read(`ALATOO:revoked-customer-session:${customer.nonce}`);
    return Boolean(result.value?.revoked);
  } catch {
    return false;
  }
}

async function revokeCustomer(req) {
  const customer = getCustomer(req);
  if (!customer?.nonce) return;
  revokedCustomerSessions.add(customer.nonce);
  try {
    await storage.write(`ALATOO:revoked-customer-session:${customer.nonce}`, { revoked: true, exp: customer.exp });
  } catch {}
}

async function requireCustomer(req, res) {
  if (!checkOrigin(req)) {
    res.status(403).json({ error: 'Недопустимый источник запроса.' });
    return null;
  }
  const customer = getCustomer(req);
  if (!customer || await isCustomerSessionRevoked(req)) {
    res.status(401).json({ error: 'Требуется вход.' });
    return null;
  }
  if (['POST', 'PUT', 'PATCH', 'DELETE'].includes(req.method)) {
    const cookies = parseCookies(req);
    const csrf = req.headers['x-csrf-token'];
    if (typeof csrf !== 'string' || !cookies.alatoo_customer_csrf || !timingSafeEqual(csrf, cookies.alatoo_customer_csrf)) {
      res.status(403).json({ error: 'CSRF-проверка не пройдена.' });
      return null;
    }
  }
  return customer;
}

function hashPassword(password, salt) {
  const actualSalt = salt || crypto.randomBytes(16).toString('base64url');
  const hash = crypto.scryptSync(String(password), actualSalt, 64).toString('base64url');
  return { hash, salt: actualSalt };
}

function verifyPassword(password, salt, hash) {
  const result = hashPassword(password, salt);
  return timingSafeEqual(result.hash, hash);
}

module.exports = {
  checkOrigin,
  parseCookies,
  setCustomerCookie,
  clearCustomerCookie,
  getCustomer,
  isCustomerSessionRevoked,
  requireCustomer,
  hashPassword,
  verifyPassword,
  revokeCustomer,
};
