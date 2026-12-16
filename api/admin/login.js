const crypto = require('crypto');
const { checkOrigin, sessionCookie, clearSession, verifySession, timingSafeEqual, requireProtected, revokeSession } = require('../../lib/admin/auth');

module.exports = async function handler(req, res) {
  if (!checkOrigin(req)) return res.status(403).json({ error: 'Недопустимый источник запроса.' });

  if (req.method === 'GET') {
    return res.status(200).json({ authenticated: Boolean(verifySession(req)) });
  }

  if (req.method === 'POST') {
    if (!process.env.ALATOO_ADMIN_PASSWORD || !process.env.ALATOO_ADMIN_SESSION_SECRET) {
      return res.status(503).json({ error: 'Админка не настроена.' });
    }
    const body = req.body && typeof req.body === 'object' ? req.body : {};
    if (!timingSafeEqual(String(body.password || ''), process.env.ALATOO_ADMIN_PASSWORD)) {
      return res.status(401).json({ error: 'Неверный пароль.' });
    }
    const csrf = crypto.randomBytes(32).toString('base64url');
    sessionCookie(req, res, csrf);
    return res.status(200).json({ ok: true, csrf });
  }

  if (req.method === 'DELETE') {
    if (!await requireProtected(req, res)) return;
    await revokeSession(req);
    clearSession(res);
    return res.status(200).json({ ok: true });
  }

  res.setHeader('Allow', 'GET, POST, DELETE');
  return res.status(405).json({ error: 'Метод не поддерживается.' });
};
