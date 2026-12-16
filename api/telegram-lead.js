const crypto = require('crypto');
const storage = require('../lib/admin/storage');
const { getCustomer } = require('../lib/account/auth');

const interests = {
  lake: 'Вокруг Иссык-Куля',
  mountain: 'Тропами Ала-Арчи',
  culture: 'Под небом Сон-Куля',
  jyrgalan: 'Пешком по Джыргалану',
};

const topics = new Set(['tour', 'partner', 'experience', 'other']);
const months = new Set(['Пока выбираю', 'Июнь', 'Июль', 'Август', 'Сентябрь']);
const rateLimit = new Map();

function clean(value, maxLength) {
  if (typeof value !== 'string') return '';
  return value.replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, maxLength);
}

function getClientKey(req) {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded) return forwarded.split(',')[0].trim();
  return req.socket?.remoteAddress || req.connection?.remoteAddress || 'unknown';
}

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Метод не поддерживается.' });
  }

  const contentLength = Number(req.headers['content-length']);
  if (Number.isFinite(contentLength) && contentLength > 8192) {
    return res.status(413).json({ error: 'Слишком большой запрос.' });
  }

  const now = Date.now();
  const key = getClientKey(req);
  const limit = rateLimit.get(key);
  if (limit && limit.resetAt > now && limit.count >= 8) {
    res.setHeader('Retry-After', Math.ceil((limit.resetAt - now) / 1000).toString());
    return res.status(429).json({ error: 'Слишком много заявок. Попробуйте позже.' });
  }
  if (!limit || limit.resetAt <= now) {
    rateLimit.set(key, { count: 1, resetAt: now + 10 * 60 * 1000 });
  } else {
    limit.count += 1;
  }

  const body = req.body && typeof req.body === 'object' ? req.body : {};
  if (clean(body.website, 200)) return res.status(200).json({ ok: true });

  let name = clean(body.name, 80);
  const email = clean(body.email, 120);
  const contact = clean(body.contact, 100);
  const travellers = Number(body.travellers);
  const topic = clean(body.topic, 20);
  const message = clean(body.message, 1500);
  const consent = body.consent === true;
  const interest = typeof body.interest === 'string' && body.interest ? interests[body.interest] : '';
  const month = clean(body.month, 24);

  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const digits = contact.replace(/[^0-9]/g, '');
  const validContact = /^@[A-Za-z0-9_]{1,32}$/.test(contact) ||
    (/^\+?[0-9 ()-]+$/.test(contact) && digits.length >= 7 && digits.length <= 15);
  if (!name || (!validEmail && !validContact) || (email && !validEmail) || !consent || !topics.has(topic) ||
    !Number.isInteger(travellers) || travellers < 1 || travellers > 20 ||
    (typeof body.interest === 'string' && body.interest && !interest) || !months.has(month)) {
    return res.status(400).json({ error: 'Проверьте заполнение формы.' });
  }

  const topicLabels = {
    tour: 'Тур',
    partner: 'Партнёрство',
    experience: 'Впечатление',
    other: 'Другой вопрос',
  };

  const customer = getCustomer(req);
  if (customer?.id) {
    try {
      const account = await storage.read(`ALATOO:customer:${customer.id}`);
      if (account.value) {
        if (account.value.name) name = clean(account.value.name, 80);
      }
    } catch {}
  }
  const idempotencyKey = clean(body.idempotencyKey, 100);
  const leadId = crypto.randomUUID();
  const idempotencyStorageKey = idempotencyKey
    ? `ALATOO:idempotency:${crypto.createHash('sha256').update(`${customer?.id || 'guest'}:${idempotencyKey}`).digest('hex')}`
    : '';

  let storageConfigured = false;
  let stored = false;
  let dedupeClaimed = false;
  if (idempotencyKey) {
    try {
      const claim = await storage.writeIfAbsent(idempotencyStorageKey, { leadId });
      if (claim.configured && !claim.created) {
        const dedupe = await storage.read(idempotencyStorageKey);
        const existingLeadId = dedupe.value?.leadId;
        const existingLead = existingLeadId ? await storage.read(`ALATOO:lead:${existingLeadId}`) : { value: null };
        return res.status(200).json({ ok: true, leadId: existingLeadId || null, duplicate: true, telegramSent: Boolean(existingLead.value?.telegramSent) });
      }
      dedupeClaimed = claim.configured && claim.created;
    } catch {
      return res.status(503).json({ error: 'Не удалось проверить повтор заявки. Попробуйте позже.' });
    }
  }

  try {
    const leadIndex = await storage.read('ALATOO:all-leads');
    storageConfigured = leadIndex.configured;
    if (storageConfigured) {
      const allIds = Array.isArray(leadIndex.value) ? leadIndex.value : [];
      const lead = {
        id: leadId,
        ownerId: customer?.id || null,
        name,
        email,
        contact,
        travellers,
        topic,
        topicLabel: topicLabels[topic],
        interest: interest || null,
        month,
        message,
        status: 'Получена',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        telegramSent: false,
      };
      await storage.write(`ALATOO:lead:${leadId}`, lead);
      await storage.write('ALATOO:all-leads', [leadId, ...allIds.filter(id => id !== leadId)]);
      if (customer?.id) {
        const accountIndex = await storage.read(`ALATOO:customer-leads:${customer.id}`);
        const accountIds = Array.isArray(accountIndex.value) ? accountIndex.value : [];
        await storage.write(`ALATOO:customer-leads:${customer.id}`, [leadId, ...accountIds.filter(id => id !== leadId)]);
      }
      stored = true;
    } else if (customer?.id) {
      return res.status(503).json({ error: 'Хранилище заявок временно недоступно.' });
    }
  } catch {
    if (dedupeClaimed) {
      try { await storage.remove(idempotencyStorageKey); } catch {}
    }
    if (customer?.id) return res.status(503).json({ error: 'Хранилище заявок временно недоступно.' });
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) {
    if (stored) {
      return res.status(200).json({ ok: true, leadId, stored: true, telegramSent: false });
    }
    return res.status(500).json({ error: 'Отправка заявок временно недоступна.' });
  }

  const text = [
    'Новая заявка с сайта ALA TOO',
    `Имя: ${name}`,
    email && `Email: ${email}`,
    contact && `Контакт: ${contact}`,
    `Тур: ${interest || 'Не выбран'}`,
    `Путешественников: ${travellers}`,
    `Тема: ${topicLabels[topic]}`,
    `Период: ${month}`,
    message && `Сообщение: ${message}`,
  ].filter(Boolean).join('\n');

  try {
    const telegramResponse = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, text }),
    });

    if (!telegramResponse.ok) {
      if (stored) {
        return res.status(200).json({ ok: true, leadId, stored: true, telegramSent: false });
      }
      return res.status(502).json({ error: 'Не удалось отправить заявку. Попробуйте позже.' });
    }

    if (stored) {
      try {
        const lead = await storage.read(`ALATOO:lead:${leadId}`);
        if (lead.value) await storage.write(`ALATOO:lead:${leadId}`, { ...lead.value, telegramSent: true });
      } catch {}
    }

    return res.status(200).json({ ok: true, leadId, stored, telegramSent: true });
  } catch {
    if (stored) {
      return res.status(200).json({ ok: true, leadId, stored: true, telegramSent: false });
    }
    return res.status(502).json({ error: 'Нет связи с Telegram. Попробуйте позже.' });
  }
};