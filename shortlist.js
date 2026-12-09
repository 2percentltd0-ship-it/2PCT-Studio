/* My picks: visitors tap ♡ on projects and logos they like. The picks are kept in
   their browser (nothing is sent until they submit the contact form), shown as a
   small counter in the header and listed in the contact form, where they go out
   with the message as links. */
(() => {
  const S = window.Site;
  if (!S) return;
  const KEY = '2pct-picks';
  const de = S.lang === 'de';
  const T = de
    ? { save: 'Merken', saved: 'Gemerkt', label: 'Projekte, die Ihnen gefallen', remove: 'Entfernen', mine: 'Meine Favoriten', hint: 'Wird mit Ihrer Nachricht gesendet.' }
    : { save: 'Save', saved: 'Saved', label: 'Projects you liked', remove: 'Remove', mine: 'My picks', hint: 'Sent along with your message.' };
  const SITE = 'https://www.2pctstudio.com/';

  // ── storage (private browsing or blocked storage simply keeps picks for this visit)
  let memory = [];
  const read = () => { try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) { return memory; } };
  const write = list => { memory = list; try { localStorage.setItem(KEY, JSON.stringify(list)); } catch (e) {} sync(); };
  const has = id => read().some(p => p.id === id);
  const toggle = item => write(has(item.id) ? read().filter(p => p.id !== item.id) : [...read(), item]);
  const remove = id => write(read().filter(p => p.id !== id));
  const clear = () => write([]);

  const heart = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5s-7.5-4.6-9.3-9.6C1.5 7.4 3.7 4 7.2 4c2 0 3.6 1.1 4.8 2.8C13.2 5.1 14.8 4 16.8 4c3.5 0 5.7 3.4 4.5 6.9-1.8 5-9.3 9.6-9.3 9.6Z"/></svg>';

  // ── header counter: only shows once something is picked
  const headerEnd = document.querySelector('.header-end');
  const counter = document.createElement('a');
  counter.className = 'picks-link';
  counter.href = S.link('index.html#contact');
  counter.hidden = true;
  counter.innerHTML = `${heart}<b>0</b>`;
  headerEnd?.prepend(counter);

  // ── contact form: the picks appear above the message field
  const form = document.getElementById('contact-form');
  let box = null;
  if (form) {
    const msg = form.querySelector('#cf-message')?.closest('.field');
    box = document.createElement('div');
    box.className = 'field picks-field';
    box.hidden = true;
    box.innerHTML = `<p class="picks-label">${heart}<span>${T.label}</span></p><ul class="picks-list"></ul><p class="picks-hint">${T.hint}</p><input type="hidden" name="liked_projects" value="">`;
    msg?.before(box);
    box.addEventListener('click', e => {
      const b = e.target.closest('[data-remove]');
      if (b) remove(b.dataset.remove);
    });
  }

  function sync() {
    const list = read();
    [counter].forEach(c => {
      c.hidden = !list.length;
      c.querySelector('b').textContent = list.length;
      c.setAttribute('aria-label', `${T.mine}: ${list.length}`);
    });
    document.querySelectorAll('[data-pick]').forEach(b => {
      const on = list.some(p => p.id === b.dataset.pick);
      b.setAttribute('aria-pressed', String(on));
      b.setAttribute('aria-label', `${on ? T.saved : T.save}: ${b.dataset.title}`);
      const label = b.querySelector('.pick-text');
      if (label) label.textContent = on ? T.saved : T.save;
    });
    if (box) {
      box.hidden = !list.length;
      box.querySelector('.picks-list').innerHTML = list.map(p => `
        <li><a href="${S.esc(S.link(p.path))}" target="_blank" rel="noopener"><img src="${S.esc(S.local(p.img))}" alt=""><span><b>${S.esc(p.title)}</b><small>${S.esc(p.sub || '')}</small></span></a>
        <button type="button" data-remove="${S.esc(p.id)}" aria-label="${T.remove}: ${S.esc(p.title)}">×</button></li>`).join('');
      box.querySelector('input').value = list.map(p => `${p.title} – ${SITE}${p.path.replace(/index\.html$/, '')}`).join('\n');
    }
  }

  // ♡ buttons anywhere on the page
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-pick]');
    if (!b) return;
    e.preventDefault();
    toggle({ id: b.dataset.pick, title: b.dataset.title, sub: b.dataset.sub, img: b.dataset.img, path: b.dataset.path });
    b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop');
  });
  // other tabs
  addEventListener('storage', e => { if (e.key === KEY) sync(); });

  // portfolio.js renders after this file: refresh the buttons whenever it does
  const observe = S.observe;
  S.observe = scope => { observe(scope); sync(); };
  S.pickButton = (item, withText) => `<button type="button" class="pick${withText ? ' pick-wide' : ''}" data-pick="${S.esc(item.id)}" data-title="${S.esc(item.title)}" data-sub="${S.esc(item.sub || '')}" data-img="${S.esc(item.img)}" data-path="${S.esc(item.path)}" aria-pressed="false">${heart}${withText ? `<span class="pick-text">${T.save}</span>` : ''}</button>`;
  window.Picks = { clear, list: read };
  sync();
})();
