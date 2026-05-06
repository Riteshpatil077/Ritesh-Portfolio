/* app.js — Part 1: Config, Loader, Cursor, Navbar, Hero */
'use strict';

let CONFIG = window.CONFIG = {};

async function loadConfig() {
  const res = await fetch('config/portfolio.config.json');
  const data = await res.json();
  Object.assign(CONFIG, data);
  window.CONFIG = CONFIG;
}

/* ---- LOADER ---- */
function initLoader() {
  window.addEventListener('load', () => {
    setTimeout(() => {
      document.getElementById('loader').classList.add('hidden');
      document.body.style.overflow = '';
    }, 1800);
  });
  document.body.style.overflow = 'hidden';
}

/* ---- CURSOR ---- */
function initCursor() {
  const cursor = document.getElementById('cursor');
  const follower = document.getElementById('cursor-follower');
  if (!cursor || window.matchMedia('(hover:none)').matches) return;

  let fx = 0, fy = 0, cx = 0, cy = 0;
  document.addEventListener('mousemove', e => { cx = e.clientX; cy = e.clientY; });

  function moveCursor() {
    cursor.style.left = cx + 'px';
    cursor.style.top = cy + 'px';
    fx += (cx - fx) * 0.12;
    fy += (cy - fy) * 0.12;
    follower.style.left = fx + 'px';
    follower.style.top = fy + 'px';
    requestAnimationFrame(moveCursor);
  }
  moveCursor();

  document.querySelectorAll('a,button,.skill-card,.project-card,.blog-card,.service-card').forEach(el => {
    el.addEventListener('mouseenter', () => { cursor.classList.add('hover'); follower.classList.add('hover'); });
    el.addEventListener('mouseleave', () => { cursor.classList.remove('hover'); follower.classList.remove('hover'); });
  });
}

/* ---- SCROLL PROGRESS ---- */
function initScrollProgress() {
  const bar = document.getElementById('scroll-progress');
  window.addEventListener('scroll', () => {
    const pct = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
    bar.style.width = pct + '%';
  }, { passive: true });
}

/* ---- BACK TO TOP ---- */
function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 500);
  }, { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ---- NAVBAR ---- */
function initNavbar() {
  const nav = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const links = document.getElementById('nav-links');

  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 50);
    updateActiveNav();
    document.getElementById('back-to-top').classList.toggle('visible', window.scrollY > 500);
  }, { passive: true });

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    links.classList.toggle('open');
  });

  links.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      hamburger.classList.remove('open');
      links.classList.remove('open');
    });
  });
}

function updateActiveNav() {
  const sections = ['about','skills','projects','experience','testimonials','blog','contact'];
  const offset = 100;
  let current = '';
  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el && window.scrollY >= el.offsetTop - offset) current = id;
  });
  document.querySelectorAll('.nav-link').forEach(l => {
    l.classList.toggle('active', l.dataset.section === current);
  });
}

/* ---- THEME ---- */
function initTheme() {
  const btn = document.getElementById('theme-toggle');
  const icon = document.getElementById('theme-icon');
  const saved = localStorage.getItem('portfolio-theme') || 'dark';
  setTheme(saved);
  btn.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    setTheme(current === 'dark' ? 'light' : 'dark');
  });
  function setTheme(t) {
    document.documentElement.setAttribute('data-theme', t);
    localStorage.setItem('portfolio-theme', t);
    icon.className = t === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
  }
}

/* ---- GREETING ---- */
function setGreeting() {
  const h = new Date().getHours();
  const g = h < 12 ? '☀️ Good Morning' : h < 17 ? '🌤️ Good Afternoon' : '🌙 Good Evening';
  const el = document.getElementById('hero-greeting');
  if (el) el.textContent = g;
}

/* ---- TYPED EFFECT ---- */
function initTyped(titles) {
  const el = document.getElementById('typed-text');
  if (!el || !titles.length) return;
  let ti = 0, ci = 0, deleting = false;

  function type() {
    const word = titles[ti];
    el.textContent = deleting ? word.substring(0, ci--) : word.substring(0, ci++);
    let delay = deleting ? 60 : 110;
    if (!deleting && ci > word.length) { delay = 1800; deleting = true; }
    else if (deleting && ci < 0) { deleting = false; ci = 0; ti = (ti + 1) % titles.length; delay = 400; }
    setTimeout(type, delay);
  }
  type();
}

/* ---- HERO SOCIALS ---- */
function renderHeroSocials(social) {
  const map = {
    github: 'fab fa-github', linkedin: 'fab fa-linkedin', twitter: 'fab fa-twitter',
    instagram: 'fab fa-instagram', youtube: 'fab fa-youtube', medium: 'fab fa-medium'
  };
  const container = document.getElementById('hero-socials');
  if (!container) return;
  Object.entries(social).forEach(([k, v]) => {
    if (!v) return;
    const a = document.createElement('a');
    a.href = v; a.target = '_blank'; a.rel = 'noopener';
    a.className = 'social-icon-link'; a.setAttribute('aria-label', k);
    a.innerHTML = `<i class="${map[k] || 'fas fa-link'}"></i>`;
    container.appendChild(a);
  });
}

/* ---- HERO INIT ---- */
function initHero() {
  const p = CONFIG.personal;
  document.title = CONFIG.seo.title;
  document.querySelector('meta[name="description"]').content = CONFIG.seo.description;

  const nameEl = document.getElementById('hero-name');
  if (nameEl) nameEl.textContent = p.name;

  const tagEl = document.getElementById('hero-tagline');
  if (tagEl) tagEl.textContent = p.tagline;

  const resumeEl = document.getElementById('download-resume');
  if (resumeEl) resumeEl.href = p.resume;

  const aboutResume = document.getElementById('about-download-cv');
  if (aboutResume) aboutResume.href = p.resume;

  setGreeting();
  initTyped(p.titles);
  renderHeroSocials(p.social);
}

/* ---- ABOUT ---- */
function initAbout() {
  const p = CONFIG.personal;
  const bioEl = document.getElementById('about-bio');
  if (bioEl) bioEl.innerHTML = p.bio.map(b => `<p>${b}</p>`).join('');

  const quoteEl = document.getElementById('about-quote');
  if (quoteEl) quoteEl.textContent = p.motto;

  // Stats with counter animation
  document.querySelectorAll('.stat-item').forEach((el, i) => {
    const targets = [p.stats.experience, p.stats.projects, p.stats.clients, p.stats.awards];
    el.querySelector('.counter').dataset.target = targets[i];
  });

  // Career timeline from experience data
  const tlEl = document.getElementById('career-timeline');
  if (tlEl && CONFIG.experience) {
    CONFIG.experience.forEach((exp, i) => {
      const item = document.createElement('div');
      item.className = 'timeline-item';
      item.setAttribute('data-aos', i % 2 === 0 ? 'fade-right' : 'fade-left');
      item.innerHTML = i % 2 === 0
        ? `<div class="timeline-content"><div class="timeline-year">${exp.duration}</div><div class="timeline-role">${exp.position}</div><div class="timeline-company">${exp.company}</div></div><div class="timeline-dot"></div><div class="timeline-empty"></div>`
        : `<div class="timeline-empty"></div><div class="timeline-dot"></div><div class="timeline-content"><div class="timeline-year">${exp.duration}</div><div class="timeline-role">${exp.position}</div><div class="timeline-company">${exp.company}</div></div>`;
      tlEl.appendChild(item);
    });
  }
}

/* ---- COUNTER ANIMATION ---- */
function animateCounters() {
  document.querySelectorAll('.counter').forEach(el => {
    const target = parseInt(el.dataset.target || el.closest('[data-target]')?.dataset.target || 0);
    let current = 0;
    const step = target / 60;
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = Math.floor(current);
      if (current >= target) clearInterval(timer);
    }, 25);
  });
}

/* ---- INTERSECTION OBSERVER ---- */
function initIntersectionObserver() {
  const counterSection = document.querySelector('.about-stats');
  let countersAnimated = false;
  if (counterSection) {
    new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !countersAnimated) {
        countersAnimated = true;
        animateCounters();
      }
    }, { threshold: 0.3 }).observe(counterSection);
  }

  // Skill bar animation
  new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('.skill-fill').forEach(fill => {
          fill.style.width = fill.dataset.width;
        });
      }
    });
  }, { threshold: 0.1 }).observe(document.getElementById('skills') || document.body);
}

// Bootstrap everything
document.addEventListener('DOMContentLoaded', async () => {
  initLoader();
  await loadConfig();
  initTheme();
  initNavbar();
  initScrollProgress();
  initBackToTop();
  initHero();
  initAbout();
  initIntersectionObserver();
  // rest of init called from app2.js
  if (typeof initSkills === 'function') initSkills();
  if (typeof initProjects === 'function') initProjects();
  if (typeof initExperience === 'function') initExperience();
  if (typeof initTestimonials === 'function') initTestimonials();
  if (typeof initBlog === 'function') initBlog();
  if (typeof initServices === 'function') initServices();
  if (typeof initAchievements === 'function') initAchievements();
  if (typeof initContact === 'function') initContact();
  if (typeof initFooter === 'function') initFooter();
  if (typeof initModal === 'function') initModal();
  if (typeof initSmoothScroll === 'function') initSmoothScroll();
  if (typeof initEasterEgg === 'function') initEasterEgg();
  if (typeof fixHeroPhoto === 'function') fixHeroPhoto();
  setTimeout(() => initCursor(), 200);
  AOS.init({ duration: 700, once: true, offset: 80 });
});
