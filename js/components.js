/**
 * ============================================================
 *  GLOW NATURO — COMPOSANTS PARTAGÉS
 *  Navbar, Footer, Carousel, FAQ, Scroll Reveal
 * ============================================================
 */

/* ── 1. RENDU DYNAMIQUE NAVBAR + FOOTER ─────────────────── */
function renderNavbar(activePage = '') {
  const cfg = SITE_CONFIG;
  const links = [
    { href: 'index.html',      label: 'Accueil',      key: 'home' },
    { href: 'a-propos.html',   label: 'À Propos',     key: 'about' },
    { href: 'services.html',   label: 'Services',     key: 'services' },
    { href: 'entreprise.html', label: 'Entreprises',  key: 'enterprise' },
    { href: 'blog.html',       label: 'Blog',         key: 'blog' },
    { href: 'contact.html',    label: 'Contact',      key: 'contact' },
  ];

  const navHTML = `
  <nav class="navbar" id="navbar">
    <div class="container">
      <a href="index.html" class="logo" aria-label="${cfg.site.name} — accueil">
        <span class="logo__name">${cfg.site.name}</span>
        <span class="logo__tagline">${cfg.contact.city}</span>
      </a>
      <ul class="nav-links" role="list">
        ${links.map(l => `
          <li><a href="${l.href}" ${l.key === activePage ? 'class="active"' : ''}>${l.label}</a></li>
        `).join('')}
      </ul>
      <a href="${cfg.booking.url}" target="_blank" rel="noopener"
         class="btn btn--primary nav-cta">📅 Prendre RDV</a>
      <button class="hamburger" id="hamburger" aria-label="Menu" aria-expanded="false">
        <span></span><span></span><span></span>
      </button>
    </div>
  </nav>
  <nav class="mobile-nav" id="mobile-nav" aria-label="Navigation mobile">
    ${links.map(l => `<a href="${l.href}" class="mobile-link">${l.label}</a>`).join('')}
    <a href="${cfg.booking.url}" target="_blank" rel="noopener" class="btn btn--primary">
      📅 Prendre Rendez-vous
    </a>
  </nav>
  <div class="sticky-cta">
    <a href="${cfg.booking.url}" target="_blank" rel="noopener" class="btn btn--primary">
      📅 Réserver ma séance
    </a>
  </div>`;

  document.getElementById('navbar-mount').innerHTML = navHTML;
  initNavbar();
}

function renderFooter() {
  const cfg = SITE_CONFIG;
  const year = new Date().getFullYear();

  const footerHTML = `
  <footer role="contentinfo">
    <div class="container">
      <div class="footer-grid">
        <div class="footer__brand">
          <a href="index.html" class="logo" aria-label="${cfg.site.name}">
            <span class="logo__name">${cfg.site.name}</span>
            <span class="logo__tagline">${cfg.site.tagline}</span>
          </a>
          <p>${cfg.site.description}</p>
          <div class="footer__social" role="list">
            ${cfg.social.instagram ? `<a href="${cfg.social.instagram}" target="_blank" rel="noopener" aria-label="Instagram">IG</a>` : ''}
            ${cfg.social.facebook  ? `<a href="${cfg.social.facebook}"  target="_blank" rel="noopener" aria-label="Facebook">FB</a>` : ''}
            ${cfg.social.linkedin  ? `<a href="${cfg.social.linkedin}"  target="_blank" rel="noopener" aria-label="LinkedIn">IN</a>` : ''}
          </div>
        </div>
        <nav aria-label="Services">
          <h4>Services</h4>
          <ul>
            ${cfg.services.map(s => `
              <li><a href="${s.id}.html">${s.title}</a></li>
            `).join('')}
            <li><a href="entreprise.html">En Entreprise</a></li>
          </ul>
        </nav>
        <nav aria-label="Navigation">
          <h4>Navigation</h4>
          <ul>
            <li><a href="a-propos.html">À Propos</a></li>
            <li><a href="blog.html">Blog bien-être</a></li>
            <li><a href="contact.html">Contact</a></li>
            <li><a href="mentions-legales.html">Mentions légales</a></li>
          </ul>
        </nav>
        <div>
          <h4>Contact</h4>
          <address class="footer__address">
            ${cfg.contact.address}<br>
            ${cfg.contact.postalCode} ${cfg.contact.city}<br><br>
            <a href="tel:${cfg.contact.phoneTel}">${cfg.contact.phone}</a><br>
            <a href="mailto:${cfg.contact.email}">${cfg.contact.email}</a><br><br>
            ${cfg.contact.hours}
          </address>
        </div>
      </div>
      <div class="footer__bottom">
        <span>© ${year} ${cfg.site.copyright}. Tous droits réservés.</span>
        <span>
          <a href="mentions-legales.html">Mentions légales</a> ·
          <a href="confidentialite.html">Confidentialité</a>
        </span>
      </div>
    </div>
  </footer>`;

  document.getElementById('footer-mount').innerHTML = footerHTML;
}

/* ── 2. NAVBAR INTERACTIONS ──────────────────────────────── */
function initNavbar() {
  const navbar    = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobile-nav');
  if (!navbar || !hamburger) return;

  // Scroll effect
  const onScroll = () => navbar.classList.toggle('scrolled', window.scrollY > 40);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Toggle mobile menu
  hamburger.addEventListener('click', () => {
    const open = hamburger.classList.toggle('open');
    mobileNav.classList.toggle('open', open);
    hamburger.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });

  // Close on link click
  document.querySelectorAll('.mobile-link').forEach(l => {
    l.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileNav.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  // Close on outside click
  document.addEventListener('click', e => {
    if (mobileNav.classList.contains('open') &&
        !mobileNav.contains(e.target) && !hamburger.contains(e.target)) {
      hamburger.classList.remove('open');
      mobileNav.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  });
}

/* ── 3. SCROLL REVEAL ────────────────────────────────────── */
function initReveal() {
  const els = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  if (!els.length) return;
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
  els.forEach(el => io.observe(el));
}

/* ── 4. CAROUSEL ──────────────────────────────────────────── */
function initCarousel(trackId, navId) {
  const track = document.getElementById(trackId);
  const nav   = document.getElementById(navId);
  if (!track || !nav) return;

  const cards = Array.from(track.children);
  let current = 0;
  let timer;

  function visible() { return window.innerWidth > 860 ? 3 : window.innerWidth > 540 ? 2 : 1; }
  function total()   { return Math.max(1, cards.length - visible() + 1); }

  function layout() {
    const v = visible();
    const w = `calc(${100/v}% - ${24*(v-1)/v}px)`;
    cards.forEach(c => { c.style.flex = `0 0 ${w}`; c.style.minWidth = w; });
    buildNav();
    go(Math.min(current, total() - 1));
  }

  function buildNav() {
    nav.innerHTML = '';
    for (let i = 0; i < total(); i++) {
      const b = document.createElement('button');
      b.className = 'carousel-dot' + (i === current ? ' active' : '');
      b.setAttribute('aria-label', `Diapositive ${i+1}`);
      b.addEventListener('click', () => go(i));
      nav.appendChild(b);
    }
  }

  function go(idx) {
    current = ((idx % total()) + total()) % total();
    const v = visible();
    const w = 100 / v;
    track.style.transform = `translateX(-${current * w}%)`;
    nav.querySelectorAll('.carousel-dot').forEach((d,i) => d.classList.toggle('active', i === current));
  }

  function start() { timer = setInterval(() => go(current + 1), 5000); }
  function stop()  { clearInterval(timer); }

  layout();
  start();
  track.addEventListener('mouseenter', stop);
  track.addEventListener('mouseleave', start);

  // Touch support
  let sx = 0;
  track.addEventListener('touchstart', e => { sx = e.touches[0].clientX; stop(); }, { passive: true });
  track.addEventListener('touchend',   e => {
    const dx = sx - e.changedTouches[0].clientX;
    if (Math.abs(dx) > 45) go(dx > 0 ? current + 1 : current - 1);
    start();
  });

  let rt;
  window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(layout, 200); }, { passive: true });
}

/* ── 5. FAQ ACCORDION ────────────────────────────────────── */
function initFAQ() {
  document.querySelectorAll('.faq-item').forEach(item => {
    const q = item.querySelector('.faq-question');
    if (!q) return;
    q.addEventListener('click', () => {
      const wasOpen = item.classList.contains('open');
      // Close all
      document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));
      if (!wasOpen) item.classList.add('open');
    });
    q.setAttribute('role', 'button');
    q.setAttribute('tabindex', '0');
    q.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); q.click(); }});
  });
}

/* ── 6. CONTACT FORM ─────────────────────────────────────── */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', async e => {
    e.preventDefault();
    const btn = form.querySelector('[type="submit"]');
    const data = new FormData(form);
    const fields = Object.fromEntries(data.entries());

    // Validation simple
    let valid = true;
    form.querySelectorAll('[required]').forEach(input => {
      if (!input.value.trim()) {
        input.classList.add('error');
        valid = false;
      } else {
        input.classList.remove('error');
      }
    });
    if (!valid) return;

    btn.textContent = 'Envoi en cours…';
    btn.disabled = true;

    // ↓ Remplacez par votre endpoint (Formspree, EmailJS, etc.)
    // Exemple Formspree : fetch('https://formspree.io/f/VOTRE_ID', { method:'POST', body: data })
    await new Promise(r => setTimeout(r, 1200)); // Simulation

    form.innerHTML = `
      <div style="text-align:center; padding:48px 24px;">
        <div style="font-size:3rem;margin-bottom:16px;">✅</div>
        <h3 style="font-family:var(--font-title);font-weight:300;font-size:1.8rem;margin-bottom:12px;">
          Message envoyé !
        </h3>
        <p style="color:var(--text-mid);">
          Merci ${fields.prenom || ''} ! Je vous réponds dans les 24h.
        </p>
      </div>`;
  });
}

/* ── 7. NEWSLETTER FORM ──────────────────────────────────── */
function initNewsletterForm() {
  const form = document.getElementById('newsletter-form');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const email = form.querySelector('[type="email"]').value;
    if (!email.includes('@')) return;
    const btn = form.querySelector('[type="submit"]');
    btn.textContent = '✅ Guide envoyé ! Vérifiez votre boîte.';
    btn.disabled = true;
    form.querySelector('[type="email"]').disabled = true;
    if (form.querySelector('[type="text"]')) form.querySelector('[type="text"]').disabled = true;
  });
}

/* ── 8. RENDER TESTIMONIALS ──────────────────────────────── */
function renderTestimonials(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = SITE_CONFIG.testimonials.map(t => `
    <div class="testimonial-card">
      <div class="testimonial-card__stars">${'★'.repeat(t.stars)}</div>
      <p class="testimonial-card__text">«&nbsp;${t.text}&nbsp;»</p>
      <div class="testimonial-card__author">
        <div class="testimonial-card__avatar">${t.initial}</div>
        <div>
          <div class="testimonial-card__name">${t.name}</div>
          <div class="testimonial-card__role">${t.role}</div>
        </div>
      </div>
    </div>
  `).join('');
}

/* ── 9. RENDER BLOG CARDS ────────────────────────────────── */
function renderBlogCards(containerId, limit = 3) {
  const container = document.getElementById(containerId);
  if (!container) return;
  const articles = SITE_CONFIG.blog.slice(0, limit);
  container.innerHTML = articles.map(a => `
    <article class="blog-card reveal">
      <div class="blog-card__img-wrap">
        <img class="blog-card__img" src="${a.image}" alt="${a.title}" loading="lazy" width="400" height="225"/>
      </div>
      <div class="blog-card__body">
        <div class="blog-card__category">${a.category}</div>
        <h3 class="blog-card__title"><a href="blog-${a.slug}.html">${a.title}</a></h3>
        <p class="blog-card__excerpt">${a.excerpt}</p>
        <div class="blog-card__meta">
          <span>📅 ${new Date(a.date).toLocaleDateString('fr-FR',{day:'numeric',month:'long',year:'numeric'})}</span>
          <span>⏱ ${a.readTime}</span>
        </div>
      </div>
    </article>
  `).join('');
}

/* ── 10. RENDER FAQ ──────────────────────────────────────── */
function renderFAQ(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = SITE_CONFIG.faq.map(item => `
    <div class="faq-item">
      <div class="faq-question">
        <span>${item.q}</span>
        <span class="faq-icon">+</span>
      </div>
      <div class="faq-answer">${item.a}</div>
    </div>
  `).join('');
  initFAQ();
}

/* ── 11. INIT GLOBAL ─────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initReveal();
  initContactForm();
  initNewsletterForm();
});
