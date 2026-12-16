const storage = require('../../lib/admin/storage');
const { requireProtected } = require('../../lib/admin/auth');

const statuses = new Set(['Получена', 'В работе', 'Подтверждена', 'Отклонена']);

module.exports = async function handler(req, res) {
  if (!await requireProtected(req, res)) return;

  if (req.method === 'GET') {
    try {
      const index = await storage.read('ALATOO:all-leads');
      if (!index.configured) return res.status(503).json({ error: 'Хранилище заявок не настроено.' });
      const ids = Array.isArray(index.value) ? index.value : [];
      const leads = [];
      for (const id of ids) {
        const result = await storage.read(`ALATOO:lead:${id}`);
        if (result.value) leads.push(result.value);
      }
      leads.sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
      return res.status(200).json({ leads, statuses: [...statuses] });
    } catch {
      return res.status(502).json({ error: 'Не удалось загрузить заявки.' });
    }
  }

  if (req.method === 'PATCH') {
    const body = req.body && typeof req.body === 'object' ? req.body : {};
    if (!statuses.has(body.status)) return res.status(400).json({ error: 'Недопустимый статус.' });
    if (typeof body.leadId !== 'string' || !body.leadId) return res.status(400).json({ error: 'Не указан ID заявки.' });
    const validDate = value => value === null || value === '' ||
      (typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(`${value}T00:00:00Z`)));
    const hasStartDate = Object.hasOwn(body, 'startDate');
    const hasEndDate = Object.hasOwn(body, 'endDate');
    const hasPrice = Object.hasOwn(body, 'totalPrice');
    if (hasStartDate && !validDate(body.startDate)) return res.status(400).json({ error: 'Некорректная дата начала.' });
    if (hasEndDate && !validDate(body.endDate)) return res.status(400).json({ error: 'Некорректная дата окончания.' });
    if (hasPrice && body.totalPrice !== null && body.totalPrice !== '' &&
      (!Number.isFinite(Number(body.totalPrice)) || Number(body.totalPrice) < 0)) {
      return res.status(400).json({ error: 'Некорректная итоговая цена.' });
    }
    if (hasPrice && body.totalPrice !== null && body.totalPrice !== '' && !['KGS', 'USD'].includes(body.currency)) {
      return res.status(400).json({ error: 'Выберите валюту KGS или USD.' });
    }
    try {
      const result = await storage.read(`ALATOO:lead:${body.leadId}`);
      if (!result.value) return res.status(404).json({ error: 'Заявка не найдена.' });
      const lead = {
        ...result.value,
        status: body.status,
        ...(hasStartDate ? { startDate: body.startDate || null } : {}),
        ...(hasEndDate ? { endDate: body.endDate || null } : {}),
        ...(hasPrice ? { totalPrice: body.totalPrice === '' ? null : body.totalPrice } : {}),
        ...(Object.hasOwn(body, 'currency') ? { currency: body.currency || null } : {}),
        updatedAt: new Date().toISOString(),
      };
      if (lead.startDate && lead.endDate && lead.endDate < lead.startDate) {
        return res.status(400).json({ error: 'Дата окончания раньше даты начала.' });
      }
      await storage.write(`ALATOO:lead:${body.leadId}`, lead);
      return res.status(200).json({ ok: true, lead });
    } catch {
      return res.status(502).json({ error: 'Не удалось изменить статус.' });
    }
  }

  res.setHeader('Allow', 'GET, PATCH');
  return res.status(405).json({ error: 'Метод не поддерживается.' });
};
