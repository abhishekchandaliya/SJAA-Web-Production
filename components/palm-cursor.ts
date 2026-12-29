// The mouse pointer is a green palm frond. Its tip is the exact pointing spot, like the tip of a normal arrow.
// It bends with the movement and springs back, opens its leaflets over links, says "Open" or "View" over pictures,
// and lets a few leaflets fall on a click. Phones and "reduce motion" users keep their normal pointer.

const CSS = `
html.palm-cursor, html.palm-cursor * { cursor: none !important; }
html.palm-cursor input:not([type=checkbox]):not([type=range]), html.palm-cursor textarea { cursor: text !important; }
.palm { position: fixed; left: 0; top: 0; z-index: 2147483000; pointer-events: none; opacity: 0; transition: opacity .18s; will-change: transform; }
.palm.on { opacity: 1; }
.palm svg { position: absolute; left: -60px; top: -60px; width: 120px; height: 120px; overflow: visible; filter: drop-shadow(0 1px 1.5px rgb(10 40 20 / .35)); }
.palm .halo { fill: #fff; stroke: #fff; stroke-width: 2.6; stroke-linejoin: round; }
.palm .deep { fill: #1F7A45; } .palm .light { fill: #5DB46A; } .palm .rib { fill: none; stroke: #14572F; stroke-width: 1.5; stroke-linecap: round; }
.palm-word { position: absolute; left: 14px; top: 16px; padding: 7px 12px 8px; border-radius: 2px 14px 14px 14px; background: #1F7A45; color: #fff; font: 500 12px/1 Inter, sans-serif; white-space: nowrap; opacity: 0; transform: translate(-8px, -8px) scale(.5); transform-origin: 0 0; transition: opacity .2s, transform .45s cubic-bezier(.2, 1.4, .4, 1); }
.palm.view .palm-word { opacity: 1; transform: none; }
.palm-bit { position: fixed; z-index: 2147482999; pointer-events: none; width: 0; height: 0; }
.palm-bit svg { position: absolute; left: -10px; top: -10px; width: 20px; height: 20px; overflow: visible; }
`;

const N = 9; // leaflet pairs
const f = (n: number) => n.toFixed(1);

/** The frond as SVG paths. open 0..1 spreads the leaflets, bend curves the stem, size scales it. */
function frond(open: number, bend: number, size: number) {
  // stem: from the tip (0,0) down to the right, curved by the movement
  const L = 36 * size, a0 = 0.86, at = (t: number) => { const a = a0 + bend * t * t, x = Math.cos(a) * L * t, y = Math.sin(a) * L * t; return [x, y, a + bend * t] as const; };
  let deep = '', light = '', rib = 'M0 0';
  for (let i = 0; i <= N; i++) {
    const t = i / N, [x, y, a] = at(t);
    if (i) rib += `L${f(x)} ${f(y)}`;
    if (!i || i === N) continue;
    const reach = (5 + 13 * Math.sin(Math.PI * Math.min(1, t * 1.05)) ** 0.8) * size * (0.8 + open * 0.38);
    for (const s of [-1, 1]) {
      // never longer than the distance to the tip, so the tip stays the exact pointing spot
      const len = Math.min(reach, (t * L * 0.92) / Math.max(0.35, Math.cos(0.5 + open * 0.62 + t * 0.22)));
      const la = a + Math.PI + s * (0.5 + open * 0.62 + t * 0.22) + bend * 0.5; // leaflets point towards the tip, then open outwards
      const ex = x + Math.cos(la) * len, ey = y + Math.sin(la) * len, w = 2.1 * size, nx = -Math.sin(la) * w, ny = Math.cos(la) * w, mx = (x + ex) / 2, my = (y + ey) / 2;
      const leaf = `M${f(x)} ${f(y)}Q${f(mx + nx)} ${f(my + ny)} ${f(ex)} ${f(ey)}Q${f(mx - nx)} ${f(my - ny)} ${f(x)} ${f(y)}Z`;
      if (s < 0) light += leaf; else deep += leaf;
    }
  }
  const [bx, by, ba] = at(1);
  rib += `L${f(bx + Math.cos(ba) * 6 * size)} ${f(by + Math.sin(ba) * 6 * size)}`;
  // a slim leaf forms the point itself
  const [tx, ty] = at(0.2), k = 1.9 * size, tipLeaf = `M0 0Q${f(tx * 0.5 + k)} ${f(ty * 0.5 - k)} ${f(tx)} ${f(ty)}Q${f(tx * 0.5 - k)} ${f(ty * 0.5 + k)} 0 0Z`;
  return { deep: deep + tipLeaf, light, rib };
}

export function palmCursor(): () => void {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};
  const style = document.createElement('style');
  style.textContent = CSS;
  const el = document.createElement('div');
  el.className = 'palm';
  el.setAttribute('aria-hidden', 'true');
  el.innerHTML = '<svg viewBox="-60 -60 120 120"><path class="halo"/><path class="deep"/><path class="light"/><path class="rib"/></svg><span class="palm-word"></span>';
  document.head.append(style);
  document.body.append(el);
  const [halo, deep, light, rib] = Array.from(el.querySelectorAll('path'));
  const word = el.querySelector('span')!;
  const root = document.documentElement;

  let x = 0, y = 0, px = 0, py = 0, bend = 0, vb = 0, open = 0, vo = 0, wantOpen = 0, size = 1, wantSize = 1, press = 0;
  let raf = 0, last = 0, lastMove = 0, started = false, bits = 0;

  const frame = (t: number) => {
    const dt = Math.min(0.034, (t - last) / 1000 || 0.016);
    last = t;
    // the stem is a spring: movement pushes it, then it swings back and settles
    const push = Math.max(-1.1, Math.min(1.1, ((x - px) * 0.7 - (y - py) * 0.5) * 0.022 * (0.016 / dt)));
    px = x; py = y;
    const breeze = Math.sin(t / 620) * 0.05 + Math.sin(t / 270) * 0.018;
    vb += ((push + breeze - bend) * 130 - vb * 11) * dt; bend += vb * dt;
    vo += ((wantOpen - press * 0.8 - open) * 210 - vo * 17) * dt; open += vo * dt;
    size += (wantSize - press * 0.14 - size) * Math.min(1, dt * 14);
    const d = frond(open, bend, size);
    halo.setAttribute('d', d.deep + d.light); deep.setAttribute('d', d.deep); light.setAttribute('d', d.light); rib.setAttribute('d', d.rib);
    el.style.transform = `translate3d(${x}px,${y}px,0)`;
    raf = t - lastMove < 2600 || Math.abs(vo) > 0.02 ? requestAnimationFrame(frame) : 0; // rests while the reader reads
  };
  const wake = () => { lastMove = performance.now(); if (!raf) { last = lastMove; raf = requestAnimationFrame(frame); } };

  const bit = (from: number) => {
    if (bits > 14) return;
    bits++;
    const b = document.createElement('div'), turn = Math.random() * 360, dx = Math.cos(from) * (22 + Math.random() * 26), dy = Math.sin(from) * (18 + Math.random() * 18);
    b.className = 'palm-bit';
    b.setAttribute('aria-hidden', 'true');
    b.style.left = `${x}px`; b.style.top = `${y}px`;
    b.innerHTML = `<svg viewBox="-10 -10 20 20"><path d="M0 9Q4.5 0 0 -9Q-4.5 0 0 9Z" fill="${Math.random() < 0.5 ? '#1F7A45' : '#5DB46A'}" stroke="#fff" stroke-width=".8"/></svg>`;
    document.body.append(b);
    const a = b.animate([
      { transform: `translate(0,0) rotate(${turn}deg) scale(.2)`, opacity: 1 },
      { transform: `translate(${dx}px,${dy}px) rotate(${turn + 120}deg) scale(1)`, opacity: 1, offset: 0.35, easing: 'ease-in' },
      { transform: `translate(${dx * 1.3 + 10}px,${dy + 70}px) rotate(${turn + 330}deg) scale(.8)`, opacity: 0 },
    ], { duration: 1200 + Math.random() * 500, easing: 'cubic-bezier(.1,.7,.3,1)' });
    a.onfinish = a.oncancel = () => { b.remove(); bits--; };
  };

  const look = (t: Element) => {
    const typing = !!t.closest?.('input:not([type=checkbox]):not([type=range]), textarea');
    const view = typing ? null : t.closest?.('[data-cursor], .cursor-zoom-in');
    const link = !!t.closest?.('a, button, [role=button], label, select, summary');
    el.classList.toggle('on', !typing && t.tagName !== 'IFRAME');
    el.classList.toggle('view', !!view);
    if (view) { const label = view.getAttribute('data-cursor') || 'View'; if (word.textContent !== label) word.textContent = label; }
    wantOpen = view ? 0.25 : link ? 1 : 0;
    wantSize = view ? 0.72 : link ? 1.16 : 1;
    wake();
  };
  const move = (e: PointerEvent) => {
    if (e.pointerType === 'touch') return;
    x = e.clientX; y = e.clientY;
    if (!started) { started = true; px = x; py = y; root.classList.add('palm-cursor'); }
    look(e.target as Element);
  };
  // the page can move under a still mouse
  let waiting = 0;
  const scrolled = () => { if (!started || waiting || !el.classList.contains('on')) return; waiting = window.setTimeout(() => { waiting = 0; const t = document.elementFromPoint(x, y); if (t) look(t); }, 90); };
  const down = (e: PointerEvent) => { if (e.pointerType === 'touch') return; press = 1; for (let i = 0; i < 6; i++) bit((i / 6) * Math.PI * 2 + Math.random() * 0.6); wake(); };
  const up = () => { press = 0; wake(); };
  const out = (e: PointerEvent) => { if (!e.relatedTarget) el.classList.remove('on'); };

  window.addEventListener('pointermove', move, { passive: true });
  window.addEventListener('pointerdown', down, { passive: true });
  window.addEventListener('pointerup', up, { passive: true });
  window.addEventListener('scroll', scrolled, { passive: true });
  document.addEventListener('pointerout', out);
  return () => {
    cancelAnimationFrame(raf);
    clearTimeout(waiting);
    window.removeEventListener('scroll', scrolled);
    window.removeEventListener('pointermove', move);
    window.removeEventListener('pointerdown', down);
    window.removeEventListener('pointerup', up);
    document.removeEventListener('pointerout', out);
    root.classList.remove('palm-cursor');
    el.remove(); style.remove();
  };
}
