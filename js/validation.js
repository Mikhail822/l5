// Компонент 3: своя валидация, сообщения рядом с полями. Отправки данных нет.
(() => {
  const form = document.querySelector('#signup-form');
  const status = document.querySelector('#form-status');
  const fields = ['name', 'email', 'password', 'confirm', 'consent'];
  const input = name => document.getElementById('signup-' + name);
  let submitted = false;
  function message(name) {
    const value = input(name).value;
    if (name === 'name') return value.trim().length < 2 ? 'Введите имя: минимум 2 символа.' : '';
    if (name === 'email') return !value.trim() ? 'Введите электронную почту.'
      : input(name).validity.typeMismatch || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) ? 'Введите корректный адрес, например name@example.com.' : '';
    if (name === 'password') return value.length < 8 ? 'Пароль должен содержать минимум 8 символов.'
      : !/\p{L}/u.test(value) || !/\d/.test(value) ? 'Добавьте в пароль хотя бы одну букву и одну цифру.' : '';
    if (name === 'confirm') return !value ? 'Повторите пароль.' : value !== input('password').value ? 'Пароли не совпадают.' : '';
    return input(name).checked ? '' : 'Подтвердите согласие с учебной проверкой.';
  }
  function validate(name) {
    const error = message(name);
    document.getElementById(name + '-error').textContent = error;
    input(name).setAttribute('aria-invalid', String(Boolean(error)));
    return !error;
  }
  fields.forEach(name => {
    input(name).addEventListener('blur', () => validate(name));
    input(name).addEventListener(name === 'consent' ? 'change' : 'input', () => {
      status.textContent = '';
      status.classList.remove('success');
      if (submitted || input(name).hasAttribute('aria-invalid')) validate(name);
      if (name === 'password' && input('confirm').value) validate('confirm');
    });
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    submitted = true;
    const validity = fields.map(name => validate(name));
    if (validity.every(Boolean)) {
      status.textContent = 'Все поля заполнены правильно! Учебная проверка пройдена. Данные не отправлялись.';
      status.classList.add('success');
      input('password').value = '';
      input('confirm').value = '';
    } else {
      status.classList.remove('success');
      status.textContent = 'Исправьте отмеченные поля.';
      input(fields[validity.indexOf(false)]).focus();
    }
  });
})();
