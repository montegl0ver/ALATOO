const storage = require('../../lib/admin/storage');
const { requireCustomer } = require('../../lib/account/auth');

module.exports = async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Метод не поддерживается.' });
  }
  const customer = await requireCustomer(req, res);
  if (!customer) return;

  try {
    const index = await storage.read('ALATOO:all-leads');
    if (!index.configured) return res.status(503).json({ error: 'Хранилище заявок не настроено.' });
    const ids = Array.isArray(index.value) ? index.value : [];
    const leads = [];
    for (const id of ids) {
      const result = await storage.read(`ALATOO:lead:${id}`);
      if (result.value?.ownerId === customer.id) leads.push(result.value);
    }
    leads.sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
    return res.status(200).json({ leads });
  } catch {
    return res.status(502).json({ error: 'Не удалось загрузить заявки.' });
  }
};
