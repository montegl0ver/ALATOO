const storage = require('../lib/admin/storage');

module.exports = async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Метод не поддерживается.' });
  }
  if (req.query?.section === 'tours') {
    res.setHeader('Cache-Control', 'no-store');
    try {
      const { tours } = await require('../lib/tours').list();
      return res.status(200).json({ tours });
    } catch {
      return res.status(502).json({ error: 'Каталог временно недоступен.' });
    }
  }
  try {
    const result = await storage.read('ALATOO:public-content:v1');
    return res.status(200).json(result.value || {});
  } catch {
    return res.status(200).json({});
  }
};
