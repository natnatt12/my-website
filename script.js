/* ─── HERO ENTRANCE (staggered on load) ─── */
document.addEventListener('DOMContentLoaded', () => {
  const heroEls = document.querySelectorAll('.hero .fade-up');
  heroEls.forEach((el, i) => {
    setTimeout(() => el.classList.add('visible'), 120 + i * 130);
  });
});

/* ─── SCROLL REVEAL ─── */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

/* ─── ACTIVE NAV LINK ON SCROLL ─── */
const navLinks = document.querySelectorAll('.nav-links a');
const navSections = ['about', 'work', 'skills', 'contact']
  .map((id) => document.getElementById(id))
  .filter(Boolean);

function updateActiveNav() {
  const atBottom =
    window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;

  let active = null;

  if (atBottom) {
    active = navSections[navSections.length - 1];
  } else {
    const threshold = window.innerHeight * 0.3;
    navSections.forEach((section) => {
      if (section.getBoundingClientRect().top <= threshold) {
        active = section;
      }
    });
  }

  navLinks.forEach((link) => {
    link.classList.toggle('active', active ? link.getAttribute('href') === `#${active.id}` : false);
  });
}

let rafPending = false;
window.addEventListener('scroll', () => {
  if (!rafPending) {
    rafPending = true;
    requestAnimationFrame(() => {
      updateActiveNav();
      rafPending = false;
    });
  }
}, { passive: true });

updateActiveNav();

/* ─── MOBILE NAV TOGGLE ─── */
const toggle = document.querySelector('.nav-toggle');
const navLinksEl = document.querySelector('.nav-links');

toggle.addEventListener('click', () => {
  const isOpen = navLinksEl.classList.toggle('open');
  toggle.classList.toggle('open', isOpen);
  toggle.setAttribute('aria-expanded', isOpen);
});

navLinksEl.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinksEl.classList.remove('open');
    toggle.classList.remove('open');
    toggle.setAttribute('aria-expanded', false);
  });
});

/* ─── SMOOTH SCROLL (fallback for older browsers) ─── */
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

/* ─── STAGGER REVEAL FOR SIBLING GROUPS ─── */
const staggerGroups = [
  '.grid-images .placeholder-img',
  '.slides-row .placeholder-img',
  '.skills-grid .skill-col',
  '.contact-list .contact-item',
];

staggerGroups.forEach((selector) => {
  document.querySelectorAll(selector).forEach((el, i) => {
    el.style.transitionDelay = `${i * 60}ms`;
  });
});

/* ─── PHOTO LIGHTBOX ─── */
const lightbox = document.getElementById('photoLightbox');
const lightboxImg = document.getElementById('photoLightboxImg');
const lightboxCaption = document.getElementById('photoLightboxCaption');
const lightboxClose = document.getElementById('photoLightboxClose');

if (lightbox) {
  document.querySelectorAll('.photo-thumb').forEach((img) => {
    img.addEventListener('click', () => {
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightboxCaption.textContent = img.dataset.caption || '';
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }

  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLightbox(); });
}
