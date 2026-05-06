/* app2.js — Skills, Projects, Experience, Testimonials, Blog */
'use strict';

/* ---- SKILLS ---- */
function initSkills() {
  const data = CONFIG.skills;
  const tabsEl = document.getElementById('skills-tabs');
  const contentEl = document.getElementById('skills-content');
  if (!tabsEl || !contentEl) return;

  let activeCategory = data.categories[0].id;

  function renderTabs() {
    tabsEl.innerHTML = '';
    data.categories.forEach(cat => {
      const btn = document.createElement('button');
      btn.className = 'skill-tab' + (cat.id === activeCategory ? ' active' : '');
      btn.textContent = cat.icon + ' ' + cat.name;
      btn.addEventListener('click', () => {
        activeCategory = cat.id;
        renderTabs();
        renderSkills();
      });
      tabsEl.appendChild(btn);
    });
  }

  function renderSkills() {
    const cat = data.categories.find(c => c.id === activeCategory);
    if (!cat) return;
    contentEl.innerHTML = `<div class="skills-grid" id="skills-grid-inner"></div>`;
    const grid = contentEl.querySelector('#skills-grid-inner');
    cat.skills.forEach((skill, i) => {
      const card = document.createElement('div');
      card.className = 'skill-card';
      card.setAttribute('data-aos', 'fade-up');
      card.setAttribute('data-aos-delay', (i * 60).toString());
      card.innerHTML = `
        <div class="skill-card-header">
          <span class="skill-name">${skill.name}</span>
          <span class="skill-percent">${skill.level}%</span>
        </div>
        <div class="skill-bar">
          <div class="skill-fill" data-width="${skill.level}%" style="width:0%"></div>
        </div>
        <div class="skill-meta">
          <i class="fas fa-thumbs-up"></i>${skill.endorsements} endorsements
        </div>`;
      grid.appendChild(card);
    });

    // Trigger bar animation after paint
    requestAnimationFrame(() => {
      setTimeout(() => {
        contentEl.querySelectorAll('.skill-fill').forEach(fill => {
          fill.style.width = fill.dataset.width;
        });
      }, 200);
    });

    AOS.refresh();
  }

  renderTabs();
  renderSkills();

  // Certifications
  const certsEl = document.getElementById('certs-grid');
  if (certsEl && data.certifications) {
    const iconMap = { 'AWS': '☁️', 'Google': '🔵', 'Meta': '🟦', 'Microsoft': '🪟', 'Oracle': '🔴' };
    data.certifications.forEach(cert => {
      const icon = Object.keys(iconMap).find(k => cert.issuer.includes(k));
      const card = document.createElement('div');
      card.className = 'cert-card';
      card.setAttribute('data-aos', 'fade-up');
      card.innerHTML = `
        <div class="cert-icon">${iconMap[icon] || '🏅'}</div>
        <div class="cert-name">${cert.name}</div>
        <div class="cert-issuer">${cert.issuer}</div>
        <div class="cert-date">${cert.date}</div>`;
      certsEl.appendChild(card);
    });
  }
}

/* ---- PROJECTS ---- */
function initProjects() {
  const projects = CONFIG.projects;
  const grid = document.getElementById('projects-grid');
  if (!grid) return;

  function renderProjects(list) {
    grid.innerHTML = '';
    if (!list.length) {
      grid.innerHTML = '<p style="text-align:center;color:var(--text-muted);grid-column:1/-1;padding:3rem">No projects found.</p>';
      return;
    }
    list.forEach((proj, i) => {
      const card = document.createElement('div');
      card.className = 'project-card';
      card.dataset.category = proj.category;
      card.setAttribute('data-aos', 'fade-up');
      card.setAttribute('data-aos-delay', ((i % 3) * 100).toString());

      const techTags = proj.technologies.slice(0, 4).map(t => `<span class="project-tag">${t}</span>`).join('');
      const featured = proj.featured ? '<div class="featured-ribbon">⭐ Featured</div>' : '';

      card.innerHTML = `
        <div class="project-thumb">
          ${featured}
          <img src="${proj.thumbnail}" alt="${proj.title}" class="project-thumb-img"
               onerror="this.src='https://picsum.photos/seed/${proj.id}/600/300'">
          <div class="project-thumb-overlay">
            <button class="thumb-action-btn project-detail-btn" data-id="${proj.id}" title="View Details">
              <i class="fas fa-expand"></i>
            </button>
            ${proj.liveUrl ? `<a href="${proj.liveUrl}" target="_blank" rel="noopener" class="thumb-action-btn" title="Live Demo"><i class="fas fa-external-link-alt"></i></a>` : ''}
            ${proj.githubUrl ? `<a href="${proj.githubUrl}" target="_blank" rel="noopener" class="thumb-action-btn" title="GitHub"><i class="fab fa-github"></i></a>` : ''}
          </div>
        </div>
        <div class="project-body">
          <div class="project-title">${proj.title}</div>
          <div class="project-desc">${proj.shortDesc}</div>
          <div class="project-tags">${techTags}</div>
          <div class="project-footer">
            <div class="project-links">
              ${proj.liveUrl ? `<a href="${proj.liveUrl}" target="_blank" rel="noopener" class="project-link"><i class="fas fa-external-link-alt"></i> Live</a>` : ''}
              ${proj.githubUrl ? `<a href="${proj.githubUrl}" target="_blank" rel="noopener" class="project-link"><i class="fab fa-github"></i> Code</a>` : ''}
            </div>
            <div class="project-stats">
              <span class="project-stat"><i class="fas fa-eye"></i>${proj.views}</span>
              <span class="project-stat"><i class="fas fa-heart"></i>${proj.likes}</span>
            </div>
          </div>
        </div>`;
      grid.appendChild(card);
    });

    grid.querySelectorAll('.project-detail-btn').forEach(btn => {
      btn.addEventListener('click', () => openProjectModal(btn.dataset.id));
    });
    AOS.refresh();
  }

  renderProjects(projects);

  // Filters
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      const filtered = filter === 'all' ? projects : projects.filter(p => p.category === filter);
      renderProjects(filtered);
    });
  });

  // Search
  const searchInput = document.getElementById('project-search');
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      const q = searchInput.value.toLowerCase();
      const filtered = projects.filter(p =>
        p.title.toLowerCase().includes(q) ||
        p.shortDesc.toLowerCase().includes(q) ||
        p.technologies.some(t => t.toLowerCase().includes(q))
      );
      renderProjects(filtered);
    });
  }
}

/* ---- PROJECT MODAL ---- */
function openProjectModal(id) {
  const proj = CONFIG.projects.find(p => p.id === id);
  if (!proj) return;
  const modal = document.getElementById('project-modal');
  const content = document.getElementById('modal-content');

  const techTags = proj.technologies.map(t => `<span class="project-tag">${t}</span>`).join('');
  content.innerHTML = `
    <img src="${proj.thumbnail}" alt="${proj.title}" class="modal-thumb"
         onerror="this.src='https://picsum.photos/seed/${proj.id}modal/760/300'">
    <h2 class="modal-title">${proj.title}</h2>
    <div class="modal-tags">${techTags}</div>
    <div class="modal-section">
      <div class="modal-section-title">Overview</div>
      <p class="modal-text">${proj.description}</p>
    </div>
    <div class="modal-csr">
      <div class="modal-csr-card"><div class="modal-csr-label">Challenge</div><div class="modal-csr-text">${proj.challenge}</div></div>
      <div class="modal-csr-card"><div class="modal-csr-label">Solution</div><div class="modal-csr-text">${proj.solution}</div></div>
      <div class="modal-csr-card"><div class="modal-csr-label">Result</div><div class="modal-csr-text">${proj.result}</div></div>
    </div>
    <div class="modal-links">
      ${proj.liveUrl ? `<a href="${proj.liveUrl}" target="_blank" rel="noopener" class="btn btn-primary"><i class="fas fa-external-link-alt"></i> Live Demo</a>` : ''}
      ${proj.githubUrl ? `<a href="${proj.githubUrl}" target="_blank" rel="noopener" class="btn btn-outline"><i class="fab fa-github"></i> View Code</a>` : ''}
    </div>`;

  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function initModal() {
  const modal = document.getElementById('project-modal');
  const closeBtn = document.getElementById('modal-close');
  if (!modal) return;
  closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
  function closeModal() {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }
}

/* ---- EXPERIENCE ---- */
function initExperience() {
  const el = document.getElementById('experience-timeline');
  if (!el) return;
  CONFIG.experience.forEach((exp, i) => {
    const item = document.createElement('div');
    item.className = 'exp-item';
    item.setAttribute('data-aos', 'fade-up');
    item.setAttribute('data-aos-delay', (i * 100).toString());

    const badge = exp.current ? '<span class="current-badge">Currently Here</span>' : '';
    const responsibilities = exp.responsibilities.map(r => `<li>${r}</li>`).join('');
    const techTags = exp.technologies.map(t => `<span class="exp-tech-tag">${t}</span>`).join('');
    const achievements = exp.achievements.map(a => `<div class="exp-achievement">${a}</div>`).join('');

    item.innerHTML = `
      <div class="exp-marker">
        <div class="exp-dot${exp.current ? ' current' : ''}"></div>
      </div>
      <div class="exp-content">
        <div class="exp-header">
          <div class="exp-title">${exp.position}${badge}</div>
          <div class="exp-duration">${exp.duration}</div>
        </div>
        <div class="exp-company">
          <strong>${exp.company}</strong> · ${exp.location} · ${exp.type}
        </div>
        <ul class="exp-responsibilities">${responsibilities}</ul>
        <div class="exp-tech">${techTags}</div>
        <div class="exp-achievements">
          <div class="exp-achievements-title">Key Achievements</div>
          ${achievements}
        </div>
      </div>`;
    el.appendChild(item);
  });
}

/* ---- TESTIMONIALS ---- */
function initTestimonials() {
  const track = document.getElementById('testimonials-track');
  const dotsEl = document.getElementById('testimonials-dots');
  if (!track) return;

  const testimonials = CONFIG.testimonials;
  let currentIndex = 0;
  let autoTimer;

  function getVisible() {
    return window.innerWidth < 768 ? 1 : 2;
  }

  testimonials.forEach(t => {
    const stars = '★'.repeat(t.rating) + '☆'.repeat(5 - t.rating);
    const card = document.createElement('div');
    card.className = 'testimonial-card';
    card.innerHTML = `
      <div class="testi-stars">${stars}</div>
      <p class="testi-text">${t.text}</p>
      <div class="testi-author">
        <img src="${t.photo}" alt="${t.name}" class="testi-photo"
             onerror="this.src='https://api.dicebear.com/8.x/personas/svg?seed=${t.name}&backgroundColor=6C63FF'">
        <div>
          <div class="testi-name">${t.name}</div>
          <div class="testi-role">${t.position} @ ${t.company}</div>
          <a href="${t.linkedin}" target="_blank" class="testi-linkedin"><i class="fab fa-linkedin"></i> LinkedIn</a>
          <div class="testi-date">${t.date}</div>
        </div>
      </div>`;
    track.appendChild(card);
  });

  function renderDots() {
    if (!dotsEl) return;
    const vis = getVisible();
    const total = testimonials.length - vis + 1;
    dotsEl.innerHTML = '';
    for (let i = 0; i < total; i++) {
      const dot = document.createElement('button');
      dot.className = 'testi-dot' + (i === currentIndex ? ' active' : '');
      dot.addEventListener('click', () => goTo(i));
      dotsEl.appendChild(dot);
    }
  }

  function goTo(idx) {
    const vis = getVisible();
    const max = testimonials.length - vis;
    currentIndex = Math.max(0, Math.min(idx, max));
    const cardWidth = track.children[0]?.offsetWidth || 0;
    const gap = 24;
    track.style.transform = `translateX(-${currentIndex * (cardWidth + gap)}px)`;
    renderDots();
  }

  document.getElementById('testi-prev')?.addEventListener('click', () => { clearInterval(autoTimer); goTo(currentIndex - 1); startAuto(); });
  document.getElementById('testi-next')?.addEventListener('click', () => { clearInterval(autoTimer); goTo(currentIndex + 1); startAuto(); });

  function startAuto() {
    autoTimer = setInterval(() => {
      const vis = getVisible();
      const max = testimonials.length - vis;
      goTo(currentIndex >= max ? 0 : currentIndex + 1);
    }, 4000);
  }

  track.addEventListener('mouseenter', () => clearInterval(autoTimer));
  track.addEventListener('mouseleave', startAuto);
  window.addEventListener('resize', () => goTo(0));

  renderDots();
  startAuto();
}

/* ---- BLOG ---- */
function initBlog() {
  const grid = document.getElementById('blog-grid');
  const filtersEl = document.getElementById('blog-filters');
  if (!grid) return;

  const posts = CONFIG.blog;
  const categories = ['All', ...new Set(posts.map(p => p.category))];
  let activeFilter = 'All';

  categories.forEach(cat => {
    const btn = document.createElement('button');
    btn.className = 'blog-filter-btn' + (cat === activeFilter ? ' active' : '');
    btn.textContent = cat;
    btn.addEventListener('click', () => {
      activeFilter = cat;
      document.querySelectorAll('.blog-filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderBlog();
    });
    filtersEl.appendChild(btn);
  });

  function renderBlog() {
    grid.innerHTML = '';
    const filtered = activeFilter === 'All' ? posts : posts.filter(p => p.category === activeFilter);
    filtered.forEach((post, i) => {
      const tags = post.tags.map(t => `<span class="blog-tag">${t}</span>`).join('');
      const card = document.createElement('div');
      card.className = 'blog-card';
      card.setAttribute('data-aos', 'fade-up');
      card.setAttribute('data-aos-delay', ((i % 3) * 80).toString());
      card.innerHTML = `
        <div class="blog-thumb">
          <img src="${post.image}" alt="${post.title}" class="blog-thumb-img"
               onerror="this.src='https://picsum.photos/seed/${post.id}/600/300'">
          <span class="blog-category-badge">${post.category}</span>
        </div>
        <div class="blog-body">
          <div class="blog-meta">
            <span class="blog-meta-item"><i class="fas fa-calendar"></i>${post.date}</span>
            <span class="blog-meta-item"><i class="fas fa-clock"></i>${post.readTime} min read</span>
          </div>
          <div class="blog-title"><a href="${post.url}">${post.title}</a></div>
          <p class="blog-excerpt">${post.excerpt}</p>
          <div class="blog-tags">${tags}</div>
          <div class="blog-footer">
            <a href="${post.url}" class="blog-read-link">Read Article <i class="fas fa-arrow-right"></i></a>
            <div class="blog-engagements">
              <span class="blog-engagement"><i class="fas fa-eye"></i>${post.views}</span>
              <span class="blog-engagement"><i class="fas fa-comment"></i>${post.comments}</span>
            </div>
          </div>
        </div>`;
      grid.appendChild(card);
    });
    AOS.refresh();
  }

  renderBlog();
}
