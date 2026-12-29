import React from 'react';
import { CountUp } from './motion';
import SiteSection from './SiteSection';

// From the Sept 2026 firm profile. The team size is deliberately not shown.
const numbers = [
  { v: '350+', l: 'Architecture, interior & landscape projects since 2008' },
  { v: '214', l: 'Projects since 2017, 92% with landscape scope' },
  { v: '3', l: 'Disciplines in one studio: landscape, architecture, interiors' },
];

const NumbersBand: React.FC = () => (
  <section className="px-6 md:px-12 pt-10 md:pt-12 bg-white w-full">
    <div className="max-w-7xl mx-auto -mr-6 md:mr-auto">
      <SiteSection />
    </div>
    <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-8 border-b border-brand-grey/10 py-8">
      {numbers.map(n => (
        <div key={n.v}>
          <CountUp value={n.v} className="font-serif text-3xl md:text-4xl text-brand-red" />
          <p className="mt-1 text-sm font-sans text-brand-grey font-light leading-relaxed">{n.l}</p>
        </div>
      ))}
    </div>
  </section>
);

export default NumbersBand;
