import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { articulation, ArticulationElement } from '../data/articulation';
import Lightbox, { useBackToClose } from './Lightbox';
import { Pic, Rise, useInView } from './motion';
import { captionOf, GALLERY_SIZES } from './picture';

interface SectionProps {
  id: string;
}

const SignatureElementsSection: React.FC<SectionProps> = ({ id }) => {
  const [selectedElement, setSelectedElement] = useState<ArticulationElement | null>(null);
  const [picture, setPicture] = useState<number | null>(null);
  const { ref, inView } = useInView<HTMLDivElement>(0.08);

  // Body scroll lock on modal open
  useEffect(() => {
    if (selectedElement) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = 'unset';
    return () => { document.body.style.overflow = 'unset'; };
  }, [selectedElement]);

  useBackToClose(selectedElement !== null, () => setSelectedElement(null));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedElement(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <section id={id} className="py-10 md:py-14 bg-[#111111] text-white w-full overflow-hidden relative">
      
      {/* Header Container - Flawlessly matching the previous section's layout */}
      <div className="px-6 md:px-12 w-full">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-2">
              <span className="kicker-line h-[1px] w-8 bg-brand-red"></span>
              <span className="text-brand-red font-sans text-xs uppercase tracking-wide font-medium">Detailing</span>
            </div>
            <Rise as="h2" className="text-3xl md:text-4xl font-serif leading-tight">Design Articulation</Rise>
            <p className="text-sm md:text-base font-sans text-white/70 mt-3 font-light leading-relaxed">
              These represent our core areas of expertise. We believe that true design excellence lives in the details, and we care deeply about crafting every single element within the spaces we shape.
            </p>
          </div>

          {/* All ten at one glance: two rows of five on a laptop, pairs on a phone */}
          <div ref={ref} className={`drops mt-8 md:mt-12 grid grid-cols-2 md:grid-cols-5 gap-x-4 gap-y-8 md:gap-x-6 lg:gap-x-10 md:gap-y-9 md:pb-7 ${inView ? 'is-in' : ''}`}>
            {articulation.map((el, i) => (
              <button
                key={el.title}
                onClick={() => setSelectedElement(el)}
                aria-label={`${el.title}, ${el.images.length} pictures`}
                style={{ '--d': `${i * 55}ms` } as React.CSSProperties}
                className={`drop group min-w-0 text-center ${(i % 5) % 2 ? 'md:translate-y-7' : ''}`}
              >
                <span className="drop-pic block mx-auto w-full md:max-w-[22svh] aspect-square overflow-hidden bg-white/5">
                  <Pic src={el.images[0]} alt={el.title} sizes="(min-width: 768px) 26vw, 66vw" style={{ objectPosition: el.focus }} className="w-full h-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105" />
                </span>
                <span className="block mt-3 md:mt-4 font-serif text-base md:text-lg lg:text-xl leading-snug text-white">{el.title}</span>
                <span className="block mt-1 font-sans text-xs text-brand-red tracking-wide font-medium">{el.subtitle}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Gallery Modal */}
      {selectedElement && (
        <div role="dialog" aria-modal="true" aria-label={selectedElement.title} className="fixed inset-0 z-[60] flex items-center justify-center bg-black/95 backdrop-blur-md p-4 md:p-8 animate-fade-in">
            <button 
                onClick={() => setSelectedElement(null)} 
                className="absolute top-6 right-6 z-50 p-2 text-white/50 hover:text-white bg-white/5 hover:bg-white/15 rounded-full transition-all"
                aria-label="Close Gallery"
            >
                <X size={32} strokeWidth={1.5} />
            </button>
            
            <div className="max-w-7xl w-full h-full flex flex-col overflow-hidden pt-12 md:pt-0">
                {/* Modal Header */}
                <div className="mb-6 shrink-0">
                    <span className="text-brand-red font-sans tracking-wide text-xs font-medium uppercase block mb-2">
                        {selectedElement.subtitle}
                    </span>
                    <h2 className="text-3xl md:text-4xl font-serif text-white mb-4">
                        {selectedElement.title}
                    </h2>
                    <p className="text-white/70 font-sans font-light max-w-3xl leading-relaxed text-sm md:text-base border-l-2 border-brand-red/50 pl-4">
                        {selectedElement.desc}
                    </p>
                </div>

                {/* The Masonry Grid - Ensures images never crop, stretch, or overlap */}
                <div className="flex-1 overflow-y-auto pb-8 scrollbar-hide">
                    <div className="columns-1 md:columns-2 lg:columns-3 gap-4 md:gap-6 space-y-4 md:space-y-6">
                        
                        {selectedElement.images.map((img, i) => (
                            <figure key={img} className="break-inside-avoid pb-2">
                                <div
                                    role="button"
                                    tabIndex={0}
                                    aria-label={`Open picture ${i + 1}: ${captionOf(img)}`}
                                    className="overflow-hidden rounded-sm group cursor-pointer bg-white/5"
                                    onKeyDown={e => e.key === 'Enter' && setPicture(i)}
                                    onClick={() => setPicture(i)}
                                >
                                    <Pic
                                        src={img}
                                        alt={captionOf(img) || `${selectedElement.title}, picture ${i + 1}`}
                                        sizes={GALLERY_SIZES}
                                        className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                                    />
                                </div>
                                <figcaption className="mt-2 font-sans text-xs text-white/75">{captionOf(img)}</figcaption>
                            </figure>
                        ))}
                    </div>
                </div>
            </div>

            {picture !== null && (
              <Lightbox images={selectedElement.images} title={selectedElement.title} index={picture} onIndex={setPicture} onClose={() => setPicture(null)} />
            )}
        </div>
      )}
    </section>
  );
};

export default SignatureElementsSection;