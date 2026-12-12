// Компонент 6: размер текста в примере, границы 14–30 px, сохранение.
(() => {
  const preview = document.querySelector('#font-preview');
  const minus = document.querySelector('#font-minus');
  const plus = document.querySelector('#font-plus');
  let size = 18;
  try { const saved = Number(localStorage.getItem('lab5-font')); if (Number.isInteger(saved) && saved >= 14 && saved <= 30 && saved % 2 === 0) size = saved; } catch {}
  function render() {
    preview.style.fontSize = size + 'px';
    document.querySelector('#font-value').textContent = size + ' px';
    minus.disabled = size === 14; plus.disabled = size === 30;
    try { localStorage.setItem('lab5-font', String(size)); } catch {}
  }
  minus.addEventListener('click', () => { size = Math.max(14, size - 2); render(); });
  plus.addEventListener('click', () => { size = Math.min(30, size + 2); render(); });
  document.querySelector('#font-reset').addEventListener('click', () => { size = 18; render(); });
  render();
})();
