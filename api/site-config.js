module.exports = async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Метод не поддерживается.' });
  }

  const rate = Number(process.env.ALATOO_USD_RATE);
  return res.status(200).json({
    usdRate: Number.isFinite(rate) && rate > 0 ? rate : null,
  });
};
