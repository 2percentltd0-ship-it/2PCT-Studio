/* Projects page, discipline pages and project pages — built from content.js.
   Projects whose cover is still a placeholder SVG are left out. */
(() => {
  const { config, esc, local, link, t, real, projects, observe } = window.Site;
  const srcset = window.Site.srcset;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const main = document.querySelector('#portfolio-content');
  const categories = config.categories;
  const isPlaceholder = src => !src || /\/0[1-6]\.svg$/i.test(src);
  const inKey = (p, k) => p.keys.includes(k);
  const label = p => p.project.logos
    ? `${p.category.title} · ${p.project.logos.length} ${t.logos}`
    : [p.category.title, p.project.country].filter(Boolean).join(' · ');

  // ── logo collections: file names come from the slug ──────────────────
  const tileSrc = l => local(`images/logos/${l.slug}-tile.webp`);
  const slideSrcs = l => Array.from({ length: l.slides || 3 }, (_, i) => local(`images/logos/${l.slug}-${String(i + 1).padStart(2, '0')}.webp`));
  const logoMeta = l => [l.sector, l.country].filter(Boolean).join(' · ');
  // the card picture is built from the list itself, so a new logo shows up without a new cover
  const mosaic = p => `
      <figure class="mosaic">${p.project.logos.slice(0, 5).map(l => `<span><img src="${esc(tileSrc(l))}" alt="" loading="lazy"></span>`).join('')}<span class="mosaic-count"><b>${p.project.logos.length}</b>${esc(t.logos)}</span></figure>`;

  // ♡ (shortlist.js): one item per project or logo
  const pick = (item, wide) => window.Site.pickButton ? window.Site.pickButton(item, wide) : '';
  const projectPick = p => ({ id: `p:${p.key}/${p.slug}`, title: p.title, sub: label(p), img: p.project.coverSrc, path: `work/${p.key}/${p.slug}/index.html` });
  const logoPick = (entry, l) => ({ id: `l:${entry.key}/${entry.slug}/${l.slug}`, title: l.name, sub: entry.title, img: `images/logos/${l.slug}-tile.webp`, path: `work/${entry.key}/${entry.slug}/${l.slug}/index.html` });

  const card = p => `
    <div class="work-card-wrap reveal">
      <a class="work-card" href="${p.url}">
        ${p.project.logos ? mosaic(p) : `<figure><img src="${esc(p.cover)}"${srcset(p.project.coverSrc, '(max-width: 560px) 50vw, (max-width: 980px) 50vw, 33vw')} alt="${esc(p.title)}" loading="lazy"></figure>`}
        <h2>${esc(p.title)}</h2>
        <p>${esc(label(p))}</p>
      </a>
      ${p.project.logos ? '' : pick(projectPick(p))}
    </div>`;

  // ── Projects list (all, or one discipline) ──────────────────────────
  const PAGE = 12;
  function listPage(key, { push = false } = {}) {
    const keepScroll = main.querySelector('.filters')?.scrollLeft || 0;
    const category = categories[key];
    const list = category ? [...real.filter(p => p.key === key), ...real.filter(p => p.key !== key && inKey(p, key))]
      : [...real.filter(p => p.project.featured).sort((a, b) => a.project.featured - b.project.featured), ...real.filter(p => !p.project.featured)];
    const counts = Object.fromEntries(Object.keys(categories).map(k => [k, real.filter(p => inKey(p, k)).length]));
    const tab = (k, title, count) => `<a href="${link(k ? `work/${k}/index.html` : 'work/index.html')}" data-key="${k}" class="${(k || '') === (key || '') ? 'is-active' : ''}">${esc(title)} <small>${count}</small></a>`;
    const tabs = [tab('', t.all, real.length),
      ...Object.entries(categories).filter(([k]) => counts[k] > 0 || k === key).map(([k, c]) => tab(k, c.title, counts[k]))];
    document.title = category ? `${category.title} — 2percent` : `${t.projects} — 2percent`;
    document.body.classList.add('has-filters');
    main.innerHTML = `
      <section class="page-head">
        <div class="page-head-grid">
          <div>
            <h1 class="h-l">${category ? esc(category.title) : esc(t.listTitle)}</h1>
            <p class="lede">${category ? esc(category.lead) : esc(t.listLead)}</p>
          </div>
          ${category ? `<ul class="capabilities">${category.capabilities.map(c => `<li>${esc(c)}</li>`).join('')}</ul>` : ''}
        </div>
      </section>
      <nav class="filters" aria-label="${esc(t.filterLabel)}">${tabs.join('')}</nav>
      <section class="work-grid" aria-label="${esc(t.projectsLabel)}">
        ${list.length ? list.slice(0, PAGE).map(card).join('') : `<p class="empty-note">${esc(t.empty)} <a class="arrow-link" href="${link('work/index.html')}" data-key="">${esc(t.seeAll)} <span>→</span></a></p>`}
      </section>
      ${list.length > PAGE ? `<div class="show-more-wrap"><button type="button" class="button button-outline show-more"><span>${esc(t.showMore)}</span> <small>${list.length - PAGE}</small></button></div>` : ''}`;
    // "Show more": the next 12 projects, then the button goes away
    const moreBtn = main.querySelector('.show-more');
    if (moreBtn) {
      let shown = PAGE;
      moreBtn.addEventListener('click', () => {
        const grid = main.querySelector('.work-grid');
        grid.insertAdjacentHTML('beforeend', list.slice(shown, shown + PAGE).map(card).join(''));
        shown += PAGE;
        observe(grid);
        if (shown >= list.length) moreBtn.parentElement.remove();
        else moreBtn.querySelector('small').textContent = list.length - shown;
      });
    }
    // instant filtering: no reload, jump to the top, keep a shareable address
    main.querySelectorAll('a[data-key]').forEach(a => a.addEventListener('click', e => {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      listPage(a.dataset.key, { push: true });
      history.pushState({ key: a.dataset.key }, '', a.href);
      scrollTo({ top: 0, behavior: 'instant' });
    }));
    // keep the tab row where it was, and make sure the chosen tab is fully visible
    const row = main.querySelector('.filters');
    const active = row.querySelector('.is-active');
    row.scrollLeft = keepScroll;
    if (active) {
      const pad = 16;
      if (active.offsetLeft - pad < row.scrollLeft) row.scrollLeft = active.offsetLeft - pad;
      else if (active.offsetLeft + active.offsetWidth + pad > row.scrollLeft + row.clientWidth) row.scrollLeft = active.offsetLeft + active.offsetWidth + pad - row.clientWidth;
    }
    observe(main);
    if (push) main.querySelectorAll('.reveal').forEach(el => el.classList.add('in'));
  }

  // ── Project page ────────────────────────────────────────────────────
  function projectPage(entry) {
    const { project, category, key } = entry;
    const back = `<a class="back-link" href="${link(`work/${key}/index.html`)}"><span>←</span> ${esc(category.title)}</a>`;
    document.title = `${entry.title} — ${category.title} — 2percent`;
    if (!entry.real) {
      main.innerHTML = `<section class="page-head">${back}<h1 class="h-l" style="margin-top:2rem">${esc(entry.title)}</h1><p class="lede">${esc(t.pending)} <a class="arrow-link" href="${link(`work/${key}/index.html`)}">${esc(t.see)} ${esc(category.title)} <span>→</span></a></p></section>`;
      return;
    }
    const meta = [
      project.company && project.company !== entry.title && [t.client, project.company],
      [t.discipline, entry.keys.map(k => categories[k].title).join(' · ')],
      project.sector && [t.sector, project.sector],
      project.country && [t.country, project.country],
    ].filter(Boolean);
    const images = [{ src: project.src, alt: entry.title }, ...(project.gallery || [])].filter(img => !isPlaceholder(img.src));

    // previous / next inside the discipline, and three more projects (same discipline first)
    const same = real.filter(p => p.key === key);
    const i = same.indexOf(entry);
    const prev = same.length > 1 ? same[(i - 1 + same.length) % same.length] : null;
    const next = same.length > 1 ? same[(i + 1) % same.length] : null;
    const more = [...same.slice(i + 1), ...same.slice(0, i), ...real.filter(p => p.key !== key)].filter(p => p !== entry).slice(0, 3);

    const after = `
      <div class="after-case">
      ${more.length ? `
      <section class="more">
        <div class="more-head"><h2 class="h-m">${more.every(p => p.key === key) ? `${esc(t.moreIn)} ${esc(category.title)}` : esc(t.moreProjects)}</h2><a class="arrow-link" href="${link('work/index.html')}">${esc(t.allProjects)} <span>→</span></a></div>
        <div class="more-grid">${more.map(card).join('')}</div>
        ${prev ? `<nav class="pager" aria-label="${esc(t.navLabel)}">
          <a href="${prev.url}"><span>${esc(t.prev)}</span><b>${esc(prev.title)}</b></a>
          <a href="${next.url}"><span>${esc(t.next)}</span><b>${esc(next.title)}</b></a>
        </nav>` : ''}
      </section>` : ''}
      <section class="cta-band">
        <p>${esc(t.ctaQ)}</p>
        <a class="button" href="${link('index.html#contact')}"><span>${esc(t.ctaBtn)}</span></a>
      </section>
      </div>`;

    if (project.logos) {
      collectionPage(entry, back);
      return;
    }
    main.innerHTML = `
      <article class="case">
        <aside class="case-info">
          ${back}
          <h1 class="h-l">${esc(entry.title)}</h1>
          ${pick(projectPick(entry), true)}
          ${images[0] ? `<figure class="case-lead"><img src="${esc(local(images[0].src))}"${srcset(images[0].src, '100vw')} alt="${esc(images[0].alt || entry.title)}"></figure>` : ''}
          <div class="case-summary-wrap"><p class="case-summary">${esc(project.summary || category.lead)}</p><button type="button" class="case-more" hidden>${esc(t.readMore)}</button></div>
          ${window.Site.words.filter(w => w.entries.includes(entry)).map(w => window.Site.wordBlock(w, t.wordsMore)).join('')}
          <dl class="case-meta">${meta.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
          ${project.instagram ? `<a class="case-social" href="https://www.instagram.com/${esc(project.instagram)}/" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.4" cy="6.6" r="1.1" class="dot"/></svg><span>@${esc(project.instagram)}</span></a>` : ''}
        </aside>
        <div class="case-images">
          ${images.map((img, n) => `<figure class="reveal"><img src="${esc(local(img.src))}"${srcset(img.src)} alt="${esc(img.alt || entry.title)}" loading="${n ? 'lazy' : 'eager'}"></figure>`).join('')}
        </div>
      </article>
      ${after}`;
    observe(main);
    // phones: the description folds to a few lines, "Read more" opens it
    const sw = main.querySelector('.case-summary-wrap'), sm = sw && sw.querySelector('.case-more');
    if (sw && matchMedia('(max-width: 560px)').matches) {
      sw.classList.add('is-folded');
      const s = sw.querySelector('.case-summary');
      if (s.scrollHeight > s.clientHeight + 4) {
        sm.hidden = false;
        sm.addEventListener('click', () => {
          const open = sw.classList.toggle('is-folded') === false;
          sm.textContent = open ? t.readLess : t.readMore;
        });
      } else sw.classList.remove('is-folded');
    }
    // a long text column (description + client quote) sticks by its bottom edge,
    // so everything in it can be read while the images scroll
    const aside = main.querySelector('.case-info');
    const fitAside = () => {
      aside.style.top = '';
      const top = parseFloat(getComputedStyle(aside).top) || 0;
      const over = aside.offsetHeight + top - innerHeight;
      if (over > 0) aside.style.top = `${top - over - 32}px`;
    };
    fitAside(); addEventListener('resize', fitAside); addEventListener('load', fitAside);
    if (prev) swipeNav(main.querySelector('.case'), prev.url, next.url);
  }

  // ── Logo collections: the collection page is a grid; every logo has its own
  //    page in the same layout as a project, kept inside its collection ─────
  const logoUrl = (entry, l) => link(`work/${entry.key}/${entry.slug}/${l.slug}/index.html`);
  const num = (entry, l) => String(entry.project.logos.indexOf(l) + 1).padStart(2, '0');
  const logoCard = (entry, l) => `
    <li class="reveal">
      <a class="logo-tile" href="${logoUrl(entry, l)}">
        <span class="logo-num">${num(entry, l)}</span>
        <img src="${esc(tileSrc(l))}" alt="${esc(l.name)} logo" width="1200" height="1200" loading="lazy">
      </a>
      ${pick(logoPick(entry, l))}
      <h2><a href="${logoUrl(entry, l)}">${esc(l.name)}</a></h2>
      <p>${esc(logoMeta(l))}</p>
    </li>`;

  function collectionPage(entry, back) {
    const logos = entry.project.logos;
    // old shared links (…/logo-marks/#getyourdrive) go to the logo's own page
    const fromHash = logos.find(l => '#' + l.slug === location.hash);
    if (fromHash) { location.replace(logoUrl(entry, fromHash)); return; }
    main.innerHTML = `
      <section class="collection">
        <div class="collection-head">
          ${back}
          <h1 class="h-l">${esc(entry.title)}</h1>
          <p class="lede">${esc(entry.project.summary || '')}</p>
          <p class="collection-count">${logos.length} ${esc(t.logos)}</p>
        </div>
        <div class="strip">
          <div class="strip-bar">
            <span class="strip-count" aria-live="polite"><b>01</b> / ${String(logos.length).padStart(2, '0')}</span>
          </div>
          <ul class="logo-grid logo-strip" data-strip>${logos.map(l => logoCard(entry, l)).join('')}</ul>
        </div>
      </section>
      <div class="after-case">
        <section class="cta-band">
          <p>${esc(t.ctaQ)}</p>
          <a class="button" href="${link('index.html#contact')}"><span>${esc(t.ctaBtn)}</span></a>
        </section>
      </div>`;
    observe(main);
    strip(main.querySelector('.strip'), logos.length);
  }

  // phones: swipe the page sideways to go to the previous / next project or logo.
  // Vertical scrolling stays with the browser (touch-action: pan-y); tap an image to zoom (zoom.js).
  function swipeNav(el, prevUrl, nextUrl) {
    if (!el || !matchMedia('(pointer: coarse)').matches || reducedMotion) return;
    el.classList.add('swipeable');
    // two thin marks on the screen edges blink softly: there is more to either side
    document.querySelectorAll('.swipe-edge').forEach(n => n.remove());
    ['prev', 'next'].forEach(side => {
      const mark = document.createElement('span');
      mark.className = `swipe-edge swipe-edge-${side}`;
      mark.setAttribute('aria-hidden', 'true');
      document.body.appendChild(mark);
    });
    let x0 = null, y0 = 0, dx = 0, mode = null;
    const reset = () => { el.style.transition = 'transform .3s var(--ease), opacity .3s'; el.style.transform = ''; el.style.opacity = ''; };
    const zoomed = () => window.visualViewport && visualViewport.scale > 1.05;
    el.addEventListener('touchstart', e => {
      if (e.touches.length > 1 || zoomed()) { x0 = null; return; }
      x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; dx = 0; mode = null; el.style.transition = 'none';
    }, { passive: true });
    el.addEventListener('touchmove', e => {
      if (x0 === null) return;
      if (e.touches.length > 1) { x0 = null; mode = null; reset(); return; }  // two fingers: pinch zoom, not a swipe
      const ddx = e.touches[0].clientX - x0, ddy = e.touches[0].clientY - y0;
      if (!mode && (Math.abs(ddx) > 10 || Math.abs(ddy) > 10)) mode = Math.abs(ddx) > Math.abs(ddy) * 1.3 ? 'x' : 'y';
      if (mode === 'x') {
        dx = ddx;
        el.style.transform = `translateX(${dx * 0.55}px)`;
        el.style.opacity = String(1 - Math.min(Math.abs(dx) / 700, 0.35));
      }
    }, { passive: true });
    el.addEventListener('touchend', () => {
      if (mode === 'x' && Math.abs(dx) > 80) {
        el.style.transition = 'transform .25s ease-in, opacity .25s';
        el.style.transform = `translateX(${dx < 0 ? -60 : 60}vw)`;
        el.style.opacity = '0';
        setTimeout(() => { location.href = dx < 0 ? nextUrl : prevUrl; }, 180);
      } else reset();
      x0 = null; mode = null;
    });
    // coming back with the browser's back button shows the page as it was
    addEventListener('pageshow', e => { if (e.persisted) reset(); });
  }

  // sideways strip on phones: the counter follows the scroll
  function strip(box, total) {
    const row = box.querySelector('[data-strip]');
    const count = box.querySelector('.strip-count b');
    const step = () => { const li = row.children[0]; return li ? li.getBoundingClientRect().width + parseFloat(getComputedStyle(row).columnGap || 0) : 300; };
    const update = () => {
      const i = Math.min(total, Math.round(row.scrollLeft / step()) + 1);
      count.textContent = String(i).padStart(2, '0');
    };
    row.addEventListener('scroll', () => requestAnimationFrame(update), { passive: true });
    addEventListener('resize', update);
    // on phones the cards sit side by side, so they all show at once
    if (matchMedia('(max-width: 860px)').matches) row.querySelectorAll('.reveal').forEach(el => el.classList.add('in'));
    update();
  }

  function logoPage(entry, slug) {
    const logos = entry.project.logos;
    const i = logos.findIndex(l => l.slug === slug);
    if (i < 0) { collectionPage(entry, ''); return; }
    const l = logos[i];
    const back = `<a class="back-link" href="${entry.url}"><span>←</span> ${esc(entry.title)}</a>`;
    document.title = `${l.name} — ${entry.title} — 2percent`;
    const meta = [[t.collection, entry.title], l.sector && [t.sector, l.sector], l.country && [t.country, l.country]].filter(Boolean);
    const prev = logos[(i - 1 + logos.length) % logos.length];
    const next = logos[(i + 1) % logos.length];
    const more = [...logos.slice(i + 1), ...logos.slice(0, i)].slice(0, 4);
    main.innerHTML = `
      <article class="case">
        <aside class="case-info">
          ${back}
          <h1 class="h-l">${esc(l.name)}</h1>
          ${pick(logoPick(entry, l), true)}
          ${l.story ? `<p class="case-summary">${esc(l.story)}</p>` : ''}
          ${window.Site.words.filter(w => w.collection === entry && w.logo === l).map(w => window.Site.wordBlock(w, t.wordsMore)).join('')}
          <dl class="case-meta">${meta.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
        </aside>
        <div class="case-images">
          ${slideSrcs(l).map((src, n) => `<figure class="reveal"><img src="${esc(src)}" alt="${esc(l.name)} — ${n + 1}" width="1600" height="1200" loading="${n ? 'lazy' : 'eager'}"></figure>`).join('')}
        </div>
      </article>
      <div class="after-case">
        <section class="more">
          <div class="more-head"><h2 class="h-m">${esc(t.moreIn)} ${esc(entry.title)}</h2><a class="arrow-link" href="${entry.url}">${esc(entry.title)} <span>→</span></a></div>
          <ul class="logo-grid logo-grid-more">${more.map(m => logoCard(entry, m)).join('')}</ul>
          <nav class="pager" aria-label="${esc(t.navLabel)}">
            <a href="${logoUrl(entry, prev)}"><span>${esc(t.prev)}</span><b>${esc(prev.name)}</b></a>
            <a href="${logoUrl(entry, next)}"><span>${esc(t.next)}</span><b>${esc(next.name)}</b></a>
          </nav>
        </section>
        <section class="cta-band">
          <p>${esc(t.ctaQ)}</p>
          <a class="button" href="${link('index.html#contact')}"><span>${esc(t.ctaBtn)}</span></a>
        </section>
      </div>`;
    observe(main);
    swipeNav(main.querySelector('.case'), logoUrl(entry, prev), logoUrl(entry, next));
  }

  // ── route ───────────────────────────────────────────────────────────
  const categoryKey = document.body.dataset.category || '';
  const projectSlug = document.body.dataset.project || '';
  const logoSlug = document.body.dataset.logo || '';
  if (categoryKey && projectSlug) {
    const entry = projects.find(p => p.key === categoryKey && p.slug === projectSlug);
    if (entry && logoSlug && entry.project.logos) logoPage(entry, logoSlug);
    else if (entry) projectPage(entry); else listPage(categoryKey);
  } else {
    listPage(categoryKey);
    addEventListener('popstate', () => {
      const m = location.pathname.match(/\/work\/([^/]+)\/(?:index\.html)?$/);
      listPage(m && categories[m[1]] ? m[1] : '', { push: true });
    });
  }
})();
