(() => {
  const panel = document.getElementById('tourPanel');
  const form = document.getElementById('tourEditor');
  const list = document.getElementById('tourList');
  const status = document.getElementById('tourStatus');
  const endpoint = '/api/admin/tours';
  const add = document.getElementById('addTour');
  const remove = document.getElementById('deleteTour');
  const submit = form.querySelector('[type="submit"]');
  function busy(value) {
    for (const control of [list, add, remove, submit]) control.disabled = value;
  }
  let tours = [];
  let currentId;

  function select(id) {
    list.replaceChildren(...tours.map(tour => new Option(tour.title, tour.id)), new Option('Добавить тур…', ''));
    list.value = id;
    const tour = tours.find(item => item.id === id);
    remove.hidden = !tour;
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
    busy(true);
    status.textContent = 'Загрузка…';
    try {
      const response = await fetch(endpoint, {cache: 'no-store'});
      if (!response.ok) throw new Error('Не удалось загрузить каталог.');
      const data = await response.json();
      tours = data.tours;
      select(tours[0]?.id || '');
      busy(false);
      form.hidden = false;
      form.style.display = '';
      status.textContent = data.configured ? '' : 'Для публикации подключите хранилище Upstash.';
    } catch (error) { status.textContent = error.message; }
  };
  add.onclick = () => { select(''); status.textContent = ''; form.elements.title.focus(); };
  remove.onclick = async () => {
    const tour = tours.find(item => item.id === list.value);
    if (!tour || !confirm('Удалить тур «' + tour.title + '» из каталога?')) return;
    busy(true);
    try {
      const response = await fetch(endpoint + '/' + tour.id, {
        method: 'DELETE', headers: {'x-csrf-token': adminCsrfToken()},
      });
      if (!response.ok) throw new Error((await response.json()).error || 'Не удалось удалить тур.');
      tours = tours.filter(item => item.id !== tour.id);
      select(tours[0]?.id || '');
      status.textContent = 'Тур удалён.';
    } catch (error) { status.textContent = error.message; }
    finally { busy(false); }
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
    const creating = !list.value;
    busy(true);
    try {
      const response = await fetch(creating ? endpoint : endpoint + '/' + tour.id, {
        method: creating ? 'POST' : 'PUT', headers: {'Content-Type': 'application/json', 'x-csrf-token': adminCsrfToken()},
        body: JSON.stringify(tour),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Не удалось сохранить тур.');
      tours = tours.filter(item => item.id !== tour.id).concat(tour);
      select(tour.id);
      status.textContent = 'Тур опубликован. Обновите страницу каталога, чтобы увидеть изменения.';
    } catch (error) { status.textContent = error.message; }
    finally { busy(false); }
  };
})();
