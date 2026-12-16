function persistence() {
  return {
    url: process.env.UPSTASH_REDIS_REST_URL,
    token: process.env.UPSTASH_REDIS_REST_TOKEN,
  };
}

function headers(token) {
  return { Authorization: `Bearer ${token}` };
}

async function read(key) {
  const config = persistence();
  if (!config.url || !config.token) return { configured: false, value: null };
  const response = await fetch(`${config.url.replace(/\/$/, '')}/get/${encodeURIComponent(key)}`, {
    headers: headers(config.token),
  });
  if (!response.ok) throw new Error('Storage read failed');
  const payload = await response.json();
  if (!payload.result) return { configured: true, value: null };
  try {
    return { configured: true, value: JSON.parse(payload.result) };
  } catch {
    return { configured: true, value: null };
  }
}

async function write(key, value) {
  const config = persistence();
  if (!config.url || !config.token) return { configured: false };
  const response = await fetch(`${config.url.replace(/\/$/, '')}/set/${encodeURIComponent(key)}/${encodeURIComponent(JSON.stringify(value))}`, {
    method: 'POST',
    headers: headers(config.token),
  });
  if (!response.ok) throw new Error('Storage write failed');
  return { configured: true };
}

async function writeIfAbsent(key, value) {
  const config = persistence();
  if (!config.url || !config.token) return { configured: false, created: false };
  const response = await fetch(`${config.url.replace(/\/$/, '')}/set/${encodeURIComponent(key)}/${encodeURIComponent(JSON.stringify(value))}?NX`, {
    method: 'POST',
    headers: headers(config.token),
  });
  if (!response.ok) throw new Error('Storage conditional write failed');
  const payload = await response.json();
  return { configured: true, created: payload.result === 'OK' };
}

async function remove(key) {
  const config = persistence();
  if (!config.url || !config.token) return { configured: false };
  const response = await fetch(`${config.url.replace(/\/$/, '')}/del/${encodeURIComponent(key)}`, {
    method: 'POST',
    headers: headers(config.token),
  });
  if (!response.ok) throw new Error('Storage delete failed');
  return { configured: true };
}

module.exports = { read, write, writeIfAbsent, remove, persistence };

async function catalogCommand(command) {
  const { url, token } = persistence();
  if (!url || !token) return { configured: false };
  const response = await fetch(url.replace(/\/$/, ''), {
    method: 'POST',
    headers: { ...headers(token), 'Content-Type': 'application/json' },
    body: JSON.stringify(command),
  });
  if (!response.ok) throw new Error('Catalog storage unavailable');
  const payload = await response.json();
  if (payload.error) throw new Error('Catalog command failed');
  return { configured: true, value: payload.result };
}

module.exports.catalogCommand = catalogCommand;
