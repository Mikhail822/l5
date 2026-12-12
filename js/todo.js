// Компонент 4: добавление, выполнение, удаление, фильтры и localStorage.
(() => {
  const form = document.querySelector('#todo-form');
  const input = document.querySelector('#todo-input');
  const list = document.querySelector('#todo-list');
  const error = document.querySelector('#todo-error');
  const filters = [...document.querySelectorAll('#todo-component [data-filter]')];
  let tasks = [], filter = 'all';
  try {
    const saved = JSON.parse(localStorage.getItem('lab5-tasks'));
    if (Array.isArray(saved)) tasks = saved.filter(t => t && typeof t.id === 'string'
      && typeof t.text === 'string' && t.text.trim() && t.text.length <= 120 && typeof t.done === 'boolean');
  } catch {}
  function save() {
    try { localStorage.setItem('lab5-tasks', JSON.stringify(tasks)); }
    catch { error.textContent = 'Задачи работают, но браузер запретил сохранение между посещениями.'; }
  }
  function render() {
    list.replaceChildren();
    const visible = tasks.filter(t => filter === 'all' || (filter === 'done' ? t.done : !t.done));
    visible.forEach(task => {
      const row = document.createElement('li');
      row.className = 'todo-item' + (task.done ? ' completed' : '');
      const label = document.createElement('label');
      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox'; checkbox.checked = task.done;
      checkbox.addEventListener('change', () => {
        task.done = checkbox.checked; save();
        // Сохраняем фокус при перестроении списка.
        render();
        const next = [...list.querySelectorAll('input')].find(item => item.dataset.id === task.id);
        if (next) next.focus(); else filters.find(b => b.dataset.filter === filter).focus();
      });
      checkbox.dataset.id = task.id;
      const text = document.createElement('span'); text.textContent = task.text;
      label.append(checkbox, text);
      const remove = document.createElement('button');
      remove.type = 'button'; remove.className = 'todo-delete'; remove.textContent = '×';
      remove.setAttribute('aria-label', 'Удалить задачу: ' + task.text);
      remove.addEventListener('click', () => { tasks = tasks.filter(t => t.id !== task.id); save(); render(); input.focus(); });
      row.append(label, remove); list.append(row);
    });
    const empty = document.querySelector('#todo-empty');
    empty.hidden = visible.length > 0;
    empty.textContent = !tasks.length ? 'Задач пока нет. Добавьте первую.'
      : filter === 'done' ? 'Выполненных задач пока нет.' : 'Все задачи выполнены. Отличная работа!';
    document.querySelector('#todo-count').textContent = 'Осталось: ' + tasks.filter(t => !t.done).length + ' из ' + tasks.length;
    document.querySelector('#todo-clear').disabled = !tasks.some(t => t.done);
    filters.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === filter)));
  }
  form.addEventListener('submit', event => {
    event.preventDefault();
    const text = input.value.trim();
    if (!text) { error.textContent = 'Введите текст задачи.'; input.focus(); return; }
    error.textContent = '';
    const id = typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2);
    tasks.push({id, text, done: false}); filter = 'all'; save(); input.value = ''; render(); input.focus();
  });
  filters.forEach(button => button.addEventListener('click', () => { filter = button.dataset.filter; render(); }));
  document.querySelector('#todo-clear').addEventListener('click', () => { tasks = tasks.filter(t => !t.done); save(); render(); });
  render();
})();
