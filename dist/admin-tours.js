(() => {
  const panel = document.getElementById('tourPanel');
  const form = document.getElementById('tourEditor');
  const list = document.getElementById('tourList');
  const status = document.getElementById('tourStatus');
  const endpoint = '/api/admin/content?section=tours';
  let tours = [];
  let currentId;

  function select(id) {
    list.replaceChildren(...tours.map(tour => new Option(tour.title, tour.id)), new Option('Добавить тур…', ''));
    list.value = id;
    const tour = tours.find(item => item.id === id);
    currentId = tour?.id || 'tour-' + crypto.randomUUID();
    for (const field of ['title', 'description', 'photo', 'price', 'category']) {
      form.elements[field].value = tour?.[field] ?? (field === 'category' ? 'mountain' : '');
    }
    form.elements.days.value = tour?.days.join('\n') || '';
  }

  document.getElementById('openTours').onclick = async () => {
    panel.classList.toggle('hidden');
    if (panel.classList.contains('hidden')) return;
    form.hidden = true;
    form.style.display = 'none';
    list.disabled = true;
    status.textContent = 'Загрузка…';
    try {
      const response = await fetch(endpoint, {cache: 'no-store'});
      if (!response.ok) throw new Error('Не удалось загрузить каталог.');
      const data = await response.json();
      tours = data.tours;
      select(tours[0]?.id || '');
      list.disabled = false;
      form.hidden = false;
      form.style.display = '';
      status.textContent = data.configured ? '' : 'Для публикации подключите хранилище Upstash.';
    } catch (error) { status.textContent = error.message; }
  };
  list.onchange = () => { select(list.value); status.textContent = ''; };
  form.onsubmit = async event => {
    event.preventDefault();
    const fields = Object.fromEntries(new FormData(form));
    const tour = {
      ...fields, id: currentId, title: fields.title.trim(), description: fields.description.trim(),
      photo: fields.photo.trim(), price: fields.price ? Number(fields.price) : null,
      days: fields.days.split('\n').map(day => day.trim()).filter(Boolean),
    };
    const submit = form.querySelector('[type="submit"]');
    submit.disabled = true;
    list.disabled = true;
    try {
      const token = document.cookie.split('; ').find(cookie => cookie.startsWith('alatoo_admin_csrf='))?.split('=')[1];
      const response = await fetch(endpoint, {
        method: 'PUT', headers: {'Content-Type': 'application/json', 'x-csrf-token': csrf || decodeURIComponent(token || '')},
        body: JSON.stringify(tour),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Не удалось сохранить тур.');
      tours = tours.filter(item => item.id !== tour.id).concat(tour);
      select(tour.id);
      status.textContent = 'Тур опубликован. Обновите страницу каталога, чтобы увидеть изменения.';
    } catch (error) { status.textContent = error.message; }
    finally { submit.disabled = false; list.disabled = false; }
  };
})();
