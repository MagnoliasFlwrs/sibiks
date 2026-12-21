const filterButtons = document.querySelectorAll('[data-filter]');
const projects = document.querySelectorAll('[data-directions]');
const examples = document.querySelector('.cases');
const emptyMessage = document.querySelector('.case-filter [role="status"]');

// Избранный кейс и карточки могут относиться сразу к нескольким направлениям.
const filterProjects = (direction) => {
  filterButtons.forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.filter === direction));
  });

  projects.forEach((project) => {
    const directions = project.dataset.directions.split(' ');
    project.hidden = direction !== 'all' && !directions.includes(direction);
  });

  examples.hidden = !examples.querySelector('.case-card:not([hidden])');
  emptyMessage.hidden = [...projects].some((project) => !project.hidden);
};

filterButtons.forEach((button) => {
  button.addEventListener('click', () => filterProjects(button.dataset.filter));
});
