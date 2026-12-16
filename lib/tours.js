const defaults = require('./tour-defaults.json');
const { catalogCommand } = require('./admin/storage');
const key = 'ALATOO:tours:v1';
const customId = /^tour-[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/;
const builtIn = id => defaults.find(tour => tour.id === id);
const validId = id => typeof id === 'string' && (Boolean(builtIn(id)) || customId.test(id));

function valid(tour) {
  const text = (value, max) => typeof value === 'string' && value.trim().length > 0 && value.length <= max;
  if (!tour || !validId(tour.id) || !text(tour.title, 120) || !text(tour.description, 1200) ||
      !['lake', 'mountain', 'culture'].includes(tour.category) || (tour.photo !== '' && !text(tour.photo, 2048)) ||
      !(tour.price === null || (Number.isSafeInteger(tour.price) && tour.price > 0)) ||
      !Array.isArray(tour.days) || tour.days.length > 90 || !tour.days.every(day => text(day, 1000))) return false;
  if (tour.photo === '') return true;
  try { return new URL(tour.photo).protocol === 'https:'; } catch { return false; }
}

async function list() {
  const result = await catalogCommand(['HVALS', key]);
  const catalog = new Map(defaults.map(tour => [tour.id, tour]));
  for (const raw of result.value || []) {
    const tour = JSON.parse(raw);
    if (tour.deleted) catalog.delete(tour.id);
    else catalog.set(tour.id, tour);
  }
  return { configured: result.configured, tours: [...catalog.values()] };
}

async function save(tour) {
  const { id, title, description, category, photo, price, days } = tour;
  return catalogCommand(['HSET', key, id, JSON.stringify({ id, title, description, category, photo, price, days })]);
}

async function find(id) {
  if (!validId(id)) return null;
  const result = await catalogCommand(['HGET', key, id]);
  const tour = result.value ? JSON.parse(result.value) : builtIn(id);
  return tour && !tour.deleted ? tour : null;
}

async function titleFor(id) {
  return (await find(id))?.title || '';
}

// Check existence and mutate the hash in one Redis operation, including built-in defaults.
const changeScript = `
  local raw = redis.call('HGET', KEYS[1], ARGV[1])
  local exists = ARGV[2] == 'builtin'
  if raw then exists = not cjson.decode(raw).deleted end
  if ARGV[3] == 'create' and exists then return 409 end
  if ARGV[3] ~= 'create' and not exists then return 404 end
  redis.call('HSET', KEYS[1], ARGV[1], ARGV[4])
  return 200
`;

async function change(mode, id, body) {
  const value = mode === 'delete' ? { id, deleted: true } : {
    id, title: body.title, category: body.category, photo: body.photo,
    price: body.price, description: body.description, days: body.days,
  };
  return catalogCommand(['EVAL', changeScript, 1, key, id, builtIn(id) ? 'builtin' : 'custom', mode, JSON.stringify(value)]);
}

module.exports = { list, save, valid, validId, titleFor, find, change };
