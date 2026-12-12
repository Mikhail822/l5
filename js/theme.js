// Компонент 1: тема всей страницы и сохранение настройки.
(() => {
  const toggle = document.querySelector('#theme-toggle');
  const status = document.querySelector('#theme-status');
  let dark = false;
  try { dark = localStorage.getItem('lab5-theme') === 'dark'; } catch {}
  function render() {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    toggle.setAttribute('aria-checked', String(dark));
    status.textContent = dark ? 'Тёмная тема' : 'Светлая тема';
  }
  toggle.addEventListener('click', () => {
    dark = !dark;
    try { localStorage.setItem('lab5-theme', dark ? 'dark' : 'light'); } catch {}
    render();
  });
  render();
})();
