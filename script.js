// ── NAV SCROLL EFFECT ────────────────────────────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
});

// ── MOBILE HAMBURGER ─────────────────────────────────────────
const hamburger = document.getElementById('hamburger');
const navLinks  = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Close nav when a link is clicked
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// ── SMOOTH ACTIVE NAV HIGHLIGHT ─────────────────────────────
const sections = document.querySelectorAll('section[id]');
const links    = document.querySelectorAll('.nav-links a[href^="#"]');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      links.forEach(l => l.classList.remove('active'));
      const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
      if (active) active.classList.add('active');
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });

sections.forEach(s => observer.observe(s));

// ── SCROLL REVEAL ────────────────────────────────────────────
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

// Add reveal class to elements
const revealTargets = [
  '.skill-card',
  '.project-card',
  '.cert-card',
  '.education-block',
  '.contact-card',
  '.about-grid',
  '.timeline-item',
  '.section-header',
];

revealTargets.forEach(selector => {
  document.querySelectorAll(selector).forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = `${i * 80}ms`;
    revealObserver.observe(el);
  });
});

// ── TYPED HERO TITLE ─────────────────────────────────────────
const titles = [
  'Senior AI & Enterprise Architect',
  'GenAI Solutions Designer',
  'AI Consultant & Strategist',
  'Product & Platform Leader',
];

const titleEl = document.querySelector('.hero-title');
let titleIdx = 0, charIdx = 0, deleting = false;

function typeEffect() {
  const current = titles[titleIdx];
  if (!deleting) {
    titleEl.textContent = current.slice(0, ++charIdx);
    if (charIdx === current.length) {
      deleting = true;
      setTimeout(typeEffect, 2200);
      return;
    }
  } else {
    titleEl.textContent = current.slice(0, --charIdx);
    if (charIdx === 0) {
      deleting = false;
      titleIdx = (titleIdx + 1) % titles.length;
    }
  }
  setTimeout(typeEffect, deleting ? 40 : 65);
}

// Start typing after a short delay
setTimeout(typeEffect, 800);

// ── ACTIVE NAV STYLE ─────────────────────────────────────────
const style = document.createElement('style');
style.textContent = `.nav-links a.active { color: var(--accent); }`;
document.head.appendChild(style);
