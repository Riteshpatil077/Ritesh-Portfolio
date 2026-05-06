/* app3.js — Services, Achievements, Contact, Footer, Utils */
/* NOTE: Loaded after app.js, app2.js in HTML */

/* ---- SERVICES ---- */
function initServices() {
  const grid = document.getElementById('services-grid');
  if (!grid) return;
  CONFIG.services.forEach((svc, i) => {
    const card = document.createElement('div');
    card.className = 'service-card';
    card.setAttribute('data-aos', 'fade-up');
    card.setAttribute('data-aos-delay', (i * 80).toString());
    card.innerHTML = `
      <span class="service-icon">${svc.icon}</span>
      <div class="service-name">${svc.name}</div>
      <p class="service-desc">${svc.description}</p>`;
    grid.appendChild(card);
  });
}

/* ---- ACHIEVEMENTS ---- */
function initAchievements() {
  const grid = document.getElementById('achievements-grid');
  if (!grid) return;
  CONFIG.achievements.forEach((ach, i) => {
    const card = document.createElement('div');
    card.className = 'achievement-card';
    card.setAttribute('data-aos', 'fade-up');
    card.setAttribute('data-aos-delay', (i * 80).toString());
    card.innerHTML = `
      <div class="achievement-icon">${ach.icon}</div>
      <div>
        <div class="achievement-title">${ach.title}</div>
        <p class="achievement-desc">${ach.description}</p>
        <div class="achievement-year">${ach.year}</div>
      </div>`;
    grid.appendChild(card);
  });
}

/* ---- CONTACT ---- */
function initContact() {
  const p = CONFIG.personal;
  const socialMap = {
    github: 'fab fa-github', linkedin: 'fab fa-linkedin', twitter: 'fab fa-twitter',
    instagram: 'fab fa-instagram', youtube: 'fab fa-youtube', medium: 'fab fa-medium'
  };

  // Contact details
  const detailsEl = document.getElementById('contact-details');
  if (detailsEl) {
    [
      { icon: 'fas fa-envelope', text: p.email, href: `mailto:${p.email}` },
      { icon: 'fas fa-phone', text: p.phone, href: `tel:${p.phone}` },
      { icon: 'fas fa-map-marker-alt', text: p.location, href: null }
    ].forEach(item => {
      const el = document.createElement(item.href ? 'a' : 'div');
      if (item.href) el.href = item.href;
      el.className = 'contact-detail-item';
      el.innerHTML = `<i class="${item.icon}"></i><span>${item.text}</span>`;
      detailsEl.appendChild(el);
    });
  }

  // Availability
  const availEl = document.getElementById('avail-text');
  if (availEl) availEl.textContent = p.availability;

  // Contact socials
  const contactSocials = document.getElementById('contact-socials');
  if (contactSocials) {
    Object.entries(p.social).forEach(([k, v]) => {
      if (!v) return;
      const a = document.createElement('a');
      a.href = v; a.target = '_blank'; a.rel = 'noopener';
      a.className = 'contact-social-link'; a.setAttribute('aria-label', k);
      a.innerHTML = `<i class="${socialMap[k] || 'fas fa-link'}"></i>`;
      contactSocials.appendChild(a);
    });
  }

  // Form
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (!validateContactForm()) return;
    const btn = document.getElementById('submit-btn');
    const btnText = btn.querySelector('.btn-text');
    const btnLoading = btn.querySelector('.btn-loading');
    btnText.classList.add('hidden');
    btnLoading.classList.remove('hidden');
    btn.disabled = true;
    await new Promise(r => setTimeout(r, 1800));
    btnText.classList.remove('hidden');
    btnLoading.classList.add('hidden');
    btn.disabled = false;
    form.reset();
    const success = document.getElementById('form-success');
    success.classList.remove('hidden');
    setTimeout(() => success.classList.add('hidden'), 5000);
  });

  ['contact-name','contact-email','contact-subject','contact-message'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('input', () => el.classList.remove('error'));
  });
}

function validateContactForm() {
  let valid = true;
  const fields = [
    { id: 'contact-name', errId: 'name-error', rule: v => v.length >= 2, msg: 'Name must be at least 2 characters.' },
    { id: 'contact-email', errId: 'email-error', rule: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), msg: 'Please enter a valid email.' },
    { id: 'contact-subject', errId: 'subject-error', rule: v => v.length >= 3, msg: 'Subject is required.' },
    { id: 'contact-message', errId: 'message-error', rule: v => v.length >= 10, msg: 'Message must be at least 10 characters.' }
  ];
  fields.forEach(f => {
    const el = document.getElementById(f.id);
    const err = document.getElementById(f.errId);
    const val = el.value.trim();
    if (!f.rule(val)) {
      el.classList.add('error');
      if (err) err.textContent = f.msg;
      valid = false;
    } else {
      el.classList.remove('error');
      if (err) err.textContent = '';
    }
  });
  return valid;
}

/* ---- FOOTER ---- */
function initFooter() {
  const p = CONFIG.personal;
  const socialMap = {
    github: 'fab fa-github', linkedin: 'fab fa-linkedin', twitter: 'fab fa-twitter',
    instagram: 'fab fa-instagram', youtube: 'fab fa-youtube', medium: 'fab fa-medium'
  };

  const footerSocials = document.getElementById('footer-socials');
  if (footerSocials) {
    Object.entries(p.social).forEach(([k, v]) => {
      if (!v) return;
      const a = document.createElement('a');
      a.href = v; a.target = '_blank'; a.rel = 'noopener';
      a.className = 'footer-social-link'; a.setAttribute('aria-label', k);
      a.innerHTML = `<i class="${socialMap[k] || 'fas fa-link'}"></i>`;
      footerSocials.appendChild(a);
    });
  }

  const newsletterForm = document.getElementById('newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', e => {
      e.preventDefault();
      const input = newsletterForm.querySelector('input');
      if (input.value && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value)) {
        input.value = '';
        input.placeholder = '✅ Subscribed! Thank you.';
        setTimeout(() => { input.placeholder = 'your@email.com'; }, 3000);
      }
    });
  }
}

/* ---- MODAL ---- */
function initModal() {
  const modal = document.getElementById('project-modal');
  const closeBtn = document.getElementById('modal-close');
  if (!modal) return;
  function closeModal() {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }
  closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
}

/* ---- SMOOTH SCROLL ---- */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const href = a.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

/* ---- EASTER EGG ---- */
function initEasterEgg() {
  const code = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
  let pos = 0;
  document.addEventListener('keydown', e => {
    pos = e.key === code[pos] ? pos + 1 : 0;
    if (pos === code.length) {
      pos = 0;
      const div = document.createElement('div');
      div.style.cssText = 'position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);z-index:99999;background:var(--bg-card);border:2px solid var(--primary);border-radius:20px;padding:2rem 3rem;text-align:center;font-family:var(--font-heading);box-shadow:0 20px 60px rgba(108,99,255,0.5);animation:fadeIn 0.3s ease';
      div.innerHTML = `<div style="font-size:3rem;margin-bottom:1rem">🎮</div>
        <div style="font-size:1.5rem;font-weight:700;margin-bottom:0.5rem">Konami Code Unlocked!</div>
        <div style="color:var(--text-muted);font-size:0.9rem">You found the Easter egg! You're awesome 🚀</div>
        <button onclick="this.parentElement.remove()" style="margin-top:1.5rem;padding:0.5rem 1.5rem;border-radius:8px;background:var(--primary);color:#fff;border:none;font-weight:600;cursor:pointer">✨ Awesome!</button>`;
      document.body.appendChild(div);
      setTimeout(() => div.remove(), 6000);
    }
  });
}

/* ---- HERO PHOTO FALLBACK ---- */
function fixHeroPhoto() {
  const img = document.getElementById('hero-photo');
  if (!img) return;
  const name = CONFIG.personal.name;
  img.onerror = () => {
    img.src = `https://api.dicebear.com/8.x/personas/svg?seed=${encodeURIComponent(name)}&backgroundColor=6C63FF&scale=90`;
    img.onerror = null;
  };
  if (CONFIG.personal.photo && !CONFIG.personal.photo.startsWith('assets')) {
    img.src = CONFIG.personal.photo;
  }
}

/* ---- EXPOSE GLOBALS ---- */
/* All functions are declared at global scope so app.js DOMContentLoaded can call them */
