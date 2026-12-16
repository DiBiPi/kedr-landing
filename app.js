const modelField = document.querySelector('#model');
const form = document.querySelector('#request-form');
const status = document.querySelector('#request-status');

document.querySelectorAll('[data-model]').forEach((link) => {
  link.addEventListener('click', () => {
    modelField.value = link.dataset.model;
    status.textContent = '';
  });
});

form.addEventListener('input', () => {
  status.textContent = '';
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  if (!data.get('name').trim()) {
    const nameField = form.elements.namedItem('name');
    nameField.value = '';
    nameField.reportValidity();
    return;
  }
  const model = data.get('model') || 'подбор модели';
  status.textContent = 'Демо-заявка проверена: ' + model + '. Данные никуда не отправлены.';
  form.reset();
});
