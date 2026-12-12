// Компонент 5: имитация загрузки, пауза, продолжение, сброс и ручное изменение.
(() => {
  const range = document.querySelector('#progress-range');
  const bar = document.querySelector('#progress-bar');
  const fill = document.querySelector('#progress-fill');
  const output = document.querySelector('#progress-value');
  const start = document.querySelector('#progress-start');
  const status = document.querySelector('#progress-status');
  let value = 0, timer = null;
  function stop() { if (timer !== null) clearInterval(timer); timer = null; }
  function render() {
    range.value = value; output.textContent = value + '%'; fill.style.width = value + '%';
    bar.setAttribute('aria-valuenow', String(value));
    start.textContent = timer !== null ? 'Пауза' : value === 100 ? 'Заново' : value > 0 ? 'Продолжить' : 'Запустить';
  }
  start.addEventListener('click', () => {
    if (timer !== null) { stop(); status.textContent = 'На паузе: ' + value + '%.'; render(); return; }
    if (value === 100) value = 0;
    status.textContent = 'Идёт учебная загрузка…';
    timer = setInterval(() => {
      value = Math.min(100, value + 1);
      if (value === 100) { stop(); status.textContent = 'Готово! Прогресс достиг 100%.'; }
      render();
    }, 100);
    render();
  });
  range.addEventListener('input', () => {
    stop(); value = Number(range.value);
    status.textContent = value === 100 ? 'Готово! Прогресс достиг 100%.' : 'Установлено вручную: ' + value + '%.';
    render();
  });
  document.querySelector('#progress-reset').addEventListener('click', () => { stop(); value = 0; status.textContent = 'Готов к запуску.'; render(); });
  window.addEventListener('pagehide', stop);
  render();
})();
