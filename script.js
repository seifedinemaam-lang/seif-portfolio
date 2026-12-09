'use strict';
document.body.classList.remove('no-js');
const $ = (s, r = document) => r.querySelector(s);
const nav = $('#nav'), menu = $('#menu'), burger = $('#burger');

function setMenu(open) {
  menu.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', String(open));
  burger.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
}
burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

/* header shadow + active link (throttled with rAF) */
const links = [...menu.querySelectorAll('a')];
const sections = links.map(a => $(a.getAttribute('href'))).filter(Boolean);
let ticking = false;
function onScroll() {
  nav.classList.toggle('scrolled', window.scrollY > 10);
  let current = sections[0].id;
  sections.forEach(s => { if (window.scrollY >= s.offsetTop - 140) current = s.id; });
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = sections[sections.length - 1].id;
  links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + current));
}
window.addEventListener('scroll', () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => { onScroll(); ticking = false; });
}, { passive: true });
onScroll();

/* reveal on scroll */
const items = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
  items.forEach(i => io.observe(i));
} else items.forEach(i => i.classList.add('in'));

/* photo fallback: show initials if photo.jpg is missing */
const photo = $('#photo'), img = $('img', photo);
const noImg = () => photo.classList.add('noimg');
img.addEventListener('error', noImg);
if (img.complete && img.naturalWidth === 0) noImg();

$('#year').textContent = new Date().getFullYear();
