/* Phones: pinch a project image to zoom it in place, like Instagram.
   The image grows from between your fingers, follows them, and glides
   back when you let go. One finger keeps scrolling the page as usual. */
(() => {
  if (!matchMedia('(pointer: coarse)').matches) return;
  const MAX = 4;
  let g = null;   // the current gesture

  const dist = t => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);
  const mid = t => [(t[0].clientX + t[1].clientX) / 2, (t[0].clientY + t[1].clientY) / 2];

  function begin(el, t) {
    const r = el.getBoundingClientRect();
    const shade = document.createElement('div');
    shade.className = 'pinch-shade';
    const clone = new Image();
    clone.className = 'pinch-img';
    clone.src = el.currentSrc || el.src;
    Object.assign(clone.style, { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px' });
    document.body.append(shade, clone);
    el.style.visibility = 'hidden';
    // a sharper copy for the zoom, if the page shows the small one
    const big = clone.src.replace(/-1200\.webp/, '.webp');
    if (big !== clone.src) { const pre = new Image(); pre.onload = () => { if (g && g.clone === clone) clone.src = big; }; pre.src = big; }
    const [mx, my] = mid(t);
    g = { el, clone, shade, r, d0: dist(t), ox: mx - r.left, oy: my - r.top, m0: [mx, my] };
  }

  function move(t) {
    const s = Math.min(MAX, Math.max(1, dist(t) / g.d0));
    const [mx, my] = mid(t);
    // the point first touched stays under the fingers, and follows them
    const x = mx - g.m0[0], y = my - g.m0[1];
    g.clone.style.transformOrigin = `${g.ox}px ${g.oy}px`;
    g.clone.style.transform = `translate(${x}px, ${y}px) scale(${s})`;
    g.shade.style.opacity = String(Math.min(.85, (s - 1) * 1.2));
  }

  function end() {
    const { el, clone, shade } = g;
    g = null;
    clone.style.transition = 'transform .3s cubic-bezier(.2,.8,.2,1)';
    shade.style.transition = 'opacity .3s';
    clone.style.transform = 'translate(0, 0) scale(1)';
    shade.style.opacity = '0';
    setTimeout(() => { el.style.visibility = ''; clone.remove(); shade.remove(); }, 310);
  }

  document.addEventListener('touchstart', e => {
    if (g || e.touches.length !== 2) return;
    const a = e.touches[0].target.closest?.('.case-images img, .case-lead img');
    const b = e.touches[1].target.closest?.('.case-images img, .case-lead img');
    const el = a || b;
    if (el && (!a || !b || a === b)) begin(el, e.touches);
  }, { passive: true });

  document.addEventListener('touchmove', e => {
    if (!g) return;
    e.preventDefault();                // no page scroll or browser zoom while pinching
    if (e.touches.length >= 2) move(e.touches);
  }, { passive: false });

  const release = e => { if (g && e.touches.length < 2) end(); };
  document.addEventListener('touchend', release);
  document.addEventListener('touchcancel', release);
})();
