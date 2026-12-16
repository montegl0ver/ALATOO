const crypto = require('crypto');
const storage = require('../../lib/admin/storage');
const { checkOrigin, hashPassword, setCustomerCookie } = require('../../lib/account/auth');

function clean(value, maxLength) {
  return typeof value === 'string' ? value.replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, maxLength) : '';
}

module.exports = async function handler(req, res) {
  if (!checkOrigin(req)) return res.status(403).json({ error: 'Недопустимый источник запроса.' });
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Метод не поддерживается.' });
  }
  if (!process.env.ALATOO_CUSTOMER_SESSION_SECRET) {
    return res.status(503).json({ error: 'Личный кабинет временно не настроен.' });
  }
  const body = req.body && typeof req.body === 'object' ? req.body : {};
  const name = clean(body.name, 80);
  const email = clean(body.email, 120).toLowerCase();
  const password = typeof body.password === 'string' ? body.password : '';
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || password.length < 8) {
    return res.status(400).json({ error: 'Проверьте имя, email и пароль (минимум 8 символов).' });
  }

  try {
    const existing = await storage.read(`ALATOO:customer-email:${encodeURIComponent(email)}`);
    if (!existing.configured) return res.status(503).json({ error: 'Хранилище личного кабинета не настроено.' });
    if (existing.value) return res.status(409).json({ error: 'Аккаунт с таким email уже существует.' });

    const id = crypto.randomUUID();
    const credentials = hashPassword(password);
    const account = { id, name, email, passwordHash: credentials.hash, passwordSalt: credentials.salt, createdAt: new Date().toISOString() };
    await storage.write(`ALATOO:customer-email:${encodeURIComponent(email)}`, { id });
    await storage.write(`ALATOO:customer:${id}`, account);
    const csrf = setCustomerCookie(req, res, account);
    return res.status(201).json({ ok: true, csrf, account: { id, name, email } });
  } catch {
    return res.status(502).json({ error: 'Не удалось создать аккаунт.' });
  }
};
