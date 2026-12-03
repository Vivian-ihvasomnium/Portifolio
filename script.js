document.documentElement.classList.add('js');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* 1. Efeito de digitação no hero */
const typed = document.getElementById('typed');
const words = ['administradora', 'desenvolvedora front-end'];
let w = 0, c = words[0].length, deleting = true;
function type() {
  const word = words[w];
  typed.textContent = word.slice(0, c);
  let delay = deleting ? 45 : 90;
  if (!deleting && c === word.length) { deleting = true; delay = 2200; }
  else if (deleting && c === 0) { deleting = false; w = (w + 1) % words.length; delay = 350; }
  else { c += deleting ? -1 : 1; }
  setTimeout(type, delay);
}
if (!reduceMotion) setTimeout(type, 2200);

/* 2. Animação de entrada ao rolar a página */
const reveals = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
  }, { threshold: 0.15 });
  reveals.forEach(el => io.observe(el));
} else {
  reveals.forEach(el => el.classList.add('visible'));
}

/* 3. Cabeçalho com fundo ao rolar */
const header = document.getElementById('header');
const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 40);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* 4. Link ativo do menu conforme a seção visível */
const links = document.querySelectorAll('.menu a');
const sections = [...links].map(a => document.querySelector(a.getAttribute('href')));
const spy = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id));
    }
  });
}, { rootMargin: '-45% 0px -50% 0px' });
sections.forEach(s => s && spy.observe(s));

/* 5. Menu mobile */
const burger = document.getElementById('burger');
const menu = document.getElementById('menu');
burger.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  burger.setAttribute('aria-expanded', open);
  burger.firstElementChild.className = open ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
});
links.forEach(l => l.addEventListener('click', () => {
  menu.classList.remove('open');
  burger.setAttribute('aria-expanded', 'false');
  burger.firstElementChild.className = 'fa-solid fa-bars';
}));

/* 6. Hexágonos seguem o mouse levemente (parallax) */
if (!reduceMotion && window.matchMedia('(hover: hover)').matches) {
  const hexes = document.querySelectorAll('[data-parallax]');
  window.addEventListener('mousemove', (e) => {
    const x = (e.clientX / innerWidth - 0.5), y = (e.clientY / innerHeight - 0.5);
    hexes.forEach(h => {
      const s = parseFloat(h.dataset.parallax);
      h.style.translate = `${x * s}px ${y * s}px`;
    });
  });
}

/* 7. Inclinação 3D nos cards de projeto */
if (!reduceMotion && window.matchMedia('(hover: hover)').matches) {
  document.querySelectorAll('a.project').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(700px) rotateX(${-y * 10}deg) rotateY(${x * 10}deg) scale(1.03)`;
    });
    card.addEventListener('mouseleave', () => { card.style.transform = ''; });
  });
}

document.getElementById('year').textContent = new Date().getFullYear();
