import React, { useEffect } from 'react';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import { projects, findProject, Project } from '../data/projects';
import { CountUp, Pic, Rise, Uncover } from './motion';
import { captionOf, fetchEarly, MAIN_SIZES } from './picture';
import { DrawingToPlace } from './ScrollCompare';

interface Props {
  onOpenProject: (p: Project) => void;
  onBack: () => void;
}

const WHATSAPP = '919314622669';

const numbers = [
  { value: '350+', label: 'Architecture, interior & landscape projects since 2008' },
  { value: '200+', label: 'Landscape commissions since 2017' },
  { value: '25+', label: 'Zones designed for a single resort proposal' },
];

const offer = [
  { title: 'Arrival & ceremony', text: 'Gateways, arrival courts, porte-cochères and baraat routes that set the tone in the first minute.' },
  { title: 'Event & wedding lawns', text: 'Lawns, courts and terraces planned for gatherings of every size, with service, lighting and drop-offs resolved.' },
  { title: 'Pools, spa & wellness', text: 'Pool decks, rooftop podiums, yoga lawns, therapy and healing gardens.' },
  { title: 'Water & reflection', text: 'Still-water pavilions, stepwells, fountains and cascades that cool the air and double the architecture.' },
  { title: 'Heritage craft', text: 'Chhatris, jalis, baradaris and stone inlay detailed with Rajasthan\'s karigars, and supervised on site.' },
  { title: 'Planting & microclimate', text: 'Native and adapted planting, shade before lawn, seasonal colour and landscapes that are easy to maintain.' },
];

const process = [
  'Understanding the Brand & Site',
  'Research & Precedents',
  'Destination Strategy',
  'Master Plan',
  'Zone Design & Detailing',
  'Construction Drawings',
  'Site Supervision',
];

const view = (n: number) => `/images/projects/resort-proposal-${String(n).padStart(2, '0')}.webp`;

const HospitalityPage: React.FC<Props> = ({ onOpenProject, onBack }) => {
  const hotelProjects = projects.filter(p => p.hospitality);
  const proposal = findProject('palace-resort-proposal')!;
  const leisure = projects.filter(p => ['chitrakoot-farms', 'fateh-grand'].includes(p.slug));
  const enquiry = encodeURIComponent('Hello SJAA, we are planning a hotel / resort project and would like to discuss the landscape.');

  useEffect(() => {
    document.title = 'Hospitality & Resort Landscapes | SJAA - Shree Jinendra Architect & Associates';
    return () => { document.title = 'SJAA - Shree Jinendra Architect & Associates'; };
  }, []);

  return (
    <div className="bg-white animate-fade-in">
      {/* Hero: on phones the words sit under the picture; on laptops they keep to its foot */}
      <section className="relative w-full md:h-[88vh] md:min-h-[520px] -mt-24 md:bg-[#1A1A1A] overflow-hidden">
        <div className="relative h-[58svh] md:absolute md:inset-0 md:h-auto">
          <Pic src="/images/projects/nowal (16).webp" alt="Buddha and lit stone screen at dusk, Nowal NatureCare Resort" loading="eager" sizes="100vw" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-black/45 to-transparent" />
          <div className="hidden md:block absolute inset-x-0 bottom-0 h-72 bg-gradient-to-t from-black/80 to-transparent" />
        </div>
        <div className="md:absolute md:inset-x-0 md:bottom-0 max-w-[86rem] mx-auto px-6 md:px-12 pt-6 pb-2 md:pb-10 text-[#1A1A1A] md:text-white md:flex md:items-end md:justify-between md:gap-10">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="kicker-line h-[1px] w-8 bg-brand-red"></span>
              <span className="font-sans text-xs uppercase tracking-wide font-medium text-brand-red md:text-white">Hospitality & Resorts</span>
            </div>
            <Rise as="h1" className="font-serif text-2xl lg:text-3xl leading-snug max-w-2xl">Landscapes guests remember long after they check out.</Rise>
            <p className="mt-2 font-sans font-light text-sm leading-relaxed max-w-2xl text-brand-grey md:text-white/85">
              Arrival courts, event lawns, pools, wellness gardens and heritage craft, researched, designed, detailed and supervised by one studio in Jaipur.
            </p>
          </div>
          <div className="mt-5 md:mt-0 grid grid-cols-2 md:flex shrink-0 gap-3 text-center">
            <button onClick={() => document.getElementById('hotel-projects')?.scrollIntoView({ behavior: 'smooth' })} className="px-3 md:px-5 py-3 md:py-2.5 bg-[#1A1A1A] text-white md:bg-white md:text-[#1A1A1A] text-[11px] uppercase tracking-widest hover:bg-brand-red md:hover:bg-brand-red md:hover:text-white transition-colors">Hotel projects</button>
            <a href={`https://wa.me/${WHATSAPP}?text=${enquiry}`} target="_blank" rel="noopener noreferrer" className="px-3 md:px-5 py-3 md:py-2.5 border border-[#1A1A1A]/30 md:border-white/80 text-[11px] uppercase tracking-widest md:hover:bg-white md:hover:text-[#1A1A1A] transition-colors">Talk to us</a>
          </div>
        </div>
      </section>

      {/* Numbers */}
      <section className="py-12 md:py-16 px-6 md:px-12 border-b border-brand-grey/10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-8">
          {numbers.map(n => (
            <div key={n.value}>
              <CountUp value={n.value} className="font-serif text-4xl md:text-5xl text-brand-red" />
              <p className="mt-2 font-sans text-sm text-brand-grey font-light leading-snug">{n.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Hotel projects */}
      <section id="hotel-projects" className="py-14 md:py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-2">
            <span className="kicker-line h-[1px] w-8 bg-brand-red"></span>
            <span className="text-brand-red font-sans text-xs uppercase tracking-wide font-medium">Proven in hospitality</span>
          </div>
          <Rise as="h2" className="text-3xl md:text-4xl font-serif text-[#1A1A1A] mb-10">Hotels, resorts & wellness retreats</Rise>

          <div className="flex flex-col gap-14 md:gap-20">
            {hotelProjects.map((p, i) => (
              <article key={p.slug} className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center">
                <button
                  onPointerEnter={() => fetchEarly(p.image, MAIN_SIZES)}
                  onClick={() => onOpenProject(p)}
                  className={`lg:col-span-7 relative overflow-hidden rounded-sm group aspect-[16/10] bg-brand-grey/5 ${i % 2 ? 'lg:order-2' : ''}`}
                  aria-label={`Open ${p.title}`}
                >
                  <Uncover><Pic src={p.image} alt={p.title} sizes="(min-width: 1024px) 60vw, 72vw" className="absolute inset-0 w-full h-full object-cover transition-transform duration-[900ms] group-hover:scale-105" /></Uncover>
                </button>
                <div className="lg:col-span-5">
                  <p className="font-sans text-xs uppercase tracking-widest text-brand-red mb-2">{p.status} · {p.location}</p>
                  <h3 className="font-serif text-2xl md:text-3xl text-[#1A1A1A] mb-4">{p.title}</h3>
                  <p className="font-sans text-sm md:text-base text-brand-grey font-light leading-relaxed line-clamp-5">{p.description}</p>
                  {p.facts && (
                    <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3">
                      {p.facts.map(f => (
                        <div key={f.label}>
                          <dt className="font-sans text-[11px] text-brand-grey/60">{f.label}</dt>
                          <dd className="font-sans text-sm text-[#1A1A1A]">{f.value}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                  <button onClick={() => onOpenProject(p)} className="mt-6 inline-flex items-center gap-2 font-sans text-xs uppercase tracking-widest text-[#1A1A1A] hover:text-brand-red transition-colors">
                    View {p.gallery.length + 1} pictures <ArrowRight size={14} />
                  </button>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-14 font-sans text-sm text-brand-grey font-light">
            Also in hospitality: Archi's Castle, Ajmer · BMB Hotel, Jaipur · G.A. Infra Hotel, Jaipur.
          </p>
        </div>
      </section>

      {/* Proposals: concept work, shown without the project name */}
      <DrawingToPlace
        label="Proposals"
        title="From drawing to place"
        text="Concept design for a palace resort in Rajasthan. The gateway elevation, and the view it became. Not a built project."
        drawing={{ src: '/images/projects/resort-proposal-drawing.webp', alt: 'Elevation drawing of a ceremonial gateway with chhatris' }}
        view={{ src: '/images/projects/resort-proposal-01.webp', alt: 'View of the same gateway with a fountain court at dusk' }}
      />
      <section className="pb-14 md:pb-20 px-6 md:px-12 bg-[#1A1A1A] text-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-6 md:gap-6">
            {[2, 3, 8, 10, 12, 7].map((n, i) => (
              <button key={n} onClick={() => onOpenProject(proposal)} className="group text-left" aria-label={`Open the proposal: ${captionOf(view(n))}`}>
                <span className="block relative overflow-hidden rounded-sm aspect-[16/10] bg-white/5"><Uncover delay={(i % 3) * 80}><Pic src={view(n)} alt={captionOf(view(n))} sizes="(min-width: 1024px) 33vw, 50vw" className="absolute inset-0 w-full h-full object-cover transition-transform duration-[900ms] group-hover:scale-105" /></Uncover></span>
                <span className="block mt-2 font-sans text-xs text-white/75">{captionOf(view(n))}</span>
              </button>
            ))}
          </div>
          <button onClick={() => onOpenProject(proposal)} className="mt-6 inline-flex items-center gap-2 font-sans text-xs uppercase tracking-widest text-white hover:text-brand-red transition-colors">
            View all {proposal.gallery.length + 1} pictures <ArrowRight size={14} />
          </button>
        </div>
      </section>

      {/* Research first */}
      <section className="pb-14 md:pb-20 px-6 md:px-12 bg-[#1A1A1A] text-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-2">
              <span className="kicker-line h-[1px] w-8 bg-brand-red"></span>
              <span className="text-brand-red font-sans text-xs uppercase tracking-wide font-medium">How we work</span>
            </div>
            <Rise as="h2" className="text-3xl md:text-4xl font-serif mb-6">Research first, design later.</Rise>
            <p className="font-sans font-light text-white/75 leading-relaxed">
              For the palace resort proposal, the site, the market, the stakeholders and 55+ precedent properties were studied before a single zone was sketched, so every design decision could be traced back to evidence. We work as an extension of the architect's team, from first concept to site handover, so that the landscape completes the architecture rather than competing with it.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-6">
              <div><p className="font-serif text-3xl text-white">150</p><p className="text-xs text-white/60 mt-1">slides of research</p></div>
              <div><p className="font-serif text-3xl text-white">115</p><p className="text-xs text-white/60 mt-1">slides of detailed design proposal</p></div>
              <div><p className="font-serif text-3xl text-white">25+</p><p className="text-xs text-white/60 mt-1">individual zones designed</p></div>
              <div><p className="font-serif text-3xl text-white">3</p><p className="text-xs text-white/60 mt-1">months of continuous team effort</p></div>
            </div>
          </div>
          <div className="lg:col-span-7">
            <ol className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {process.map((step, i) => (
                <li key={step} className="p-5 border border-white/10 rounded-sm hover:border-brand-red/40 transition-all duration-500">
                  <span className="block text-brand-red font-sans text-xs tracking-wide uppercase font-medium mb-2">Step {String(i + 1).padStart(2, '0')}</span>
                  <span className="block text-lg font-serif text-white leading-snug">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* What we design */}
      <section className="py-14 md:py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <Rise as="h2" className="text-3xl md:text-4xl font-serif text-[#1A1A1A] mb-10">What we design for hotels and resorts</Rise>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {offer.map(o => (
              <div key={o.title} className="p-6 border border-brand-grey/10 rounded-sm hover:border-brand-red/30 transition-colors">
                <h3 className="font-serif text-xl text-[#1A1A1A] mb-2">{o.title}</h3>
                <p className="font-sans text-sm text-brand-grey font-light leading-relaxed">{o.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leisure communities */}
      <section className="pb-14 md:pb-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <Rise as="h2" className="text-2xl md:text-3xl font-serif text-[#1A1A1A] mb-8">Leisure communities & clubhouses</Rise>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {leisure.map(p => (
              <button key={p.slug} onClick={() => onOpenProject(p)} className="text-left group">
                <div className="relative overflow-hidden rounded-sm aspect-[16/9] bg-brand-grey/5">
                  <Uncover><Pic src={p.image} alt={p.title} sizes="(min-width: 1024px) 60vw, 72vw" className="absolute inset-0 w-full h-full object-cover transition-transform duration-[900ms] group-hover:scale-105" /></Uncover>
                </div>
                <h3 className="mt-3 font-serif text-xl text-[#1A1A1A] group-hover:text-brand-red transition-colors">{p.title}</h3>
                <p className="font-sans text-xs text-brand-grey/70">{p.location} · {p.status}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-14 md:py-20 px-6 md:px-12 bg-[#F4F1EC]">
        <div className="max-w-4xl mx-auto text-center">
          <p className="font-serif italic text-xl md:text-2xl text-[#1A1A1A] leading-relaxed">
            "Working with Ar. Abhishek Ji and the SJAA team for Nowal NatureCare was a seamless and inspiring experience. Their ability to translate our vision into a thoughtfully designed, nature-aligned space truly elevated the essence of the project. A truly professional, dedicated and visionary team."
          </p>
          <p className="mt-6 font-sans text-xs uppercase tracking-widest text-brand-red">Owner, Nowal NatureCare Resort</p>
        </div>
      </section>

      {/* Contact */}
      <section className="py-14 md:py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <Rise as="h2" className="text-3xl md:text-4xl font-serif text-[#1A1A1A]">Planning a hotel or resort?</Rise>
            <p className="mt-3 font-sans text-brand-grey font-light">Ar. Abhishek Chandaliya, Founder & Design Principal · +91 93146 22669 · info@shreejinendra.com</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={`https://wa.me/${WHATSAPP}?text=${enquiry}`} target="_blank" rel="noopener noreferrer" className="px-6 py-3 bg-[#1A1A1A] text-white text-xs uppercase tracking-widest hover:bg-brand-red transition-colors">WhatsApp</a>
            <a href="tel:+919314622669" className="px-6 py-3 border border-[#1A1A1A] text-xs uppercase tracking-widest hover:border-brand-red hover:text-brand-red transition-colors">Call</a>
            <a href="mailto:info@shreejinendra.com?subject=Hotel%20%2F%20resort%20landscape%20enquiry" className="px-6 py-3 border border-[#1A1A1A] text-xs uppercase tracking-widest hover:border-brand-red hover:text-brand-red transition-colors">Email</a>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-12">
          <button onClick={onBack} className="inline-flex items-center gap-2 font-sans text-sm text-brand-grey hover:text-brand-red transition-colors">
            <ArrowLeft size={16} /> All projects and the studio
          </button>
        </div>
      </section>
    </div>
  );
};

export default HospitalityPage;
