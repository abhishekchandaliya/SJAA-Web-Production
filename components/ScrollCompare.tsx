import React, { useEffect, useRef, useState } from 'react';
import { Pic, reducedMotion } from './motion';

/** 0 to 1 as the reader scrolls through a tall section. */
function useScrollProgress<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [p, setP] = useState(0);
  useEffect(() => {
    let raf = 0;
    const read = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const run = r.height - window.innerHeight;
      const raw = run > 0 ? -r.top / run : 0;
      // hold a little at both ends so each state can be seen
      setP(Math.min(1, Math.max(0, (raw - 0.12) / 0.7)));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(read); };
    read();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); };
  }, []);
  return { ref, p };
}

interface Shot { src: string; alt: string }

// The small red label used above every section heading of the site
const Kicker: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="flex items-center gap-3 mb-2">
    <span className="kicker-line h-[1px] w-8 bg-brand-red"></span>
    <span className="text-brand-red font-sans text-xs uppercase tracking-wide font-medium">{children}</span>
  </div>
);

/** Full-screen photograph that turns from day to night as you scroll. Both photographs are from the same spot. */
export const DayToNight: React.FC<{ day: Shot; night: Shot; label: string; title: string; text: string; action: string; onAction: () => void }> = ({ day, night, label, title, text, action, onAction }) => {
  const { ref, p } = useScrollProgress<HTMLElement>();
  const still = reducedMotion();
  return (
    <section ref={ref} className="relative w-full bg-[#1A1A1A]" style={{ height: still ? '100vh' : '230vh' }}>
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <Pic src={day.src} alt={day.alt} className="absolute inset-0 w-full h-full object-cover" style={{ objectPosition: '62% 50%' }} />
        <Pic src={night.src} alt={night.alt} className="absolute inset-0 w-full h-full object-cover" style={{ objectPosition: '62% 50%', opacity: still ? 1 : p }} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 px-6 md:px-12 pb-16">
          <div className="max-w-7xl mx-auto">
            <Kicker>{label}</Kicker>
            <h2 className="text-3xl md:text-4xl font-serif text-white leading-tight">{title}</h2>
            <p className="text-sm md:text-base font-sans text-white/70 mt-3 font-light leading-relaxed max-w-2xl">{text}</p>
            <button onClick={onAction} className="mt-6 px-6 py-3 border border-white text-white text-xs uppercase tracking-widest hover:bg-white hover:text-[#1A1A1A] transition-colors">{action}</button>
          </div>
        </div>
      </div>
    </section>
  );
};

/** The drawing is wiped away to show the finished view as you scroll. Shown whole, never cropped. */
export const DrawingToPlace: React.FC<{ drawing: Shot; view: Shot; label: string; title: string; text: string }> = ({ drawing, view, label, title, text }) => {
  const { ref, p } = useScrollProgress<HTMLElement>();
  const still = reducedMotion();
  const cut = still ? 100 : p * 100;
  return (
    <section ref={ref} className="relative w-full bg-[#1A1A1A]" style={{ height: still ? 'auto' : '230vh' }}>
      <div className={`${still ? '' : 'sticky top-0 h-screen'} w-full flex flex-col justify-center px-6 md:px-12 py-10`}>
        <div className="max-w-7xl mx-auto w-full">
          <Kicker>{label}</Kicker>
          <h2 className="text-3xl md:text-4xl font-serif text-white leading-tight">{title}</h2>
          <p className="text-sm md:text-base font-sans text-white/70 mt-3 font-light leading-relaxed">{text}</p>
          <div className="relative mt-6 overflow-hidden rounded-sm bg-white" style={{ aspectRatio: '1848 / 1071', maxWidth: 'calc((100vh - 16rem) * 1.7255)' }}>
            <Pic src={drawing.src} alt={drawing.alt} className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - cut}% 0 0)` }}>
              <Pic src={view.src} alt={view.alt} className="absolute inset-0 w-full h-full object-cover" />
            </div>
            {cut > 0 && cut < 100 && <span className="absolute inset-y-0 w-[2px] bg-brand-red" style={{ left: `${cut}%` }} />}
          </div>
        </div>
      </div>
    </section>
  );
};
