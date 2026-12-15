'use strict';
const menu = document.querySelector('.hamburger');
const header = document.querySelector('.mast');
const nav = document.querySelector('#primary');
function openMenu(open) {
  header.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
}
menu.hidden = false;
header.classList.add('ready');
menu.addEventListener('click', () => openMenu(!header.classList.contains('open')));
nav.addEventListener('click', () => openMenu(false));
document.addEventListener('click', event => {if (!header.contains(event.target)) openMenu(false)});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && header.classList.contains('open')) {
    openMenu(false);
    menu.focus();
  }
});
document.querySelector('[data-year]').textContent = new Date().getFullYear();
document.querySelectorAll('.viewer').forEach(viewer => {
  const control = viewer.querySelector('.explode');
  control.hidden = false;
  control.addEventListener('click', () => {
    const open = viewer.classList.toggle('opened');
    control.querySelector('span').textContent = open ? 'Show build' : 'Exploded CAD';
    control.setAttribute('aria-pressed', String(open));
    viewer.querySelector('.build-photo').setAttribute('aria-hidden', String(open));
    viewer.querySelector('.assembly').setAttribute('aria-hidden', String(!open));
  });
});

document.querySelectorAll('.readback').forEach(demo => {
  const modes = demo.querySelectorAll('[data-mode]');
  modes.forEach(button => button.addEventListener('click', () => {
    const prior = button.dataset.mode === 'prior';
    modes.forEach(option => option.setAttribute('aria-pressed', String(option === button)));
    demo.classList.toggle('prior', prior);
    demo.querySelector('.read-result').textContent = prior ? '147' : '247';
    demo.querySelector('.read-explain').textContent = prior
      ? 'The transcript repeats Houston’s code. The crew still said 247, but the mismatch has disappeared.'
      : 'The transcript matches what the crew said. The mismatch with Houston is visible.';
  }));
});
const filters = document.querySelectorAll('[data-filter]');
filters.forEach(button => button.addEventListener('click', () => {
  const type = button.dataset.filter;
  filters.forEach(tab => tab.setAttribute('aria-pressed', String(tab === button)));
  const projects = document.querySelectorAll('[data-type]');
  projects.forEach(project => {project.hidden = type !== 'all' && project.dataset.type !== type});
  const count = Array.from(projects).filter(project => !project.hidden).length;
  document.getElementById('count').textContent = count + (count === 1 ? ' project' : ' projects');
}));
const fuels = Array.from(document.querySelectorAll('[data-series]'));
fuels.forEach(button => button.addEventListener('click', () => {
  const visible = buttons => buttons.filter(b => b.getAttribute('aria-pressed') === 'true');
  const show = visible(fuels).length === 1 && visible(fuels)[0] === button;
  fuels.forEach(b => {
    const wasOn = b.getAttribute('aria-pressed') === 'true';
    const on = show || (b === button ? !wasOn : wasOn);
    b.setAttribute('aria-pressed', String(on));
    document.querySelector('.scatter .' + b.dataset.series).style.display = on ? '' : 'none';
  });
  const active = visible(fuels);
  document.querySelector('.chart figcaption').textContent = active.length === 2
    ? 'Both fuels · 258 observations' : active[0].dataset.series === 'Methanol'
    ? 'Methanol · 151 observations' : 'Heptane · 107 observations';
}));
