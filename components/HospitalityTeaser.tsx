import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Pic, Rise, Uncover } from './motion';

interface Props {
  id: string;
  onOpen: () => void;
}

const tiles = [
  { img: '/images/projects/anantara-jewel-bagh-05.webp', label: 'Anantara Jewel Bagh, Jaipur' },
  { img: '/images/projects/nowal-naturecare-02.webp', label: 'Nowal NatureCare Resort, Badhal' },
  { img: '/images/projects/pushkar.webp', label: 'Sand Dunes Resort, Pushkar (ongoing)' },
];

const HospitalityTeaser: React.FC<Props> = ({ id, onOpen }) => (
  <section id={id} className="py-12 md:py-16 px-6 md:px-12 bg-[#F4F1EC] w-full">
    <div className="max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <span className="kicker-line h-[1px] w-8 bg-brand-red"></span>
            <span className="text-brand-red font-sans text-xs uppercase tracking-wide font-medium">Hospitality & Resorts</span>
          </div>
          <Rise as="h2" className="text-3xl md:text-4xl font-serif text-[#1A1A1A] leading-tight max-w-2xl">Palace hotels, resorts and wellness retreats across Rajasthan.</Rise>
        </div>
        <button onClick={onOpen} className="self-start md:self-auto inline-flex items-center gap-2 px-6 py-3 bg-[#1A1A1A] text-white text-xs uppercase tracking-widest hover:bg-brand-red transition-colors">
          Hospitality portfolio <ArrowRight size={14} />
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
        {tiles.map((t, i) => (
          <button key={t.img} onClick={onOpen} className="group text-left">
            <div className="relative overflow-hidden rounded-sm aspect-[4/3] bg-brand-grey/5">
              <Uncover delay={i * 120}><Pic src={t.img} alt={t.label} sizes="(min-width: 768px) 33vw, 72vw" className="absolute inset-0 w-full h-full object-cover transition-transform duration-[900ms] group-hover:scale-105" /></Uncover>
            </div>
            <p className="mt-2 font-sans text-xs text-brand-grey">{t.label}</p>
          </button>
        ))}
      </div>
    </div>
  </section>
);

export default HospitalityTeaser;
