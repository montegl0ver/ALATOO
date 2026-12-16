const storage = require('../../lib/admin/storage');
const { checkOrigin, verifyPassword, setCustomerCookie } = require('../../lib/account/auth');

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
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  const password = typeof body.password === 'string' ? body.password : '';
  if (!email || !password) return res.status(400).json({ error: 'Введите email и пароль.' });

  try {
    const lookup = await storage.read(`ALATOO:customer-email:${encodeURIComponent(email)}`);
    if (!lookup.configured) return res.status(503).json({ error: 'Хранилище личного кабинета не настроено.' });
    if (!lookup.value?.id) return res.status(401).json({ error: 'Неверный email или пароль.' });
    const accountResult = await storage.read(`ALATOO:customer:${lookup.value.id}`);
    const account = accountResult.value;
    if (!account || !verifyPassword(password, account.passwordSalt, account.passwordHash)) {
      return res.status(401).json({ error: 'Неверный email или пароль.' });
    }
    const csrf = setCustomerCookie(req, res, account);
    return res.status(200).json({ ok: true, csrf, account: { id: account.id, name: account.name, email: account.email } });
  } catch {
    return res.status(502).json({ error: 'Не удалось войти.' });
  }
};
