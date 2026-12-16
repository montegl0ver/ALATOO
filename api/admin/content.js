const { requireProtected } = require('../../lib/admin/auth');
const storage = require('../../lib/admin/storage');

const key = 'ALATOO:public-content:v1';

module.exports = async function handler(req, res) {
  if (!await requireProtected(req, res)) return;

  if (req.method === 'GET') {
    try {
      const result = await storage.read(key);
      return res.status(200).json(result);
    } catch {
      return res.status(502).json({ error: 'Не удалось прочитать хранилище.' });
    }
  }

  if (req.method === 'PUT') {
    const body = req.body && typeof req.body === 'object' ? req.body : null;
    if (!body || typeof body !== 'object') {
      return res.status(400).json({ error: 'Неверный JSON.' });
    }
    try {
      const result = await storage.write(key, body);
      if (!result.configured) {
        return res.status(503).json({ error: 'Постоянное хранилище не настроено.' });
      }
      return res.status(200).json({ ok: true });
    } catch {
      return res.status(502).json({ error: 'Не удалось сохранить хранилище.' });
    }
  }

  if (req.method === 'DELETE') {
    try {
      const result = await storage.remove(key);
      if (!result.configured) {
        return res.status(503).json({ error: 'Постоянное хранилище не настроено.' });
      }
      return res.status(200).json({ ok: true });
    } catch {
      return res.status(502).json({ error: 'Не удалось восстановить исходный текст.' });
    }
  }

  res.setHeader('Allow', 'GET, PUT, DELETE');
  return res.status(405).json({ error: 'Метод не поддерживается.' });
};
