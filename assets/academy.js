const navToggle = document.querySelector('.nav-toggle');
const navigation = document.querySelector('.main-nav');
const compactNav = window.matchMedia('(max-width: 760px)');

function setNavigation(expanded) {
  navigation.classList.toggle('nav-open', expanded);
  navToggle.setAttribute('aria-expanded', String(expanded));
  navToggle.setAttribute('aria-label', expanded ? 'Tutup menu' : 'Buka menu');
  navToggle.querySelector('use').setAttribute('href', expanded ? '#x' : '#menu');
}

function updateNavigation() {
  setNavigation(false);
  navToggle.hidden = !compactNav.matches;
  navigation.classList.toggle('nav-compact', compactNav.matches);
}

navToggle.addEventListener('click', () => {
  setNavigation(navToggle.getAttribute('aria-expanded') === 'false');
});
navigation.addEventListener('click', (event) => {
  if (compactNav.matches && event.target.closest('a')) {
    setNavigation(false);
  }
});
document.querySelector('.site-header').addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && navToggle.getAttribute('aria-expanded') === 'true') {
    setNavigation(false);
    navToggle.focus();
  }
});
compactNav.addEventListener('change', updateNavigation);
updateNavigation();

const controls = document.querySelector('.catalog-controls');
const filters = Array.from(controls.querySelectorAll('[data-filter]'));
const viewButtons = Array.from(controls.querySelectorAll('[data-view]'));
const catalog = document.querySelector('#catalog-results');
const search = document.querySelector('#catalog-search');
const courses = Array.from(catalog.querySelectorAll('.course-card'));
const empty = document.querySelector('#catalog-empty');
const status = document.querySelector('#catalog-status');
let category = 'all';

function normalizeSearch(value) {
  return value.toLocaleLowerCase('id').normalize('NFD').replace(/[^\p{L}\p{N}\s]/gu, '').trim();
}

const courseKeywords = courses.map((course) => normalizeSearch(
  course.textContent + ' ' + course.dataset.keywords
));

function updateCatalog() {
  const query = normalizeSearch(search.value);
  let visible = 0;
  courses.forEach((course, index) => {
    const inCategory = category === 'all' || course.dataset.category === category;
    course.hidden = !inCategory || !courseKeywords[index].includes(query);
    visible += Number(!course.hidden);
  });
  empty.hidden = visible !== 0;
  status.textContent = visible ? `${visible} ranah ditampilkan.` : 'Tidak ada ranah yang cocok.';
}

function selectFilter(filter) {
  category = filter;
  filters.forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.filter === category));
  });
  updateCatalog();
}

controls.addEventListener('click', (event) => {
  const button = event.target.closest('[data-filter]');
  if (button) {
    selectFilter(button.dataset.filter);
  }
});
viewButtons.forEach((button) => {
  button.addEventListener('click', () => {
    catalog.dataset.view = button.dataset.view;
    viewButtons.forEach((option) => {
      option.setAttribute('aria-pressed', String(option === button));
    });
  });
});
search.addEventListener('input', updateCatalog);
empty.querySelector('button').addEventListener('click', () => {
  search.value = '';
  selectFilter('all');
  search.focus();
});
controls.hidden = false;
