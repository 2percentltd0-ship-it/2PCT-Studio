/* Phones: tap a project image to open it full screen.
   Pinch to zoom where your fingers are, drag to move around,
   double tap to zoom in / back out, swipe down or × to close. */
(() => {
  if (!matchMedia('(pointer: coarse)').matches) return;
  const MAX = 5, DOUBLE = 2.5;
  let box, img, W, H, bw, bh, bx, by, s = 1, tx = 0, ty = 0;

  const fullSrc = el => (el.currentSrc || el.src).replace(/-1200\.webp/, '.webp');

  function build() {
    box = document.createElement('div');
    box.className = 'zoomer';
    box.innerHTML = '<img alt=""><button type="button" class="zoomer-close" aria-label="Close">×</button>';
    img = box.querySelector('img');
    document.body.appendChild(box);
    box.querySelector('.zoomer-close').addEventListener('click', close);
    gestures();
    addEventListener('resize', () => { if (box.classList.contains('is-open')) { fit(); apply(); } });
  }

  function fit() {
    W = innerWidth; H = innerHeight;
    const r = (img.naturalWidth || 4) / (img.naturalHeight || 3);
    bw = Math.min(W, H * r); bh = bw / r;
    bx = (W - bw) / 2; by = (H - bh) / 2;
    img.style.width = bw + 'px'; img.style.height = bh + 'px';
  }

  function clamp() {
    const w = bw * s, h = bh * s;
    tx = w <= W ? (W - w) / 2 - bx : Math.min(-bx, Math.max(W - w - bx, tx));
    ty = h <= H ? (H - h) / 2 - by : Math.min(-by, Math.max(H - h - by, ty));
  }

  function apply(animate) {
    img.style.transition = animate ? 'transform .25s ease' : 'none';
    img.style.transform = `translate(${bx + tx}px, ${by + ty}px) scale(${s})`;
  }

  function open(el) {
    if (!box) build();
    s = 1; tx = 0; ty = 0;
    img.onload = () => { fit(); apply(); };
    img.src = el.currentSrc || el.src;              // show the loaded copy at once
    const big = fullSrc(el);
    if (big !== img.src) { const pre = new Image(); pre.onload = () => { img.src = big; }; pre.src = big; }
    fit(); apply();
    box.classList.add('is-open');
    document.documentElement.classList.add('zoomer-lock');
  }

  function close() {
    box.classList.remove('is-open');
    document.documentElement.classList.remove('zoomer-lock');
    box.style.background = '';
  }

  // zoom to scale `ns` keeping the screen point (px, py) still
  function zoomAt(ns, px, py) {
    const u = (px - bx - tx) / s, v = (py - by - ty) / s;
    s = ns; tx = px - bx - s * u; ty = py - by - s * v;
  }

  function gestures() {
    let start = null, lastTap = 0, moved = false, swipeDown = 0;
    const dist = t => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);
    const mid = t => [(t[0].clientX + t[1].clientX) / 2, (t[0].clientY + t[1].clientY) / 2];

    box.addEventListener('touchstart', e => {
      if (e.target.closest('.zoomer-close')) return;
      const t = e.touches;
      moved = false; swipeDown = 0;
      if (t.length === 2) start = { pinch: true, d: dist(t), m: mid(t), s, tx, ty };
      else start = { pinch: false, x: t[0].clientX, y: t[0].clientY, tx, ty };
    }, { passive: true });

    box.addEventListener('touchmove', e => {
      if (!start) return;
      e.preventDefault();
      const t = e.touches;
      moved = true;
      if (t.length === 2) {
        if (!start.pinch) start = { pinch: true, d: dist(t), m: mid(t), s, tx, ty };
        const ns = Math.min(MAX, Math.max(1, start.s * dist(t) / start.d));
        const [mx, my] = mid(t);
        // the point that was under the fingers stays under the fingers
        const u = (start.m[0] - bx - start.tx) / start.s, v = (start.m[1] - by - start.ty) / start.s;
        s = ns; tx = mx - bx - s * u; ty = my - by - s * v;
        clamp(); apply();
      } else if (!start.pinch) {
        const dx = t[0].clientX - start.x, dy = t[0].clientY - start.y;
        if (s > 1.01) { tx = start.tx + dx; ty = start.ty + dy; clamp(); apply(); }
        else if (dy > 0) {                           // not zoomed: pull down to close
          swipeDown = dy;
          img.style.transition = 'none';
          img.style.transform = `translate(${bx}px, ${by + dy}px) scale(${1 - Math.min(dy / 1500, .15)})`;
          box.style.background = `rgba(10,14,16,${Math.max(.35, .96 - dy / 400)})`;
        }
      }
    }, { passive: false });

    box.addEventListener('touchend', e => {
      if (!start) return;
      if (e.touches.length) {                        // one finger lifted from a pinch: keep panning
        start = { pinch: false, x: e.touches[0].clientX, y: e.touches[0].clientY, tx, ty };
        return;
      }
      if (swipeDown > 110) { close(); start = null; return; }
      if (swipeDown) { box.style.background = ''; apply(true); }
      if (!moved && !e.target.closest('.zoomer-close')) {
        const now = Date.now(), p = e.changedTouches[0];
        if (now - lastTap < 300) {                   // double tap
          if (s > 1.01) { s = 1; tx = 0; ty = 0; } else zoomAt(DOUBLE, p.clientX, p.clientY);
          clamp(); apply(true); lastTap = 0;
        } else lastTap = now;
      }
      start = null;
    });
  }

  document.addEventListener('click', e => {
    const el = e.target.closest('.case-images img, .case-lead img');
    if (el) open(el);
  });
})();
