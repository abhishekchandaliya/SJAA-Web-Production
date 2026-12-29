import React, { useState, useEffect, useRef } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { articulation, ArticulationElement } from '../data/articulation';
import Lightbox, { useBackToClose } from './Lightbox';
import { Pic, Rise, Uncover } from './motion';

interface SectionProps {
  id: string;
}

const SignatureElementsSection: React.FC<SectionProps> = ({ id }) => {
  const [selectedElement, setSelectedElement] = useState<ArticulationElement | null>(null);
  const [picture, setPicture] = useState<number | null>(null);
  
  // FIX 1: Exact Mathematical Padding Calculation for Flawless Alignment
  const [padLeft, setPadLeft] = useState('1.5rem'); // Default mobile padding
  const carouselRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateAlignment = () => {
      if (window.innerWidth >= 1280) {
        // 80rem is 1280px (max-w-7xl). This finds the exact pixel gap from the screen edge.
        setPadLeft('max(3rem, calc((100vw - 80rem) / 2))');
      } else if (window.innerWidth >= 768) {
        setPadLeft('3rem'); // md:px-12
      } else {
        setPadLeft('1.5rem'); // px-6
      }
    };
    updateAlignment();
    window.addEventListener('resize', updateAlignment);
    return () => window.removeEventListener('resize', updateAlignment);
  }, []);

  // FIX 2: Smooth Scrolling Arrows
  const scrollCarousel = (direction: 'left' | 'right') => {
    if (carouselRef.current) {
      // Scrolls by roughly one card width
      const scrollAmount = window.innerWidth < 768 ? window.innerWidth * 0.8 : 344;
      carouselRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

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
        <div className="max-w-7xl mx-auto mb-6 md:mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-3xl">
                <div className="flex items-center gap-3 mb-2">
                <span className="kicker-line h-[1px] w-8 bg-brand-red"></span>
                <span className="text-brand-red font-sans text-xs uppercase tracking-wide font-medium">Detailing</span>
                </div>
                <Rise as="h2" className="text-3xl md:text-4xl font-serif leading-tight">Design Articulation</Rise>
                {/* Fully responsive single-line subtext */}
                <p className="text-sm md:text-base font-sans text-white/70 mt-3 font-light leading-relaxed">
                These represent our core areas of expertise. We believe that true design excellence lives in the details, and we care deeply about crafting every single element within the spaces we shape.
                </p>
            </div>
            
            {/* Elegant Navigation Arrows */}
            <div className="flex items-center gap-3 shrink-0">
                <button 
                    onClick={() => scrollCarousel('left')} 
                    className="p-3 rounded-full border border-white/20 text-white/50 hover:bg-white/10 hover:text-white hover:border-white/40 transition-all focus:outline-none"
                    aria-label="Scroll Left"
                >
                    <ChevronLeft size={24} strokeWidth={1.5} />
                </button>
                <button 
                    onClick={() => scrollCarousel('right')} 
                    className="p-3 rounded-full border border-white/20 text-white/50 hover:bg-white/10 hover:text-white hover:border-white/40 transition-all focus:outline-none"
                    aria-label="Scroll Right"
                >
                    <ChevronRight size={24} strokeWidth={1.5} />
                </button>
            </div>
        </div>
      </div>

      {/* Horizontal Carousel Container - Powered by the math calculation */}
      <div className="w-full" style={{ paddingLeft: padLeft }}>
        <div 
            ref={carouselRef}
            className="flex overflow-x-auto gap-4 md:gap-6 pb-8 snap-x snap-mandatory scrollbar-hide pr-12" 
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
            {articulation.map((el, index) => (
                <div 
                    key={index} 
                    role="button"
                    tabIndex={0}
                    aria-label={`${el.title}, ${el.images.length} pictures`}
                    onKeyDown={e => e.key === 'Enter' && setSelectedElement(el)}
                    onClick={() => setSelectedElement(el)}
                    className="flex-none w-[80vw] md:w-[280px] lg:w-[320px] relative aspect-[3/4] overflow-hidden rounded-sm group transition-all duration-500 ease-in-out bg-white/5 cursor-pointer snap-start"
                >
                    <Uncover delay={Math.min(index, 4) * 90}>
                      <Pic src={el.images[0]} alt={el.title} sizes="(min-width: 768px) 420px, 62vw" className="absolute inset-0 w-full h-full object-cover transition-transform duration-[2000ms] ease-out group-hover:scale-105 pointer-events-none" />
                    </Uncover>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent pointer-events-none"></div>
                    <div className="absolute bottom-0 left-0 w-full p-6 md:p-8 flex flex-col justify-end pointer-events-none z-10">
                        <div className="transform transition-all duration-[600ms] ease-out group-hover:-translate-y-3 opacity-90 group-hover:opacity-100">
                            <h4 className="text-xl md:text-2xl font-serif text-white mb-1.5">
                                {el.title}
                            </h4>
                            <p className="text-xs font-sans text-brand-red tracking-wide font-medium">
                                {el.subtitle}
                            </p>
                        </div>
                    </div>
                </div>
            ))}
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
                            <div 
                                key={img} 
                                role="button"
                                tabIndex={0}
                                aria-label={`Open picture ${i + 1}`}
                                className="break-inside-avoid relative overflow-hidden rounded-sm group cursor-pointer bg-white/5"
                                onKeyDown={e => e.key === 'Enter' && setPicture(i)}
                                onClick={() => setPicture(i)}
                            >
                                <Pic 
                                    src={img} 
                                    alt={`${selectedElement.title}, picture ${i + 1}`} 
                                    sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 100vw"
                                    className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105" 
                                />
                            </div>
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