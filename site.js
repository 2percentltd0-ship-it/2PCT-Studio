/* Shared behaviour for every page: data helpers, header, menu, reveals,
   colour blending between sections, image parallax, email copy.
   Plain JavaScript, no libraries — works when opened offline. */
(() => {
  const html = document.documentElement;
  html.classList.add('js');

  // Every newly opened page starts at the top (the back button still returns
  // to where you were). Also scrolls an embedding frame, e.g. a preview window.
  const navType = performance.getEntriesByType?.('navigation')[0]?.type;
  if (!location.hash && navType !== 'back_forward') {
    const toTop = () => {
      scrollTo({ top: 0, left: 0, behavior: 'instant' });
      try { html.scrollIntoView({ block: 'start', behavior: 'instant' }); } catch (e) {}
    };
    toTop();
    requestAnimationFrame(toTop);
    addEventListener('load', toTop, { once: true });
  }
  const root = document.body.dataset.root || '';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ── language: English pages live at the root, German pages under /de/ ──
  // German wording comes from content.de.js; anything without a German text
  // falls back to English.
  const lang = (html.lang || 'en').toLowerCase().startsWith('de') ? 'de' : 'en';
  const config = (() => {
    const base = window.SITE_CONTENT;
    const de = lang === 'de' && window.SITE_CONTENT_DE;
    if (!de) return base;
    const country = v => v && String(v).split(' · ').map(c => de.countries?.[c] || c).join(' · ');
    const categories = Object.fromEntries(Object.entries(base.categories).map(([key, category]) => {
      const c = de.categories?.[key] || {};
      return [key, {
        ...category,
        title: c.title || category.title,
        lead: c.lead || category.lead,
        capabilities: c.capabilities || category.capabilities,
        images: category.images.map(project => {
          const p = de.projects?.[project.slug] || {};
          return { ...project, title: p.title || project.title, sector: p.sector || project.sector, summary: p.summary || project.summary, country: country(project.country),
            logos: project.logos && project.logos.map(l => ({ ...l, sector: l.sectorDe || l.sector, story: l.storyDe || l.story, country: country(l.country) })) };
        })
      }];
    }));
    return { ...base, categories };
  })();

  // ── data helpers (used by home.js and portfolio.js) ─────────────────
  const esc = v => String(v ?? '').replace(/[&"'<>]/g, c => ({ '&': '&amp;', '"': '&quot;', "'": '&#39;', '<': '&lt;', '>': '&gt;' }[c]));
  const slugify = v => String(v || 'project').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  const isPlaceholder = src => !src || /\/0[1-6]\.svg$/i.test(src);
  // absolute URLs from the site root, so links keep working after the Projects
  // page changes its address without reloading
  const base = new URL(root || './', location.href);
  const local = path => /^(?:[a-z]+:|\/\/|#)/i.test(path || '') ? path : new URL(path, base).href;
  // links to pages stay in the current language (images and files use local)
  const link = path => local((lang === 'de' ? 'de/' : '') + path);

  // ── interface wording ────────────────────────────────────────────────
  const STRINGS = {
    en: {
      all: 'All', projects: 'Projects', filterLabel: 'Filter by discipline', projectsLabel: 'Projects',
      listTitle: 'Design that does a job.',
      listLead: 'We build connected brand systems that work everywhere your business shows up: on the shelf, on screen and at the event. Everything stays consistent, scales easily and keeps working long after launch.',
      empty: "We're adding projects to this discipline.", seeAll: 'See all projects',
      pending: 'Images for this project are on their way.', see: 'See',
      client: 'Client', discipline: 'Discipline', sector: 'Sector', country: 'Country',
      moreIn: 'More', moreProjects: 'More projects', allProjects: 'All projects',
      prev: '← Previous', next: 'Next →', navLabel: 'Project navigation',
      readMore: 'Read more', readLess: 'Show less', showMore: 'Show more', ctaQ: 'Facing a similar challenge?', ctaBtn: 'Start a project',
      slideEnd: 'See all projects', slideEndText: 'Different industries, one approach: brand systems that work.',
      openMenu: 'Open menu', closeMenu: 'Close menu', copied: 'copied', mailSubject: 'New project inquiry',
      image: 'project image',
      words: 'Kind words', wordsSee: 'See the project', wordsMore: 'All client testimonials', wordsPrev: 'Previous quote', wordsNext: 'Next quote',
      logos: 'logos', collection: 'Collection', close: 'Close', prevLogo: 'Previous logo', nextLogo: 'Next logo', openLogo: 'Open presentation'
    },
    de: {
      all: 'Alle', projects: 'Projekte', filterLabel: 'Nach Disziplin filtern', projectsLabel: 'Projekte',
      listTitle: 'Design, das seinen Job macht.',
      listLead: 'Wir entwickeln vernetzte Markensysteme, die überall funktionieren, wo Ihr Unternehmen auftritt: im Regal, auf dem Bildschirm und beim Event. Alles bleibt konsistent, lässt sich leicht erweitern und funktioniert noch lange nach dem Launch.',
      empty: 'Wir ergänzen gerade Projekte in dieser Disziplin.', seeAll: 'Alle Projekte ansehen',
      pending: 'Die Bilder zu diesem Projekt folgen in Kürze.', see: 'Zu',
      client: 'Kunde', discipline: 'Disziplin', sector: 'Branche', country: 'Land',
      moreIn: 'Mehr aus', moreProjects: 'Weitere Projekte', allProjects: 'Alle Projekte',
      prev: '← Vorheriges', next: 'Nächstes →', navLabel: 'Projektnavigation',
      readMore: 'Weiterlesen', readLess: 'Weniger anzeigen', showMore: 'Mehr anzeigen', ctaQ: 'Stehen Sie vor einer ähnlichen Herausforderung?', ctaBtn: 'Projekt starten',
      slideEnd: 'Alle Projekte ansehen', slideEndText: 'Verschiedene Branchen, ein Ansatz: Markensysteme, die funktionieren.',
      openMenu: 'Menü öffnen', closeMenu: 'Menü schließen', copied: 'kopiert', mailSubject: 'Neue Projektanfrage',
      image: 'Projektbild',
      words: 'Kundenstimmen', wordsSee: 'Zum Projekt', wordsMore: 'Alle Kundenstimmen', wordsPrev: 'Vorherige Stimme', wordsNext: 'Nächste Stimme',
      logos: 'Logos', collection: 'Kollektion', close: 'Schließen', prevLogo: 'Vorheriges Logo', nextLogo: 'Nächstes Logo', openLogo: 'Präsentation öffnen'
    }
  };
  const t = STRINGS[lang];
  const projects = Object.entries(config.categories).flatMap(([key, category]) =>
    category.images.map((project, index) => {
      const slug = project.slug || `${slugify(project.title || project.company)}-${index + 1}`;
      return {
        key, category, project, index, slug,
        // every discipline this project belongs to: its home category first, then `also`
        keys: [key, ...(project.also || []).filter(k => k !== key && config.categories[k])],
        title: project.title || project.company || `Project ${index + 1}`,
        real: !isPlaceholder(project.coverSrc),
        url: link(`work/${key}/${slug}/index.html`),
        cover: local(project.coverSrc),
      };
    }));
  const realProjects = projects.filter(p => p.real);
  // client quotes: linked to their project by slug, German text where given
  const usedWordIds = new Set();
  const words = (config.testimonials || []).filter(w => !w.hidden && w.quote).map((w, i) => {
    const entries = [...(w.projects || []), w.project].filter(Boolean).map(slug => realProjects.find(p => p.slug === slug)).filter(Boolean);
    const entry = entries[0] || null;
    // a quote can also belong to one logo of a logo collection
    const collection = w.logo ? realProjects.find(p => p.project.logos?.some(l => l.slug === w.logo)) : null;
    const logo = collection?.project.logos.find(l => l.slug === w.logo);
    const target = entry ? { url: entry.url, name: entry.project.name || entry.title }
      : logo ? { url: link(`work/${collection.key}/${collection.slug}/${logo.slug}/index.html`), name: logo.name } : null;
    let id = `words-${entry?.slug || logo?.slug || slugify(w.name) + '-' + (i + 1)}`;
    // several quotes for the same project or logo: keep each id unique (…-2, …-3)
    for (let n = 2, base = id; usedWordIds.has(id); n++) id = `${base}-${n}`;
    usedWordIds.add(id);
    const original = w.original || 'en';
    return {
      id, entry, entries, collection, logo, target,
      quote: (lang === 'de' && w.quoteDe) || w.quote,
      // quotes written in German: shown as written on /de/, translated on English pages
      note: lang === 'en' && original === 'de' ? 'Translated from German' : '',
      name: w.name,
      role: (lang === 'de' && w.roleDe) || w.role,
      company: w.company === false ? '' : [w.company || entry?.project.company || ''].filter(c => c && c !== w.name)[0] || '',
      country: w.company === false ? '' : entry?.project.country || logo?.country || '',
      url: link(`index.html#${id}`)
    };
  });
  // the quote block shown under a project's or a logo's description
  const wordBlock = (w, moreLabel) => `
          <a class="case-word" href="${w.url}" aria-label="${esc(`${moreLabel} — ${w.name}`)}">
            <blockquote><p>${esc(w.quote)}</p></blockquote>
            <span class="word-cap"><b>${esc(w.name)}</b><span>${esc([w.role, w.company].filter(Boolean).join(', '))}</span>${w.note ? `<em>${esc(w.note)}</em>` : ''}</span>
          </a>`;
  // phones get the 1200 px copy (tools/make-small.py), big screens the full image
  const srcset = (path, sizes = '(max-width: 980px) 100vw, 60vw') => {
    const clean = String(path || '').split('?')[0];
    const w = (window.SMALL_IMAGES || {})[clean];
    if (!w) return '';
    const q = String(path).includes('?') ? '?' + String(path).split('?')[1] : '';
    return ` srcset="${esc(local(clean.replace(/\.webp$/, '-1200.webp') + q))} 1200w, ${esc(local(path))} ${w}w" sizes="${sizes}"`;
  };
  // no "Save image" menu on right click, no dragging images to the desktop
  document.addEventListener('contextmenu', e => { if (e.target.closest('img, figure')) e.preventDefault(); });
  document.addEventListener('dragstart', e => { if (e.target.tagName === 'IMG') e.preventDefault(); });
  window.Site = { config, root, esc, local, link, lang, t, projects, real: realProjects, words, wordBlock, reduced, srcset };

  // ── logo (mask image, works offline through studio-logo-data.js) ────
  const logo = window.STUDIO_LOGO_SVG ? `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(window.STUDIO_LOGO_SVG)}` : local(config.brand.logo);
  html.style.setProperty('--studio-logo', `url(${JSON.stringify(logo)})`);

  // ── header: transparent at the top of the homepage, hides on scroll down
  const header = document.querySelector('.site-header');
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  const transparentTop = document.body.classList.contains('home');
  const narrow = matchMedia('(max-width: 860px)'); // on phones the header always stays visible
  let lastY = scrollY;
  const onScroll = () => {
    const y = scrollY;
    const menuOpen = toggle?.getAttribute('aria-expanded') === 'true';
    header.classList.toggle('at-top', transparentTop && y < 40);
    header.classList.toggle('hidden', transparentTop && !narrow.matches && !menuOpen && y > lastY && y > 240);
    lastY = y;
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  toggle?.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? t.closeMenu : t.openMenu);
    nav.classList.toggle('open', open);
    header.classList.toggle('menu-open', open);
    header.classList.remove('hidden');
    document.body.style.overflow = open ? 'hidden' : '';
  });
  addEventListener('keydown', e => { if (e.key === 'Escape' && toggle?.getAttribute('aria-expanded') === 'true') toggle.click(); });
  narrow.addEventListener?.('change', () => { if (!narrow.matches && toggle?.getAttribute('aria-expanded') === 'true') toggle.click(); });
  nav?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    if (toggle?.getAttribute('aria-expanded') === 'true') toggle.click();
  }));

  // active nav link follows the section in view (homepage anchors)
  const navTargets = [...(nav?.querySelectorAll('a[data-section]') || [])]
    .map(a => ({ a, el: document.getElementById(a.dataset.section) })).filter(t => t.el);

  // ── email: link + copy button ───────────────────────────────────────
  document.querySelectorAll('a[data-email]').forEach(a => {
    a.href = `mailto:${config.brand.email}?subject=${encodeURIComponent(t.mailSubject)}`;
    if (a.dataset.email === 'text') a.textContent = config.brand.email;
  });
  const copy = document.querySelector('.copy-email');
  copy?.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(config.brand.email); }
    catch { const t = document.createElement('textarea'); t.value = config.brand.email; document.body.appendChild(t); t.select(); document.execCommand('copy'); t.remove(); }
    const status = document.querySelector('.sr-status');
    if (status) status.textContent = `${config.brand.email} ${t.copied}`;
    copy.classList.add('copied');
    setTimeout(() => { copy.classList.remove('copied'); if (status) status.textContent = ''; }, 1800);
  });
  document.querySelectorAll('.js-year').forEach(el => { el.textContent = new Date().getFullYear(); });

  // ── reveals (call Site.observe after rendering new content) ──────────
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: .12, rootMargin: '0px 0px -6% 0px' });
  window.Site.observe = (scope = document) => scope.querySelectorAll('.reveal, .wipe, .steps').forEach(el => io.observe(el));

  // ── frame loop: colour tones + parallax + active nav ────────────────
  const TONES = {               // background, text, accent — keep in step with styles.css
    paper:  ['#ffffff', '#172126', '#8b2635'],
    deep:   ['#1d2b31', '#eef3f4', '#e7a3ae'],
    ice:    ['#e9f0f2', '#172126', '#8b2635'],
    signal: ['#8b2635', '#ffffff', '#f4c6cd'],
  };
  const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const T = Object.fromEntries(Object.entries(TONES).map(([k, v]) => [k, v.map(hex)]));
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const smooth = t => t * t * (3 - 2 * t);
  const rgb = c => `rgb(${c.map(Math.round).join(',')})`;
  let lastKey = '';

  function frame() {
    const vh = innerHeight;
    const toned = document.querySelectorAll('main > [data-tone]');
    if (toned.length) {
      let cur = T[toned[0].dataset.tone].map(c => c.slice());
      let dominant = toned[0].dataset.tone;
      for (let i = 1; i < toned.length; i++) {
        const top = toned[i].getBoundingClientRect().top;
        // on tall screens the next section can already be visible at the very top of
        // the page; start the blend point below it so colours only change once you scroll
        const start = Math.min(vh * 0.72, top + scrollY - 40);
        const t = smooth(clamp((start - top) / (vh * 0.4)));
        if (t <= 0) break;
        const next = T[toned[i].dataset.tone];
        cur = cur.map((c, k) => c.map((v, j) => v + (next[k][j] - v) * t));
        if (t > .5) dominant = toned[i].dataset.tone;
      }
      const key = cur.flat().map(Math.round).join();
      if (key !== lastKey) {
        html.style.setProperty('--tone-bg', rgb(cur[0]));
        html.style.setProperty('--tone-fg', rgb(cur[1]));
        html.style.setProperty('--tone-accent', rgb(cur[2]));
        html.dataset.tone = dominant;
        lastKey = key;
      }
    }
    if (!reduced) {
      document.querySelectorAll('[data-parallax]').forEach(img => {
        const r = img.parentElement.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) return;
        const d = (r.top + r.height / 2 - vh / 2) / vh;
        img.style.transform = `translate3d(0, ${(-d * 5).toFixed(2)}%, 0)`;
      });
    }
    if (navTargets.length) {
      let active = null;
      navTargets.forEach(t => { const r = t.el.getBoundingClientRect(); if (r.top < vh * .45 && r.bottom > vh * .45) active = t.a; });
      navTargets.forEach(t => t.a.classList.toggle('is-active', t.a === active));
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  // Pages fade in on load (CSS animation on body). Links navigate normally.
})();
