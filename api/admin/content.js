const catalog = require('../../lib/tours');
const { requireProtected } = require('../../lib/admin/auth');
const storage = require('../../lib/admin/storage');

const key = 'ALATOO:public-content:v1';

module.exports = async function handler(req, res) {
  if (!await requireProtected(req, res)) return;

  if (req.query?.section === 'tours') {
    res.setHeader('Cache-Control', 'no-store');
    try {
      if (req.method === 'GET') return res.status(200).json(await catalog.list());
      if (req.method === 'PUT') {
        if (!catalog.valid(req.body)) return res.status(400).json({ error: 'Проверьте поля тура и ссылку на фото (HTTPS).' });
        const result = await catalog.save(req.body);
        if (!result.configured) return res.status(503).json({ error: 'Хранилище туров не настроено.' });
        return res.status(200).json({ ok: true });
      }
      res.setHeader('Allow', 'GET, PUT');
      return res.status(405).json({ error: 'Метод не поддерживается.' });
    } catch {
      return res.status(502).json({ error: 'Хранилище туров временно недоступно.' });
    }
  }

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
