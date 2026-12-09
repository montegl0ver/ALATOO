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

  const name = clean(body.name, 80);
  const email = clean(body.email, 120);
  const contact = clean(body.contact, 100);
  const travellers = Number(body.travellers);
  const topic = clean(body.topic, 20);
  const message = clean(body.message, 1500);
  const consent = body.consent === true;
  const interest = typeof body.interest === 'string' && body.interest ? interests[body.interest] : '';
  const month = clean(body.month, 24);

  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (!name || !validEmail || !contact || !consent || !message || !topics.has(topic) ||
    !Number.isInteger(travellers) || travellers < 1 || travellers > 20 ||
    (typeof body.interest === 'string' && body.interest && !interest) || !months.has(month)) {
    return res.status(400).json({ error: 'Проверьте заполнение формы.' });
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) {
    return res.status(500).json({ error: 'Отправка заявок временно недоступна.' });
  }

  const topicLabels = {
    tour: 'Тур',
    partner: 'Партнёрство',
    experience: 'Впечатление',
    other: 'Другой вопрос',
  };

  const text = [
    'Новая заявка с сайта ALA TOO',
    `Имя: ${name}`,
    `Email: ${email}`,
    `Контакт: ${contact}`,
    `Тур: ${interest || 'Не выбран'}`,
    `Путешественников: ${travellers}`,
    `Тема: ${topicLabels[topic]}`,
    `Период: ${month}`,
    `Сообщение: ${message}`,
  ].join('\n');

  try {
    const telegramResponse = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, text }),
    });

    if (!telegramResponse.ok) {
      return res.status(502).json({ error: 'Не удалось отправить заявку. Попробуйте позже.' });
    }

    return res.status(200).json({ ok: true });
  } catch {
    return res.status(502).json({ error: 'Нет связи с Telegram. Попробуйте позже.' });
  }
};