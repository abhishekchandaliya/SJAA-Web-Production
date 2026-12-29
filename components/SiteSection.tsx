import React, { useEffect, useRef } from 'react';
import { reducedMotion } from './motion';

// A drawn site section: gateway, court, water, pavilion and planting standing on one ground line.
// It draws itself as the reader scrolls. On phones the same drawing slides past, like walking along it.
const W = 1280;
const G = 128; // ground level

const tree = (x: number, h: number, r: number) =>
  `M${x} ${G}V${G - h + r}M${x} ${G - h * 0.55}l${-r * 0.5} ${-r * 0.55}M${x} ${G - h * 0.62}l${r * 0.5} ${-r * 0.6}` +
  `M${x - r} ${G - h + r * 0.9}a${r * 0.55} ${r * 0.55} 0 0 1 ${r * 0.35} ${-r * 0.95}a${r * 0.6} ${r * 0.6} 0 0 1 ${r * 1.15} ${-r * 0.1}a${r * 0.55} ${r * 0.55} 0 0 1 ${r * 0.5} ${r * 1.05}a${r * 0.5} ${r * 0.5} 0 0 1 ${-r * 0.7} ${r * 0.55}h${-r * 0.7}a${r * 0.5} ${r * 0.5} 0 0 1 ${-r * 0.6} ${-r * 0.55}Z`;
const palm = (x: number, h: number) => {
  const t = G - h;
  return `M${x - 2} ${G}Q${x + 2} ${G - h / 2} ${x} ${t}M${x} ${t}q-12 -9 -24 2M${x} ${t}q-9 -15 -19 -12M${x} ${t}q0 -14 -4 -18M${x} ${t}q12 -9 24 2M${x} ${t}q9 -15 19 -12M${x} ${t}q2 -12 7 -17`;
};
const cypress = (x: number, h: number) => `M${x} ${G}V${G - 8}M${x} ${G - h}C${x + 9} ${G - h * 0.5} ${x + 7} ${G - 8} ${x} ${G - 8}C${x - 7} ${G - 8} ${x - 9} ${G - h * 0.5} ${x} ${G - h}Z`;
const person = (x: number, h = 16) => `M${x} ${G - h}m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0M${x} ${G - h + 2.5}V${G - 6}M${x} ${G - 6}l-2.5 6M${x} ${G - 6}l2.5 6`;
const shrubs = (x: number, n: number) => Array.from({ length: n }, (_, i) => `M${x + i * 11} ${G}a5.5 6 0 0 1 11 0`).join('');

const lines = [
  // ground with a sunken court and a pool
  `M0 ${G}H338V${G + 7}H352V${G + 14}H470V${G + 7}H484V${G}H700V${G + 10}H900V${G}H${W}`,
  palm(38, 74) + tree(96, 62, 22) + shrubs(122, 5),
  // gateway with a cusped arch
  `M196 ${G}V62H300V${G}M196 70H300M190 62H306V56H190ZM224 ${G}V94Q224 86 230 84Q232 76 240 76Q244 70 248 68Q252 70 256 76Q264 76 266 84Q272 86 272 94V${G}` +
  `M202 56V48M294 56V48M196 48q6 -12 12 0ZM288 48q6 -12 12 0Z`,
  person(320) + person(329, 13),
  tree(411, 84, 28).replace(new RegExp(`M411 ${G}`), `M411 ${G + 14}`),
  shrubs(486, 4) + cypress(546, 66) + cypress(566, 72) + cypress(586, 66) + tree(646, 70, 26),
  // reflection pavilion on the water
  `M744 ${G}V80M762 ${G}V80M838 ${G}V80M856 ${G}V80M736 80H864V74H736ZM762 100Q766 88 774 86Q800 72 826 86Q834 88 838 100M770 74Q774 48 800 44Q826 48 830 74M800 44V36M740 74q8 -14 16 0M844 74q8 -14 16 0`,
  `M706 ${G + 2}H894`,
  `M716 ${G + 6}h26M756 ${G + 6}h60M834 ${G + 6}h40`,
  person(918) + tree(968, 58, 20) + palm(1016, 82) + shrubs(1034, 6),
  `M1112 ${G}V88H1204V${G}M1104 88H1212M1120 88V80H1196V88M1128 ${G}V100H1150V${G}M1164 ${G}V100H1190V${G}`,
  tree(1240, 66, 22) + person(1096),
];

const SiteSection: React.FC = () => {
  const box = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = box.current, slide = inner.current;
    if (!el || !slide) return;
    const paths: SVGPathElement[] = Array.from(el.querySelectorAll("path"));
    if (reducedMotion()) { paths.forEach(p => { p.style.strokeDashoffset = '0'; }); return; }
    let raf = 0, most = 0;
    const read = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const through = (vh - r.top) / (vh + r.height); // 0 entering, 1 gone
      const drawn = Math.min(1, Math.max(0, (vh - r.top - 20) / (vh * 0.5)));
      if (drawn > most) {
        most = drawn;
        paths.forEach((p, i) => {
          const from = i === 0 ? 0 : 0.1 + (i / paths.length) * 0.5;
          const k = Math.min(1, Math.max(0, (most - from) / 0.4));
          p.style.strokeDashoffset = String(1 - k);
        });
      }
      const spare = slide.scrollWidth - el.clientWidth;
      if (spare > 0) slide.style.transform = `translate3d(${-spare * Math.min(1, Math.max(0, (through - 0.1) / 0.8))}px,0,0)`;
      else slide.style.transform = '';
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(read); };
    read();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', on); window.removeEventListener('resize', on); };
  }, []);
  return (
    <div ref={box} className="w-full overflow-hidden" aria-hidden="true">
      <div ref={inner} className="site-section" >
        <svg viewBox={`0 0 ${W} ${G + 20}`} className="block w-full h-auto">
          {lines.map((d, i) => <path key={i} d={d} pathLength={1} className={i === 0 ? 'ss-ground' : i === 7 || i === 8 ? 'ss-water' : ''} />)}
        </svg>
      </div>
    </div>
  );
};

export default SiteSection;
