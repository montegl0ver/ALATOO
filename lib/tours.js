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
    catalog.set(tour.id, tour);
  }
  return { configured: result.configured, tours: [...catalog.values()] };
}

async function save(tour) {
  const { id, title, description, category, photo, price, days } = tour;
  return catalogCommand(['HSET', key, id, JSON.stringify({ id, title, description, category, photo, price, days })]);
}

async function titleFor(id) {
  if (!validId(id)) return '';
  const result = await catalogCommand(['HGET', key, id]);
  return result.value ? JSON.parse(result.value).title : builtIn(id)?.title || '';
}

module.exports = { list, save, valid, titleFor };
