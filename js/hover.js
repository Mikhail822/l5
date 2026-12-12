// Компонент 7: JS управляет состоянием анимации, CSS — переходами.
(() => {
  const card = document.querySelector('#hover-card');
  const status = document.querySelector('#hover-status');
  let hovered = false, focused = false, pinned = false;
  function render() {
    const active = hovered || focused || pinned;
    card.classList.toggle('is-active', active);
    card.setAttribute('aria-pressed', String(pinned));
    status.textContent = pinned ? 'Анимация закреплена. Нажмите ещё раз, чтобы отключить.'
      : active ? 'Есть контакт! Карточка реагирует на ваше действие.' : 'Карточка ждёт вашего действия.';
  }
  card.addEventListener('pointerenter', event => { if (event.pointerType !== 'touch') { hovered = true; render(); } });
  card.addEventListener('pointerleave', () => { hovered = false; render(); });
  card.addEventListener('focus', () => { focused = true; render(); });
  card.addEventListener('blur', () => { focused = false; render(); });
  card.addEventListener('click', () => {
    pinned = !pinned;
    if (!pinned) { hovered = false; focused = false; }
    render();
  });
  render();
})();
