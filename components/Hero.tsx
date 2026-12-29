import React, { useState, useEffect, useRef, useCallback } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { heroSlides } from '../data/hero';
import { findProject, Project } from '../data/projects';
import { Pic, Rise, reducedMotion } from './motion';

interface HeroProps {
  id: string;
  onSeeWork: () => void;
  onDiscuss: () => void;
  onOpenProject: (p: Project) => void;
}

const SLIDE_MS = 6500;

const Marks: React.FC<{ current: number; go: (i: number) => void }> = ({ current, go }) => (
  <div className="flex gap-2">
    {heroSlides.map((s, i) => (
      <button key={s.image} onClick={() => go(i)} className="group flex-1 py-3" aria-label={`Slide ${i + 1}: ${s.aspect}`} aria-current={i === current}>
        <span className="block h-[2px] bg-white/35 group-hover:bg-white/60 transition-colors overflow-hidden">
          {i === current && <span key={current} className="hero-bar block h-full bg-white" style={{ '--t': `${SLIDE_MS}ms` } as React.CSSProperties} />}
        </span>
      </button>
    ))}
  </div>
);

const Hero: React.FC<HeroProps> = ({ id, onSeeWork, onDiscuss, onOpenProject }) => {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(reducedMotion);
  const [seen, setSeen] = useState<number[]>([0]);
  const touchX = useRef<number | null>(null);
  const count = heroSlides.length;

  const go = useCallback((i: number) => setCurrent((i + count) % count), [count]);

  useEffect(() => {
    if (paused) return;
    const timer = window.setTimeout(() => go(current + 1), SLIDE_MS);
    return () => clearTimeout(timer);
  }, [current, paused, go]);

  // Load only the slide being shown and the one after it
  useEffect(() => {
    const load = () => setSeen(s => Array.from(new Set([...s, current, (current + 1) % count])));
    const t = window.setTimeout(load, current === 0 ? 1500 : 0);
    return () => clearTimeout(t);
  }, [current, count]);

  const slide = heroSlides[current];
  const project = findProject(slide.project);

  // Small on purpose: the picture is the message. On phones the words sit under the picture, not on it.
  const caption = (
    <button
      key={current}
      onClick={() => project && onOpenProject(project)}
      className="hero-caption group text-left min-w-0"
      aria-label={`Open project ${project?.title}`}
    >
      <span className="block font-sans text-xs text-white/80">{slide.aspect}</span>
      <span className="flex items-center gap-2 font-serif text-base md:text-lg text-white">
        {project?.title}
        <ArrowRight size={16} strokeWidth={1.5} className="group-hover:translate-x-1 transition-transform" />
      </span>
    </button>
  );

  return (
    <section id={id} className={`relative w-full h-[100svh] min-h-[560px] md:min-h-0 -mt-24 flex flex-col md:block bg-white md:bg-[#1A1A1A] ${paused ? 'hero-paused' : ''}`}>
      <div
        className="relative flex-1 min-h-0 md:absolute md:inset-0 overflow-hidden bg-[#1A1A1A]"
        onTouchStart={e => { touchX.current = e.touches[0].clientX; }}
        onTouchEnd={e => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          touchX.current = null;
          if (Math.abs(dx) > 50) go(current + (dx < 0 ? 1 : -1));
        }}
      >
        {heroSlides.map((s, i) => (
          <div
            key={s.image}
            aria-hidden={i !== current}
            className={`absolute inset-0 z-0 transition-opacity duration-[1600ms] ease-in-out ${i === current ? 'opacity-100' : 'opacity-0'}`}
          >
            {(seen.includes(i) || i === current) && (
              <Pic
                src={s.image}
                alt={i === current ? `${s.aspect}, ${findProject(s.project)?.title || 'SJAA'}` : ''}
                loading="eager"
                sizes="100vw"
                fetchPriority={i === 0 ? 'high' : 'auto'}
                style={{ objectPosition: s.focus, '--hx': i % 2 ? '-0.8%' : '0.8%' } as React.CSSProperties}
                className={`w-full h-full object-cover ${i === current ? 'hero-drift' : ''}`}
              />
            )}
          </div>
        ))}
        {/* Shade only where words need it: behind the menu and along the foot */}
        <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-black/45 to-transparent pointer-events-none" />
        <div className="absolute inset-x-0 bottom-0 h-28 md:h-64 bg-gradient-to-t from-black/60 md:from-black/75 to-transparent pointer-events-none" />

        {/* Phone: project name and slide marks on the foot of the picture */}
        <div className="md:hidden absolute inset-x-0 bottom-0 z-10 px-6 pb-3">
          <div className="flex items-end justify-between gap-6">
            {caption}
            <button onClick={() => setPaused(p => !p)} className="p-2 -mr-2 text-white/80" aria-label={paused ? 'Play slides' : 'Pause slides'}>
              {paused ? <Play size={18} strokeWidth={1.5} /> : <Pause size={18} strokeWidth={1.5} />}
            </button>
          </div>
          <Marks current={current} go={go} />
        </div>
      </div>

      {/* Phone: the words, on their own ground */}
      <div className="md:hidden shrink-0 px-6 pt-5 pb-6 bg-white">
        <h1 className="font-serif text-2xl leading-snug text-[#1A1A1A]">
          <Rise as="span">Landscape and architecture,</Rise>
          <Rise as="span" delay={120}>designed as one.</Rise>
        </h1>
        <p className="mt-2 font-sans font-light text-sm leading-relaxed text-brand-grey">Hotels, resorts, townships and private estates. Jaipur, since 2008.</p>
        <div className="mt-4 grid grid-cols-2 gap-3">
          <button onClick={onSeeWork} className="py-3 bg-[#1A1A1A] text-white text-[11px] uppercase tracking-widest">See our work</button>
          <button onClick={onDiscuss} className="py-3 border border-[#1A1A1A]/30 text-[#1A1A1A] text-[11px] uppercase tracking-widest">Talk to us</button>
        </div>
      </div>

      {/* Laptop: one quiet line along the foot of the picture */}
      <div className="hidden md:block absolute inset-x-0 bottom-0 z-10 pointer-events-none">
        <div className="max-w-[86rem] mx-auto px-12 pb-8 text-white">
          <div className="flex items-end justify-between gap-10">
            <div className="min-w-0">
              <h1 className="font-serif text-2xl lg:text-3xl leading-snug">
                <Rise as="span">Landscape and architecture, designed as one.</Rise>
              </h1>
              <p className="mt-1 font-sans font-light text-sm text-white/85">Hotels, resorts, townships and private estates, shaped by one studio in Jaipur since 2008.</p>
            </div>
            <div className="flex shrink-0 gap-3 pointer-events-auto">
              <button onClick={onSeeWork} className="px-5 py-2.5 bg-white text-[#1A1A1A] text-[11px] uppercase tracking-widest hover:bg-brand-red hover:text-white transition-colors">See our work</button>
              <button onClick={onDiscuss} className="px-5 py-2.5 border border-white/80 text-white text-[11px] uppercase tracking-widest hover:bg-white hover:text-[#1A1A1A] transition-colors">Discuss your project</button>
            </div>
          </div>
          <div className="mt-5 flex items-center gap-8 pointer-events-auto">
            <div className="w-72 shrink-0">{caption}</div>
            <div className="flex-1"><Marks current={current} go={go} /></div>
            <div className="flex items-center gap-1 shrink-0">
              <button onClick={() => go(current - 1)} className="p-2 text-white/80 hover:text-white transition-colors" aria-label="Previous slide"><ChevronLeft size={22} strokeWidth={1.5} /></button>
              <button onClick={() => setPaused(p => !p)} className="p-2 text-white/80 hover:text-white transition-colors" aria-label={paused ? 'Play slides' : 'Pause slides'}>
                {paused ? <Play size={18} strokeWidth={1.5} /> : <Pause size={18} strokeWidth={1.5} />}
              </button>
              <button onClick={() => go(current + 1)} className="p-2 text-white/80 hover:text-white transition-colors" aria-label="Next slide"><ChevronRight size={22} strokeWidth={1.5} /></button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
