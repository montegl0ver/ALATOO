const catalog = require('../../lib/tours');
const { requireProtected } = require('../../lib/admin/auth');
const storage = require('../../lib/admin/storage');

const key = 'ALATOO:public-content:v1';

module.exports = async function handler(req, res) {
  if (!await requireProtected(req, res)) return;

  const section = req.query?.section;
  if (section === 'tour-list' || section === 'tour-item') {
    const collection = section === 'tour-list';
    const methods = collection ? ['GET', 'POST'] : ['GET', 'PUT', 'DELETE'];
    res.setHeader('Cache-Control', 'no-store');
    if (!methods.includes(req.method)) {
      res.setHeader('Allow', methods.join(', '));
      return res.status(405).json({ error: 'Метод не поддерживается.' });
    }
    const id = collection ? req.body?.id ?? 'tour-' + require('crypto').randomUUID() : req.query.id;
    if (!collection && !catalog.validId(id)) return res.status(404).json({ error: 'Тур не найден.' });
    try {
      if (req.method === 'GET') {
        if (collection) return res.status(200).json(await catalog.list());
        const tour = await catalog.find(id);
        return tour ? res.status(200).json(tour) : res.status(404).json({ error: 'Тур не найден.' });
      }
      const deleting = req.method === 'DELETE';
      const tour = { ...req.body, id };
      if (!deleting && (!catalog.valid(tour) || (req.body?.id !== undefined && req.body.id !== id))) {
        return res.status(400).json({ error: 'Проверьте идентификатор и поля тура.' });
      }
      const result = await catalog.change(deleting ? 'delete' : collection ? 'create' : 'update', id, tour);
      if (!result.configured) return res.status(503).json({ error: 'Хранилище туров не настроено.' });
      if (result.value === 404) return res.status(404).json({ error: 'Тур не найден.' });
      if (result.value === 409) return res.status(409).json({ error: 'Такой тур уже существует.' });
      if (deleting) return res.status(204).end();
      if (collection) res.setHeader('Location', '/api/admin/tours/' + id);
      return res.status(collection ? 201 : 200).json({ ok: true, id });
    } catch {
      return res.status(502).json({ error: 'Хранилище туров временно недоступно.' });
    }
  }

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
