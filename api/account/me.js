const storage = require('../../lib/admin/storage');
const { requireCustomer, clearCustomerCookie, checkOrigin, revokeCustomer } = require('../../lib/account/auth');

module.exports = async function handler(req, res) {
  if (!checkOrigin(req)) return res.status(403).json({ error: 'Недопустимый источник запроса.' });
  if (req.method === 'DELETE') {
    const customer = await requireCustomer(req, res);
    if (!customer) return;
    await revokeCustomer(req);
    clearCustomerCookie(res);
    return res.status(200).json({ ok: true });
  }
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET, DELETE');
    return res.status(405).json({ error: 'Метод не поддерживается.' });
  }
  const customer = await requireCustomer(req, res);
  if (!customer) return;
  try {
    const result = await storage.read(`ALATOO:customer:${customer.id}`);
    if (!result.value) return res.status(401).json({ error: 'Аккаунт не найден.' });
    const account = result.value;
    return res.status(200).json({
      account: {
        id: account.id,
        name: account.name,
        email: account.email,
        googleLinked: Boolean(account.googleSub),
      },
    });
  } catch {
    return res.status(502).json({ error: 'Не удалось загрузить профиль.' });
  }
};
