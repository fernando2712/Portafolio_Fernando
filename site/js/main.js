/**
 * VERDANT — Controlador Principal de Interfaz y Renderizado Dinámico
 */

const PORTFOLIO_DATA = window.PORTFOLIO_DATA;
const { initScrollReveal, initHeroParallax, initVerdantCanvas } = window.VERDANT_ANIMATIONS;

const THEME_STORAGE_KEY = 'verdant-theme';

const ICONS = {
  code: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
  globe: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
  database: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>',
  network: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="2" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="16" y="16" width="6" height="6" rx="1"/><path d="M12 8v4"/><path d="M5 16v-2a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v2"/></svg>',
  server: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="8" rx="2" ry="2"/><rect x="2" y="14" width="20" height="8" rx="2" ry="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/></svg>',
  wrench: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>',
  sun: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>',
  moon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>'
};

function getConceptualIllustrationSVG(key) {
  const templates = {
    'server-ad': `
      <svg viewBox="0 0 320 180" width="100%" height="100%" aria-label="Ilustración conceptual de servidores Active Directory">
        <defs>
          <linearGradient id="gAd" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#07050F"/>
            <stop offset="100%" stop-color="#2A1B5E"/>
          </linearGradient>
        </defs>
        <rect width="320" height="180" fill="url(#gAd)"/>
        <rect x="42" y="42" width="76" height="96" rx="10" fill="#140E33" stroke="#A78BFA" stroke-width="2"/>
        <rect x="202" y="42" width="76" height="96" rx="10" fill="#140E33" stroke="#C9D1E0" stroke-width="2"/>
        <line x1="118" y1="76" x2="202" y2="76" stroke="#A78BFA" stroke-width="2" stroke-dasharray="5 4"/>
        <line x1="118" y1="106" x2="202" y2="106" stroke="#C9D1E0" stroke-width="2" stroke-dasharray="5 4"/>
        <circle cx="160" cy="91" r="14" fill="#2A1B5E" stroke="#A78BFA" stroke-width="2"/>
        <text x="80" y="92" text-anchor="middle" fill="#EEF0F8" font-size="11" font-family="monospace">DC1 · AD</text>
        <text x="240" y="92" text-anchor="middle" fill="#EEF0F8" font-size="11" font-family="monospace">DC2 · DNS</text>
        <text x="160" y="95" text-anchor="middle" fill="#C9D1E0" font-size="10" font-family="monospace">GPO</text>
      </svg>`,
    'etl-ssis': `
      <svg viewBox="0 0 320 180" width="100%" height="100%" aria-label="Ilustración conceptual de flujo ETL SSIS">
        <rect width="320" height="180" fill="#07050F"/>
        <rect x="26" y="60" width="66" height="60" rx="10" fill="#2A1B5E" stroke="#9AA3B8" stroke-width="1.5"/>
        <rect x="127" y="54" width="66" height="72" rx="12" fill="#140E33" stroke="#A78BFA" stroke-width="2"/>
        <rect x="228" y="60" width="66" height="60" rx="10" fill="#2A1B5E" stroke="#C9D1E0" stroke-width="1.5"/>
        <path d="M92 90 H127 M193 90 H228" stroke="#A78BFA" stroke-width="2.5"/>
        <text x="59" y="94" text-anchor="middle" fill="#EEF0F8" font-size="10" font-family="monospace">Excel/SQL</text>
        <text x="160" y="94" text-anchor="middle" fill="#A78BFA" font-size="11" font-family="monospace">SSIS ETL</text>
        <text x="261" y="94" text-anchor="middle" fill="#C9D1E0" font-size="10" font-family="monospace">MySQL</text>
      </svg>`,
    'network-nfs': `
      <svg viewBox="0 0 320 180" width="100%" height="100%" aria-label="Ilustración conceptual de topología de red y NFS">
        <rect width="320" height="180" fill="#07050F"/>
        <circle cx="160" cy="48" r="20" fill="#2A1B5E" stroke="#A78BFA" stroke-width="2"/>
        <rect x="44" y="110" width="84" height="44" rx="8" fill="#140E33" stroke="#A78BFA" stroke-width="1.5"/>
        <rect x="192" y="110" width="84" height="44" rx="8" fill="#140E33" stroke="#C9D1E0" stroke-width="1.5"/>
        <line x1="145" y1="63" x2="86" y2="110" stroke="#A78BFA" stroke-width="2"/>
        <line x1="175" y1="63" x2="234" y2="110" stroke="#C9D1E0" stroke-width="2"/>
        <text x="160" y="52" text-anchor="middle" fill="#EEF0F8" font-size="9" font-family="monospace">ROUTER</text>
        <text x="86" y="136" text-anchor="middle" fill="#EEF0F8" font-size="10" font-family="monospace">Ubuntu NFS</text>
        <text x="234" y="136" text-anchor="middle" fill="#EEF0F8" font-size="10" font-family="monospace">Win Server</text>
      </svg>`,
    'crud-cesar': `
      <svg viewBox="0 0 320 180" width="100%" height="100%" aria-label="Ilustración conceptual de CRUD y Cifrado César">
        <rect width="320" height="180" fill="#07050F"/>
        <rect x="34" y="34" width="252" height="112" rx="12" fill="#140E33" stroke="#A78BFA" stroke-width="1.5"/>
        <circle cx="52" cy="50" r="4" fill="#A78BFA"/>
        <circle cx="66" cy="50" r="4" fill="#C9D1E0"/>
        <text x="52" y="84" fill="#A78BFA" font-size="12" font-family="monospace">&gt; CRUD_DB.execute()</text>
        <text x="52" y="106" fill="#EEF0F8" font-size="11" font-family="monospace">cifrar("VERDANT", shift=3)</text>
        <text x="52" y="126" fill="#C9D1E0" font-size="11" font-family="monospace">=&gt; "YHUGDQW"</text>
      </svg>`
  };
  return templates[key] || templates['crud-cesar'];
}

/* ==================== TEMA OSCURO / CLARO ==================== */
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem(THEME_STORAGE_KEY, theme);
  const btn = document.getElementById('themeToggle');
  if (btn) {
    btn.innerHTML = theme === 'dark' ? ICONS.sun : ICONS.moon;
    btn.setAttribute('aria-label', theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');
    btn.setAttribute('title', theme === 'dark' ? 'Modo claro' : 'Modo oscuro');
  }
}

function initTheme() {
  const saved = localStorage.getItem(THEME_STORAGE_KEY);
  const initial = saved === 'light' || saved === 'dark' ? saved : 'dark';
  applyTheme(initial);

  const btn = document.getElementById('themeToggle');
  if (btn) {
    btn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') || 'dark';
      applyTheme(current === 'dark' ? 'light' : 'dark');
    });
  }
}

/* ==================== NAVEGACIÓN & MENÚ MÓVIL ==================== */
function initNavigation() {
  const menuBtn = document.getElementById('menuToggle');
  const navList = document.getElementById('navLinks');
  const links = document.querySelectorAll('.nav-link');

  if (menuBtn && navList) {
    menuBtn.addEventListener('click', () => {
      const isOpen = navList.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(isOpen));
    });

    links.forEach((link) => {
      link.addEventListener('click', () => {
        navList.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  const sections = document.querySelectorAll('main section[id]');
  if ('IntersectionObserver' in window && sections.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            links.forEach((l) => {
              l.classList.toggle('active', l.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      { rootMargin: '-40% 0px -50% 0px' }
    );
    sections.forEach((sec) => navObserver.observe(sec));
  }
}

/* ==================== RENDERIZADO DE CONTENIDO ==================== */
function renderHeroAndAbout() {
  const { profile } = PORTFOLIO_DATA;

  document.getElementById('heroName').textContent = profile.fullName;
  document.getElementById('heroRole').textContent = `${profile.role} · ${profile.headline}`;
  document.getElementById('heroSummary').textContent = profile.heroSummary;

  const interestsContainer = document.getElementById('heroInterests');
  interestsContainer.innerHTML = profile.interests
    .map((item) => `<span class="tag-pill">${item}</span>`)
    .join('');

  const aboutBody = document.getElementById('aboutParagraphs');
  aboutBody.innerHTML = profile.aboutParagraphs.map((p) => `<p>${p}</p>`).join('');

  const strengthsList = document.getElementById('strengthsList');
  strengthsList.innerHTML = profile.strengths
    .map(
      (s) => `
      <div class="strength-item">
        <h3>${s.title}</h3>
        <p>${s.description}</p>
      </div>`
    )
    .join('');
}

function renderEducation() {
  const eduContainer = document.getElementById('educationGrid');
  eduContainer.innerHTML = PORTFOLIO_DATA.education
    .map(
      (ed) => `
      <article class="surface-card">
        <div class="edu-card-header">
          <div>
            <h3 class="edu-degree">${ed.degree}</h3>
            <p class="edu-inst">${ed.institution}</p>
          </div>
          <span class="edu-badge mono">${ed.status}</span>
        </div>
        <p class="edu-meta mono">${ed.period} · ${ed.location}</p>
        <ul class="edu-highlights">
          ${ed.highlights.map((h) => `<li>${h}</li>`).join('')}
        </ul>
      </article>`
    )
    .join('');

  const certsContainer = document.getElementById('certificationsGrid');
  certsContainer.innerHTML = PORTFOLIO_DATA.certifications
    .map(
      (c) => `
      <div class="cert-card">
        <h4>${c.name}</h4>
        <span class="mono">${c.issuer}</span>
      </div>`
    )
    .join('');
}

function renderSkills(filterId = 'all') {
  const grid = document.getElementById('skillsGrid');
  const categories =
    filterId === 'all'
      ? PORTFOLIO_DATA.skillCategories
      : PORTFOLIO_DATA.skillCategories.filter((cat) => cat.id === filterId);

  grid.innerHTML = categories
    .map(
      (cat) => `
      <article class="surface-card skill-card">
        <div class="skill-card-head">
          <div class="skill-icon-box">${ICONS[cat.icon] || ICONS.code}</div>
          <h3>${cat.title}</h3>
        </div>
        <p class="skill-card-desc">${cat.description}</p>
        <div class="tech-chips">
          ${cat.items.map((item) => `<span class="tech-chip mono">${item}</span>`).join('')}
        </div>
      </article>`
    )
    .join('');
}

function initSkillFilters() {
  const bar = document.getElementById('skillFilterBar');
  const buttons = [
    { id: 'all', title: 'Todas' },
    ...PORTFOLIO_DATA.skillCategories.map((c) => ({ id: c.id, title: c.title }))
  ];

  bar.innerHTML = buttons
    .map(
      (b, idx) =>
        `<button type="button" class="filter-btn ${idx === 0 ? 'active' : ''}" data-skill-filter="${b.id}">${b.title}</button>`
    )
    .join('');

  bar.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-skill-filter]');
    if (!btn) return;
    bar.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    renderSkills(btn.getAttribute('data-skill-filter'));
  });

  renderSkills('all');
}

function renderProjects(category = 'all') {
  const grid = document.getElementById('projectsGrid');
  const list =
    category === 'all'
      ? PORTFOLIO_DATA.projects
      : PORTFOLIO_DATA.projects.filter((p) => p.category === category);

  grid.innerHTML = list
    .map((proj) => {
      const mediaHtml =
        proj.imageType === 'real' && proj.images && proj.images.length
          ? `<img src="${proj.images[0].src}" alt="${proj.title}" loading="lazy"><span class="media-label mono">Evidencia real</span>`
          : `${getConceptualIllustrationSVG(proj.illustrationKey)}<span class="media-label mono">Ilustración conceptual</span>`;

      return `
      <article class="surface-card project-card">
        <div class="project-media">${mediaHtml}</div>
        <div class="project-body">
          <div class="project-meta-row mono">
            <span>${proj.categoryLabel}</span>
            <span>${proj.period}</span>
          </div>
          <h3 class="project-title">${proj.title}</h3>
          <p class="project-desc">${proj.shortDesc}</p>
          <div class="tech-chips">
            ${proj.technologies
              .slice(0, 4)
              .map((t) => `<span class="tech-chip mono">${t}</span>`)
              .join('')}
          </div>
          <div class="project-footer">
            <span class="project-status">${proj.status}</span>
            <button type="button" class="btn btn-sm btn-ghost" data-project-id="${proj.id}">Ver detalles</button>
          </div>
        </div>
      </article>`;
    })
    .join('');
}

function initProjectFiltersAndModal() {
  const bar = document.getElementById('projectFilterBar');
  const cats = [
    { id: 'all', label: 'Todos' },
    { id: 'web', label: 'Desarrollo Web' },
    { id: 'infraestructura', label: 'Redes y Servidores' },
    { id: 'python', label: 'Python y Software' },
    { id: 'datos', label: 'Bases de Datos / ETL' },
    { id: 'hardware', label: 'Diseño 3D & Hardware' }
  ];

  bar.innerHTML = cats
    .map(
      (c, i) =>
        `<button type="button" class="filter-btn ${i === 0 ? 'active' : ''}" data-proj-filter="${c.id}">${c.label}</button>`
    )
    .join('');

  bar.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-proj-filter]');
    if (!btn) return;
    bar.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    renderProjects(btn.getAttribute('data-proj-filter'));
  });

  renderProjects('all');

  const modal = document.getElementById('projectModal');
  const modalBody = document.getElementById('modalBody');
  const closeBtn = document.getElementById('modalCloseBtn');

  document.getElementById('projectsGrid').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-project-id]');
    if (!btn) return;
    const proj = PORTFOLIO_DATA.projects.find((p) => p.id === btn.getAttribute('data-project-id'));
    if (!proj) return;

    const galleryHtml =
      proj.imageType === 'real' && proj.images && proj.images.length
        ? `<div class="modal-gallery">${proj.images
            .map(
              (img) =>
                `<figure><img src="${img.src}" alt="${img.caption}"><figcaption>${img.caption}</figcaption></figure>`
            )
            .join('')}</div>`
        : `<div class="modal-gallery"><figure>${getConceptualIllustrationSVG(proj.illustrationKey)}<figcaption>Ilustración conceptual del proyecto (sin captura externa inventada).</figcaption></figure></div>`;

    modalBody.innerHTML = `
      <span class="section-tag mono">${proj.categoryLabel} · ${proj.period}</span>
      <h2 style="font-size:1.45rem;margin-bottom:0.35rem;">${proj.title}</h2>
      <p style="font-size:0.86rem;color:var(--violet);margin-bottom:0.75rem;">${proj.status}</p>
      ${galleryHtml}
      <div class="modal-detail-block">
        <h4>Descripción</h4>
        <p>${proj.description}</p>
      </div>
      <div class="modal-detail-block">
        <h4>Objetivo</h4>
        <p>${proj.objective}</p>
      </div>
      <div class="modal-detail-block">
        <h4>Funcionalidades principales</h4>
        <ul>${proj.features.map((f) => `<li>${f}</li>`).join('')}</ul>
      </div>
      <div class="modal-detail-block">
        <h4>Mi participación</h4>
        <p>${proj.role}</p>
      </div>
      <div class="modal-detail-block">
        <h4>Resultados documentados</h4>
        <p>${proj.results}</p>
      </div>
      <div class="modal-detail-block">
        <h4>Tecnologías utilizadas</h4>
        <div class="tech-chips" style="margin-top:0.4rem;">
          ${proj.technologies.map((t) => `<span class="tech-chip mono">${t}</span>`).join('')}
        </div>
      </div>
    `;

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  });

  function closeModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
  });
}

function renderTimeline() {
  const container = document.getElementById('timelineList');
  container.innerHTML = PORTFOLIO_DATA.timeline
    .map(
      (item) => `
      <article class="surface-card timeline-item">
        <span class="timeline-node" aria-hidden="true"></span>
        <div class="timeline-head">
          <span class="timeline-year mono">${item.year}</span>
          <span class="timeline-cat mono">${item.category}</span>
        </div>
        <h3>${item.title}</h3>
        <p>${item.description}</p>
      </article>`
    )
    .join('');
}

function initCvActions() {
  const printBtn = document.getElementById('printCvBtn');
  const cvIframe = document.getElementById('cvIframe');
  if (printBtn && cvIframe) {
    printBtn.addEventListener('click', () => {
      try {
        cvIframe.contentWindow.focus();
        cvIframe.contentWindow.print();
      } catch (err) {
        window.open(PORTFOLIO_DATA.profile.cvPath, '_blank', 'noopener');
      }
    });
  }
}

function renderContactAndFooter() {
  const { profile, brand } = PORTFOLIO_DATA;
  document.getElementById('contactEmail').textContent = profile.email;
  document.getElementById('contactEmail').href = `mailto:${profile.email}?subject=Contacto%20desde%20Portafolio%20VERDANT`;
  document.getElementById('contactPhone').textContent = profile.phone;
  document.getElementById('contactPhone').href = `tel:+52${profile.phone.replace(/\s+/g, '')}`;
  document.getElementById('contactLocation').textContent = profile.location;
  document.getElementById('footerText').textContent = `© ${brand.year} ${profile.fullName} · ${brand.name} (${brand.tagline})`;
}

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initNavigation();
  renderHeroAndAbout();
  renderEducation();
  initSkillFilters();
  initProjectFiltersAndModal();
  renderTimeline();
  initCvActions();
  renderContactAndFooter();
  initScrollReveal();
  initHeroParallax();
  initVerdantCanvas();
});
