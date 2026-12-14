/* Homepage: Selected work slider, built from the `featured` projects in content.js.
   Wide screens: the section pins and the cards move sideways while you scroll.
   Phones and reduced motion: a normal swipeable row. */
(() => {
  const { esc, real, observe, reduced, local, link, t } = window.Site;

  const featured = real.filter(p => p.project.featured).sort((a, b) => a.project.featured - b.project.featured);
  const track = document.querySelector('.slider-track');
  track.innerHTML = featured.map((p, i) => `
    <a class="slide" href="${p.url}">
      <figure><img src="${esc(p.cover)}"${window.Site.srcset(p.project.coverSrc, '(max-width: 560px) 90vw, 60vw')} alt="${esc(p.title)}" loading="${i < 3 ? 'eager' : 'lazy'}"></figure>
      <div class="slide-cap">
        <h3>${esc(p.project.name || p.title)}</h3>
        <p>${esc([p.category.title, p.project.country].filter(Boolean).join(' · '))}</p>
      </div>
    </a>`).join('') + `
    <a class="slide slide-end" href="${link('work/index.html')}">
      <span class="h-m">${esc(t.slideEnd)} <span aria-hidden="true">→</span></span>
      <p>${esc(t.slideEndText)}</p>
    </a>`;

  const slider = document.querySelector('.slider');
  const bar = document.querySelector('.slider-bar i');
  const wide = matchMedia('(min-width: 861px) and (hover: hover) and (pointer: fine)');
  const state = { pinned: false, travel: 0, x: 0 };

  let lastW = 0;
  function layout(e) {
    // phones fire resize when the address bar shows/hides: ignore height-only changes
    if (e && e.type === 'resize' && innerWidth === lastW && !state.pinned) return;
    lastW = innerWidth;
    state.pinned = !reduced && wide.matches;
    if (!state.pinned) track.querySelectorAll('img').forEach(img => { img.style.transform = ''; });
    slider.classList.toggle('is-pinned', state.pinned);
    if (state.pinned) {
      state.travel = Math.max(0, track.scrollWidth - innerWidth);
      slider.style.height = `${innerHeight + state.travel}px`;
    } else {
      slider.style.height = '';
      track.style.transform = '';
      state.x = 0;
    }
  }

  let last = performance.now();
  function frame(now) {
    const dt = Math.min((now - last) / 1000, .1); last = now;
    if (state.pinned) {
      const r = slider.getBoundingClientRect();
      const p = state.travel ? Math.min(1, Math.max(0, -r.top / state.travel)) : 0;
      state.x += (-p * state.travel - state.x) * (1 - Math.pow(1 - .12, dt * 60));
      track.style.transform = `translate3d(${state.x.toFixed(2)}px, 0, 0)`;
      bar.style.width = `${p * 100}%`;
      for (const img of track.querySelectorAll('img')) {
        const c = img.parentElement.getBoundingClientRect();
        const d = (c.left + c.width / 2 - innerWidth / 2) / innerWidth;
        img.style.transform = `scale(1.04) translate3d(${(-d * 1.5).toFixed(2)}%, 0, 0)`;
      }
    }
    requestAnimationFrame(frame);
  }

  // native swipe row: keep the progress bar in sync
  track.addEventListener('scroll', () => {
    if (state.pinned) return;
    const max = track.scrollWidth - track.clientWidth;
    bar.style.width = `${max ? track.scrollLeft / max * 100 : 0}%`;
  }, { passive: true });

  layout();
  addEventListener('resize', layout);
  addEventListener('load', layout);
  wide.addEventListener?.('change', layout);
  track.querySelectorAll('img').forEach(img => img.complete || img.addEventListener('load', layout, { once: true }));
  requestAnimationFrame(frame);
  // ── Hero: 100 squares, two of them burgundy ("the final 2%") ──────────
  // Loop: a wave rolls across the grid towards the two burgundy squares,
  // they pulse, then move to a new spot and the next wave finds them there.
  // On desktop the pointer leaves a short burgundy trail. Hidden on phones.
  const grid = document.querySelector('.pct-grid');
  if (grid) {
    grid.innerHTML = Array.from({ length: 100 }, (_, i) =>
      `<i style="--d:${(Math.floor(i / 10) + i % 10) * 28}ms"></i>`).join('');
    const cells = [...grid.children];
    let pair = 98;                                   // left square of the pair (same row)
    const setPair = p => {
      cells[pair].classList.remove('is-pct'); cells[pair + 1].classList.remove('is-pct');
      pair = p;
      cells[pair].classList.remove('wave'); cells[pair + 1].classList.remove('wave');
      cells[pair].classList.add('is-pct'); cells[pair + 1].classList.add('is-pct');
    };
    setPair(98);
    // clear finished animations so colours return to the stylesheet
    cells.forEach(c => c.addEventListener('animationend', e => c.classList.remove(e.animationName === 'pct-wave' ? 'wave' : 'pulse')));
    requestAnimationFrame(() => grid.classList.add('in'));

    if (!reduced) {
      const restart = (el, cls) => { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); };
      const wave = () => {
        const tr = Math.floor(pair / 10), tc = pair % 10 + .5;
        const dist = cells.map((_, i) => Math.hypot(Math.floor(i / 10) - tr, i % 10 - tc));
        const max = Math.max(...dist);
        cells.forEach((c, i) => {
          if (c.classList.contains('is-pct')) return;
          c.style.setProperty('--wd', `${Math.round((max - dist[i]) * 85)}ms`);
          restart(c, 'wave');
        });
        return Math.round(max * 85) + 450;          // when the wave reaches the pair
      };
      const pulse = () => { restart(cells[pair], 'pulse'); restart(cells[pair + 1], 'pulse'); };
      const move = () => {
        let next;
        do { next = Math.floor(Math.random() * 100); } while (next % 10 === 9 || Math.abs(next - pair) < 12);
        setPair(next);
      };

      let timer = 0, running = false;
      const cycle = () => {
        const arrive = wave();
        timer = setTimeout(() => {
          pulse();
          timer = setTimeout(() => {
            move();
            timer = setTimeout(cycle, 1600);
          }, 2200);
        }, arrive);
      };
      const start = () => { if (!running) { running = true; timer = setTimeout(cycle, 1800); } };
      const stop = () => { running = false; clearTimeout(timer); };
      // only run while the hero is on screen and the tab is visible
      new IntersectionObserver(([e]) => (e.isIntersecting && !document.hidden ? start() : stop())).observe(grid);
      document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));

      // pointer trail
      if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
        grid.addEventListener('pointermove', e => {
          const cell = e.target.closest('i');
          if (!cell || cell.classList.contains('is-pct')) return;
          cell.classList.add('hot');
          requestAnimationFrame(() => requestAnimationFrame(() => cell.classList.remove('hot')));
        });
      }
    }
  }

  // ── Kind words: client quotes in a sideways band, each linked to its project.
  //    Arriving from a project page (index.html#words-<slug>) opens that quote.
  const wordsBox = document.querySelector('.words');
  const words = window.Site.words;
  if (wordsBox && !words.length) wordsBox.remove();
  if (wordsBox && words.length) {
    const rail = wordsBox.querySelector('.words-track');
    rail.innerHTML = words.map(w => {
      const tag = w.target ? 'a' : 'div';
      return `
      <${tag} class="word${w.quote.length > 240 ? ' is-long' : ''}" id="${esc(w.id)}"${w.target ? ` href="${w.target.url}" aria-label="${esc(`${t.wordsSee}: ${w.target.name} — ${w.name}`)}"` : ''}>
        <blockquote><p>${esc(w.quote)}</p></blockquote>
        <span class="word-cap">
          <b>${esc(w.name)}</b>
          <span>${esc([w.role, w.company].filter(Boolean).join(', '))}${w.country ? `${w.role || w.company ? ' · ' : ''}${esc(w.country)}` : ''}</span>
          ${w.note ? `<em>${esc(w.note)}</em>` : ''}
        </span>
      </${tag}>`;
    }).join('');
    const cards = [...rail.children];
    const current = () => {
      const left = rail.getBoundingClientRect().left;
      let best = 0, dist = Infinity;
      cards.forEach((c, i) => { const d = Math.abs(c.getBoundingClientRect().left - left - parseFloat(getComputedStyle(rail).paddingLeft)); if (d < dist) { dist = d; best = i; } });
      // at the far end the last card counts as current
      return rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 4 ? cards.length - 1 : best;
    };
    // Wide screens: like Selected work, the section pins and the quotes move
    // sideways while you scroll; a progress bar replaces the arrows.
    // Phones and reduced motion: a normal swipeable row with arrows.
    const pin = document.createElement('div');
    pin.className = 'words-pin';
    pin.append(...wordsBox.children);
    wordsBox.append(pin);
    const wbar = document.createElement('span');
    wbar.className = 'slider-bar words-bar';
    wbar.setAttribute('aria-hidden', 'true');
    wbar.innerHTML = '<i></i>';
    wordsBox.querySelector('.words-nav').append(wbar);
    const ws = { pinned: false, travel: 0, x: 0 };
    const SPEED = 1.5; // quotes move 1.5px sideways per 1px of page scroll

    const go = (i, smooth = true) => {
      const c = cards[Math.max(0, Math.min(cards.length - 1, i))];
      const left = c.offsetLeft - parseFloat(getComputedStyle(rail).paddingLeft);
      if (ws.pinned) {
        // pinned: move the page so the scroll position shows this quote
        const x = Math.min(ws.travel, Math.max(0, left));
        pin.scrollLeft = 0;
        scrollTo({ top: wordsBox.getBoundingClientRect().top + scrollY + x / SPEED, behavior: smooth && !reduced ? 'smooth' : 'instant' });
        if (!smooth) ws.x = -x;
        return;
      }
      rail.scrollTo({ left, behavior: smooth && !reduced ? 'smooth' : 'instant' });
    };
    const sync = () => {
      if (ws.pinned) { wordsBox.classList.remove('is-single'); return; }
      // nothing to slide when every quote fits on screen: hide the arrows
      wordsBox.classList.toggle('is-single', rail.scrollWidth <= rail.clientWidth + 4);
      wordsBox.querySelector('[data-dir="-1"]').disabled = rail.scrollLeft <= 4;
      wordsBox.querySelector('[data-dir="1"]').disabled = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 4;
    };
    wordsBox.querySelectorAll('.words-nav button').forEach(b => {
      b.setAttribute('aria-label', b.dataset.dir === '1' ? t.wordsNext : t.wordsPrev);
      b.addEventListener('click', () => {
        // step to the nearest card start before / after the current position,
        // so ← also works when the row has reached its end
        const pad = parseFloat(getComputedStyle(rail).paddingLeft);
        const x = rail.scrollLeft;
        const starts = cards.map(c => c.offsetLeft - pad);
        const i = b.dataset.dir === '1'
          ? starts.findIndex(v => v > x + 4)
          : starts.map((v, k) => [v, k]).filter(([v]) => v < x - 4).pop()?.[1];
        if (i !== undefined && i >= 0) go(i);
      });
    });
    rail.addEventListener('scroll', sync, { passive: true });

    function wordsLayout() {
      wordsBox.style.height = '';
      rail.style.transform = '';
      const can = !reduced && wide.matches;
      wordsBox.classList.toggle('is-pinned', can);
      ws.travel = can ? Math.max(0, rail.offsetWidth - innerWidth) : 0;
      ws.pinned = can && ws.travel > 0;
      if (!ws.pinned) { wordsBox.classList.remove('is-pinned'); ws.x = 0; }
      else wordsBox.style.height = `${innerHeight + Math.ceil(ws.travel / SPEED)}px`;
      sync();
    }
    let wLast = performance.now();
    function wordsFrame(now) {
      const dt = Math.min((now - wLast) / 1000, .1); wLast = now;
      if (ws.pinned) {
        const r = wordsBox.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, -r.top * SPEED / ws.travel));
        ws.x += (-p * ws.travel - ws.x) * (1 - Math.pow(1 - .12, dt * 60));
        rail.style.transform = `translate3d(${ws.x.toFixed(2)}px, 0, 0)`;
        wbar.firstChild.style.width = `${p * 100}%`;
      }
      requestAnimationFrame(wordsFrame);
    }
    // keyboard: tabbing to a quote off screen scrolls the page to it
    rail.addEventListener('focusin', e => {
      if (!ws.pinned) return;
      const i = cards.indexOf(e.target.closest('.word'));
      if (i >= 0) go(i, false);
    });
    wordsLayout();
    addEventListener('resize', wordsLayout);
    addEventListener('load', wordsLayout);
    wide.addEventListener?.('change', wordsLayout);
    document.fonts?.ready.then(wordsLayout);
    requestAnimationFrame(wordsFrame);

    const openFromHash = () => {
      const i = cards.findIndex(c => '#' + c.id === location.hash);
      if (i < 0) return;
      wordsBox.scrollIntoView({ block: 'start', behavior: 'instant' });
      go(i, false);
      if (document.activeElement === cards[i]) cards[i].blur();
      cards[i].classList.remove('is-lit'); void cards[i].offsetWidth; cards[i].classList.add('is-lit');
    };
    addEventListener('hashchange', openFromHash);
    addEventListener('load', () => requestAnimationFrame(openFromHash), { once: true });
  }

  observe();

})();
