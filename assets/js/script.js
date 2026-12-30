'use strict';
// Based on the vCard template by codewithsadee (MIT)
const all = (s) => [...document.querySelectorAll(s)];
const one = (s) => document.querySelector(s);

const sidebar = one('[data-sidebar]'), sidebarBtn = one('[data-sidebar-btn]');
sidebarBtn.addEventListener('click', () => {
  sidebarBtn.setAttribute('aria-expanded', sidebar.classList.toggle('active'));
});

const links = all('[data-nav-link]'), pages = all('[data-page]');
function showPage(name) {
  if (!pages.some((p) => p.dataset.page === name)) name = 'about';
  pages.forEach((p) => p.classList.toggle('active', p.dataset.page === name));
  links.forEach((l) => {
    const on = l.dataset.navLink === name;
    l.classList.toggle('active', on);
    on ? l.setAttribute('aria-current', 'page') : l.removeAttribute('aria-current');
  });
  window.scrollTo(0, 0);
}
links.forEach((l) => l.addEventListener('click', () => { location.hash = l.dataset.navLink; }));
window.addEventListener('hashchange', () => showPage(location.hash.slice(1)));
showPage(location.hash.slice(1));

const select = one('[data-select]'), selectValue = one('[data-select-value]');
function filter(name) {
  all('[data-category]').forEach((p) => p.classList.toggle('active', name === 'All' || p.dataset.category === name));
  all('[data-filter]').forEach((b) => b.classList.toggle('active', b.dataset.filter === name));
  selectValue.textContent = name === 'All' ? 'All projects' : name;
  select.classList.remove('active');
  select.setAttribute('aria-expanded', 'false');
}
select.addEventListener('click', () => select.setAttribute('aria-expanded', select.classList.toggle('active')));
all('[data-filter]').forEach((b) => b.addEventListener('click', () => filter(b.dataset.filter)));
