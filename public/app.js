'use strict';

const navToggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.primary-nav');
const dropdown = document.querySelector('.nav-dropdown');
const dropdownButton = dropdown?.querySelector('button');

navToggle?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(open));
  document.body.style.overflow = open ? 'hidden' : '';
});

dropdownButton?.addEventListener('click', () => {
  const open = dropdown.classList.toggle('open');
  dropdownButton.setAttribute('aria-expanded', String(open));
});

nav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    navToggle?.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  });
});

const track = document.querySelector('[data-slider]');
const dots = [...document.querySelectorAll('[data-slide]')];

dots.forEach((dot) => {
  dot.addEventListener('click', () => {
    const index = Number(dot.dataset.slide);
    const card = track?.children[index];
    card?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    dots.forEach((item, itemIndex) => item.classList.toggle('active', itemIndex === index));
  });
});

track?.addEventListener('scroll', () => {
  if (window.innerWidth > 820) return;
  const index = Math.round(track.scrollLeft / track.clientWidth);
  dots.forEach((item, itemIndex) => item.classList.toggle('active', itemIndex === index));
});
