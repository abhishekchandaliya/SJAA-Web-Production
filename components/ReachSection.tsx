import React, { useEffect, useRef, useState } from 'react';
import map from '../data/reach-map.json';
import { groups, home, places, Place } from '../data/reach';
import { Rise, reducedMotion, useInView } from './motion';

type View = 'world' | 'india' | 'raj';
const xy = (lat: number, lon: number): [number, number] => [lon * 10, -lat * 10 * map.k];
// x, y, width, height of what the map shows (wide screens / phones)
const VIEWS: Record<View, { wide: number[]; tall: number[] }> = {
  world: { wide: [-190, -665, 1260, 880], tall: [-110, -735, 1170, 990] },
  india: { wide: [560, -425, 520, 363], tall: [655, -425, 340, 363] },
  raj: { wide: [674, -337, 129, 90], tall: [686, -336, 104, 88] },
};
const H = xy(home.lat, home.lon);
const arc = (p: Place) => {
  const [x, y] = xy(p.lat, p.lon), dx = x - H[0], dy = y - H[1], d = Math.hypot(dx, dy);
  const lift = p.scope === 'world' ? 0.22 : 0.14;
  return `M${H[0]} ${H[1]}Q${H[0] + dx / 2 + (dy / d) * d * lift * (dx < 0 ? 1 : -1)} ${H[1] + dy / 2 - Math.abs(dx / d) * d * lift} ${x} ${y}`;
};

const ReachSection: React.FC<{ id: string }> = ({ id }) => {
  const [view, setView] = useState<View>('world');
  const [on, setOn] = useState<string | null>(null);
  const [touched, setTouched] = useState(false);
  const svg = useRef<SVGSVGElement>(null);
  const now = useRef<number[]>(VIEWS.world.wide);
  const { ref, inView } = useInView<HTMLDivElement>(0.3);
  const [unit, setUnit] = useState(1); // map units per screen pixel, so text and points keep their size

  // The map glides from one view to the next
  useEffect(() => {
    const el = svg.current;
    if (!el) return;
    let raf = 0;
    const to = () => VIEWS[view][el.clientWidth < 640 ? 'tall' : 'wide'];
    const put = (v: number[]) => { now.current = v; el.setAttribute('viewBox', v.join(' ')); setUnit(v[2] / Math.max(1, el.clientWidth)); };
    const from = now.current, t0 = performance.now(), end = to();
    const step = (t: number) => {
      const k = Math.min(1, (t - t0) / 1100), e = k < 0.5 ? 4 * k ** 3 : 1 - (-2 * k + 2) ** 3 / 2;
      const w = Math.exp(Math.log(from[2]) + (Math.log(end[2]) - Math.log(from[2])) * e), g = Math.abs(end[2] - from[2]) < 1 ? e : (w - from[2]) / (end[2] - from[2]);
      put(from.map((a, i) => a + (end[i] - a) * g));
      if (k < 1) raf = requestAnimationFrame(step);
    };
    if (reducedMotion() || !inView) put(end); else raf = requestAnimationFrame(step);
    const settle = window.setTimeout(() => put(to()), 1300);
    const size = () => put(to());
    window.addEventListener('resize', size);
    return () => { cancelAnimationFrame(raf); clearTimeout(settle); window.removeEventListener('resize', size); };
  }, [view, inView]);

  const show = (p: Place) => { setTouched(true); setView(p.scope); setOn(p.name); };
  const shown = places.filter(p => view === 'world' ? p.scope === 'world' : view === 'india' ? p.scope !== 'raj' && p.lon > 60 : p.scope === 'raj');

  return (
    <section id={id} className="py-12 md:py-16 px-6 md:px-12 bg-white w-full">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-3 mb-2">
          <span className="kicker-line h-[1px] w-8 bg-brand-red"></span>
          <span className="text-brand-red font-sans text-xs uppercase tracking-wide font-medium">Our Reach</span>
        </div>
        <Rise as="h2" className="text-3xl md:text-4xl font-serif text-[#1A1A1A] leading-tight">From Jaipur, Across India and Abroad</Rise>

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
          <div ref={ref} className="lg:col-span-8 min-w-0">
            <div role="group" aria-label="Map view" className="flex gap-x-5 border-b border-brand-grey/10">
              {([['world', 'World'], ['india', 'India'], ['raj', 'Rajasthan']] as [View, string][]).map(([k, t]) => (
                <button key={k} aria-pressed={view === k} onClick={() => { setTouched(true); setView(k); setOn(null); }} className={`relative text-xs md:text-sm font-sans py-2.5 px-1 transition-colors duration-300 ${view === k ? 'text-[#1A1A1A] font-medium' : 'text-brand-grey/60 hover:text-[#1A1A1A] font-light'}`}>
                  {t}
                  <span className={`absolute bottom-[-1px] left-0 h-[2px] bg-brand-red transition-all duration-300 ${view === k ? 'w-full' : 'w-0'}`}></span>
                </button>
              ))}
            </div>
            <svg ref={svg} viewBox={VIEWS.world.wide.join(' ')} className={`reach-map block w-full aspect-[1040/880] sm:aspect-[1260/880] ${inView ? 'is-in' : ''}`} role="img" aria-label="Map of SJAA projects: Jaipur and Rajasthan, other parts of India, Nepal, Zambia and London">
              <path d={map.world} className="reach-land" strokeWidth={5.4} style={{ opacity: view === 'raj' ? 0 : 1 }} />
              <path d={map.india} className="reach-india" strokeWidth={3.2} style={{ opacity: view === 'raj' ? 0 : 1 }} />
              <path d={map.raj} className="reach-india" strokeWidth={0.75} style={{ opacity: view === 'raj' ? 1 : 0 }} />
              {view === 'raj' && [100, 200, 300].map(km => (
                <g key={km}>
                  <circle cx={H[0]} cy={H[1]} r={(km / 111.3) * 10 * map.k} className="reach-ring" strokeWidth={unit} strokeDasharray={`${3 * unit} ${4 * unit}`} />
                  <text x={H[0]} y={H[1] + (km / 111.3) * 10 * map.k - 4 * unit} textAnchor="middle" fontSize={10 * unit} className="reach-km">{km} km</text>
                </g>
              ))}
              {shown.map((p, i) => {
                const [x, y] = xy(p.lat, p.lon), hot = on === p.name, side = p.label || 'r', d = (side === 'l' ? -9 : side === 't' ? -6 : 9) * unit, up = side === 't' ? -26 * unit : 0;
                return (
                  <g key={`${view}-${p.name}`} className="reach-place" style={{ '--d': `${(touched ? 500 : 300) + i * 130}ms` } as React.CSSProperties} onPointerEnter={() => setOn(p.name)} onPointerLeave={() => setOn(null)}>
                    <path d={arc(p)} pathLength={1} className={`reach-arc ${hot ? 'hot' : ''}`} strokeWidth={(hot ? 2 : 1.2) * unit} />
                    <g className="reach-point">
                      <circle cx={x} cy={y} r={14 * unit} fill="transparent" />
                      <circle cx={x} cy={y} r={(hot ? 6 : 4.2) * unit} className="reach-dot" strokeWidth={1.6 * unit} />
                      <text x={x + d} y={y + 4 * unit + up} textAnchor={side === 'l' ? 'end' : 'start'} fontSize={12.5 * unit} strokeWidth={4 * unit} className="reach-name">{p.name}</text>
                      {p.stage && <text x={x + d} y={y + 18 * unit + up} textAnchor={side === 'l' ? 'end' : 'start'} fontSize={10.5 * unit} strokeWidth={3.5 * unit} className="reach-stage">{p.stage}</text>}
                    </g>
                  </g>
                );
              })}
              <circle cx={H[0]} cy={H[1]} r={6 * unit} className="reach-pulse" style={{ transformOrigin: `${H[0]}px ${H[1]}px` }} />
              <circle cx={H[0]} cy={H[1]} r={5.5 * unit} className="reach-home" strokeWidth={1.6 * unit} />
              <text x={H[0] + (view === 'raj' ? 10 : -10) * unit} y={H[1] + (view === 'raj' ? 15 : -7) * unit} textAnchor={view === 'raj' ? 'start' : 'end'} fontSize={13.5 * unit} strokeWidth={4 * unit} className="reach-name reach-homename">Jaipur</text>
            </svg>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-4">
            {groups.map(g => (
              <div key={g.key} className={`p-5 border rounded-sm bg-white transition-all duration-500 ${touched && view === g.key ? 'border-brand-red/40' : 'border-brand-grey/10'}`}>
                <h3 className="text-lg font-serif text-[#1A1A1A] mb-1">{g.title}</h3>
                <p className="text-sm font-sans text-brand-grey font-light leading-relaxed">{g.text}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {(g.key === 'raj' ? [{ ...home, scope: 'raj' } as Place] : []).concat(places.filter(p => p.scope === g.key)).map(p => (
                    <button key={p.name} onClick={() => show(p)} onPointerEnter={e => { if (e.pointerType === 'mouse' && view === p.scope) setOn(p.name); }} className={`min-h-[36px] px-3 border text-xs font-sans transition-colors ${on === p.name ? 'border-brand-red text-brand-red' : 'border-brand-grey/15 text-brand-grey hover:border-brand-red hover:text-brand-red'}`}>
                      {p.full || p.name}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReachSection;
