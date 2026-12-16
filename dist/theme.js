(() => {
  const root = document.documentElement;
  const key = 'ala-too-theme';
  let theme;
  try { theme = localStorage.getItem(key); } catch {}
  root.dataset.theme = theme === 'dark' ? 'dark' : 'light';

  document.addEventListener('DOMContentLoaded', () => {
    const button = document.getElementById('themeSwitch');
    const update = () => {
      const dark = root.dataset.theme === 'dark';
      button.textContent = dark ? '☀' : '☾';
      button.title = {ru: 'Ночной режим', en: 'Night mode', ky: 'Түнкү режим'}[root.lang] || 'Night mode';
      button.setAttribute('aria-label', button.title);
      button.setAttribute('aria-pressed', String(dark));
    };
    button.addEventListener('click', () => {
      root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem(key, root.dataset.theme); } catch {}
      update();
    });
    new MutationObserver(update).observe(root, {attributes: true, attributeFilter: ['lang']});
    update();
  });
})();
