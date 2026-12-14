/* ==========================================================
   EDIT YOUR DETAILS HERE — they update on every page.
   ========================================================== */
const SITE = {
  name: 'Coach Name',              // your name or brand
  city: 'your city',               // where you train in person
  email: 'you@email.com',
  phone: '(555) 555-0100',
  instagram: '#',                  // paste full links, e.g. https://instagram.com/you
  tiktok: '#',
  youtube: '#',
  // Paste a form endpoint (e.g. from formspree.io) to receive consult requests by email.
  // Leave empty and the form shows a preview message instead of sending.
  formEndpoint: '',
  placeholders: true               // set to false once your real details are in
};

{
  const PAGES = [
    ['index.html', 'Home'],
    ['services.html', 'Services'],
    ['tools.html', 'Tools'],
    ['packages.html', 'Packages'],
    ['about.html', 'About'],
    ['contact.html', 'Contact']
  ];
  const here = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const ph = s => SITE.placeholders ? `<span class="ph">${esc(s)}</span>` : esc(s);
  const logo = '<svg viewBox="0 0 36 36" aria-hidden="true"><rect width="36" height="36" rx="5" fill="#ff6a13"/><circle cx="18" cy="20" r="9" fill="none" stroke="#120c08" stroke-width="2.8"/><path d="M18 20v-5M15 7h6M18 7v4" stroke="#120c08" stroke-width="2.8" stroke-linecap="round"/></svg>';

  document.documentElement.classList.remove('no-js');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) document.documentElement.classList.add('rm');

  const h = document.getElementById('site-h');
  if (h) {
    h.className = 'site-h';
    h.innerHTML = `<nav class="nav" aria-label="Main">
      <a class="logo" href="index.html">${logo}${ph(SITE.name)}</a>
      <button class="burger" aria-expanded="false" aria-controls="menu" aria-label="Open menu"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
      <ul class="menu" id="menu">${PAGES.map(([f, t]) => `<li><a href="${f}"${f === here ? ' aria-current="page"' : ''}>${t}</a></li>`).join('')}</ul>
      <a class="btn sm" href="contact.html">Free consult</a>
    </nav>`;
    const b = h.querySelector('.burger'), m = h.querySelector('.menu');
    b.addEventListener('click', () => {
      const o = m.classList.toggle('open');
      b.setAttribute('aria-expanded', o);
      b.setAttribute('aria-label', o ? 'Close menu' : 'Open menu');
    });
  }

  const f = document.getElementById('site-f');
  if (f) {
    f.className = 'site-f band';
    f.innerHTML = `<div class="wrap fgrid">
      <div><b>${ph(SITE.name)}</b><span>Health, fitness and sports coaching. In person in ${ph(SITE.city)} and online.</span></div>
      <div><b>Pages</b>${PAGES.map(([p, t]) => `<a href="${p}">${t}</a>`).join('')}</div>
      <div><b>Contact</b><span>${ph(SITE.email)}</span><span>${ph(SITE.phone)}</span>
        <span><a href="${esc(SITE.instagram)}">Instagram</a> · <a href="${esc(SITE.tiktok)}">TikTok</a> · <a href="${esc(SITE.youtube)}">YouTube</a></span></div>
      <div><b>Start here</b><span>Your first consult is free.</span><a class="btn sm" href="contact.html" style="align-self:flex-start">Book a consult</a></div>
    </div>
    <div class="fine"><span>© ${new Date().getFullYear()} ${esc(SITE.name)}</span><span>Photos: Unsplash (placeholders)</span></div>`;
  }

  if (SITE.placeholders) {
    const d = document.createElement('p');
    d.className = 'draft';
    d.innerHTML = 'Draft: text with an <span class="ph">orange dashed underline</span> is a placeholder for your details. Photos are stock images.';
    document.body.prepend(d);
  }

  document.querySelectorAll('[data-site]').forEach(el => {
    el.textContent = SITE[el.dataset.site];
    if (!SITE.placeholders) el.classList.remove('ph');
  });

  /* marquee: duplicate content for a seamless loop */
  document.querySelectorAll('.marquee div').forEach(d => { d.innerHTML += d.innerHTML; });

  /* reveal on scroll */
  const rvs = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { rootMargin: '0px 0px -8% 0px' });
    rvs.forEach(el => io.observe(el));
  } else rvs.forEach(el => el.classList.add('in'));

  /* counters */
  const cnts = document.querySelectorAll('[data-count]');
  const run = el => {
    const to = +el.dataset.count, t0 = performance.now(), dur = 1200;
    const step = t => {
      const k = Math.min(1, (t - t0) / dur);
      el.textContent = Math.round(to * (1 - (1 - k) ** 3));
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  if ('IntersectionObserver' in window && !document.documentElement.classList.contains('rm')) {
    const co = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { run(e.target); co.unobserve(e.target); }
    }), { threshold: .6 });
    cnts.forEach(el => { el.textContent = '0'; co.observe(el); });
  }

  /* tilt cards (mouse only) */
  if (matchMedia('(hover: hover) and (pointer: fine)').matches && !document.documentElement.classList.contains('rm')) {
    document.querySelectorAll('.tc').forEach(c => {
      c.addEventListener('pointermove', e => {
        const r = c.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        c.style.transform = `rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateY(-4px)`;
      });
      c.addEventListener('pointerleave', () => { c.style.transform = ''; });
    });
  }

  /* compare sliders */
  document.querySelectorAll('.cmp').forEach(c => {
    const r = c.querySelector('input');
    const set = () => c.style.setProperty('--p', r.value + '%');
    r.addEventListener('input', set);
    set();
  });

  window.SITE = SITE;
}
