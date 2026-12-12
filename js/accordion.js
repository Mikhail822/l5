// Компонент 2: открыт максимум один блок, повторный клик закрывает его.
(() => {
  const buttons = [...document.querySelectorAll('#accordion-component .accordion-trigger')];
  buttons.forEach((button, index) => {
    button.addEventListener('click', () => {
      const shouldOpen = button.getAttribute('aria-expanded') !== 'true';
      buttons.forEach(item => {
        const open = item === button && shouldOpen;
        item.setAttribute('aria-expanded', String(open));
        document.getElementById(item.getAttribute('aria-controls')).hidden = !open;
        item.querySelector('span').textContent = open ? '−' : '+';
      });
    });
    button.addEventListener('keydown', event => {
      const keys = ['ArrowDown', 'ArrowUp', 'Home', 'End'];
      if (!keys.includes(event.key)) return;
      event.preventDefault();
      const next = event.key === 'Home' ? 0 : event.key === 'End' ? buttons.length - 1
        : (index + (event.key === 'ArrowDown' ? 1 : -1) + buttons.length) % buttons.length;
      buttons[next].focus();
    });
  });
})();
