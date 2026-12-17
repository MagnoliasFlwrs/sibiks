const resumeSection = document.querySelector('#resume');
const resumeForm = resumeSection.querySelector('form');
const resumeButton = document.querySelector('[data-open-resume]');
const resumeFile = resumeForm.elements.namedItem('resume');
const fileName = document.querySelector('#file-name');
const resumeStatus = resumeForm.querySelector('.resume__status');

resumeButton.addEventListener('click', () => {
  resumeSection.hidden = false;
  resumeButton.setAttribute('aria-expanded', 'true');
  resumeSection.scrollIntoView();
  resumeForm.elements.namedItem('name').focus({ preventScroll: true });
});

resumeSection.querySelector('[data-close-resume]').addEventListener('click', () => {
  resumeSection.hidden = true;
  resumeButton.setAttribute('aria-expanded', 'false');
  resumeButton.focus();
});

// Фильтр диалога выбора файла можно обойти, поэтому проверяем и сам выбор.
resumeFile.addEventListener('change', () => {
  const file = resumeFile.files[0];
  fileName.textContent = file?.name || '';
  resumeFile.setCustomValidity('');

  if (file && !/\.(pdf|docx?)$/i.test(file.name)) {
    resumeFile.setCustomValidity('Выберите файл PDF, DOC или DOCX.');
  } else if (file && file.size > 10 * 1024 * 1024) {
    resumeFile.setCustomValidity('Размер резюме не должен превышать 10 МБ.');
  }

  if (file) resumeFile.reportValidity();
});

resumeForm.addEventListener('input', () => {
  resumeStatus.textContent = '';
});

// До подключения серверного обработчика резюме остаётся на устройстве.
resumeForm.addEventListener('submit', (event) => {
  event.preventDefault();
  resumeStatus.textContent = 'Демонстрационный режим. Отправка не подключена, резюме и личные данные не переданы.';
  resumeStatus.scrollIntoView({ block: 'nearest' });
});
