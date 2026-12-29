import React, { useState, useEffect, useRef } from 'react';

interface SectionProps {
  id: string;
  onProjectClick?: (project: Project) => void;
}

import { Pic, Rise, Uncover } from './motion';
import { fetchEarly, MAIN_SIZES } from './picture';
import { projects as projectData, Project } from '../data/projects';

type FilterCategory = 
  | 'All'
  | 'Luxury Residences'
  | 'Hospitality'
  | 'Private Estates'
  | 'Housing & Townships'
  | 'Institutional & Commercial'
  | 'Terraces & Rooftops';

const useScrollReveal = () => {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );
    
    if (domRef.current) observer.observe(domRef.current);
    return () => observer.disconnect();
  }, []);

  return { isVisible, domRef };
};

// The filter and the number of projects shown survive a visit to a project page
const MEMO = 'sjaa-list';
const memo = (): { tab?: FilterCategory; count?: number } => { try { return JSON.parse(sessionStorage.getItem(MEMO) || '{}'); } catch { return {}; } };

const ProjectCard = ({ project, onClick, index, isHovered, isDesktop, onMouseEnter, onMouseLeave }: any) => {
  const { isVisible, domRef } = useScrollReveal();
  const delay = (index % 4) * 60;

  return (
    <div 
      ref={domRef}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      onPointerEnter={() => fetchEarly(project.image, MAIN_SIZES)}
      role="button"
      tabIndex={0}
      aria-label={`${project.title}, ${project.location}`}
      onKeyDown={(e: React.KeyboardEvent) => e.key === 'Enter' && onClick()}
      onClick={onClick}
      className={`min-w-0 transition-all duration-500 ease-out shrink-0 group cursor-pointer flex flex-col
        ${isHovered && isDesktop ? 'flex-[2]' : 'flex-1'}
        ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
      `}
      style={{ transitionDelay: isVisible ? `${delay}ms` : '0ms' }}
    >
      <div className="relative overflow-hidden mb-2 bg-brand-grey/5 w-full h-60 md:h-48 lg:h-[220px] rounded-sm crop-marks" data-cursor="Open">
        <Uncover delay={delay}>
          <Pic
            src={project.thumb || project.image}
            alt={project.title}
            sizes="(min-width: 1024px) 32vw, 72vw"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-[800ms] ease-out group-hover:scale-105"
          />
        </Uncover>
        <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
        <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-sm px-2 py-1 text-[9px] font-sans tracking-wide text-brand-grey lg:opacity-0 group-hover:opacity-100 transition-all duration-500 lg:translate-y-1 group-hover:translate-y-0 pointer-events-none rounded-sm shadow-sm">
          {project.category}
        </div>
      </div>
      
      <div className="flex flex-col mt-1 px-1">
        <h4 className="font-serif text-[#1A1A1A] text-base md:text-lg group-hover:text-brand-red transition-colors duration-300 truncate">
          {project.title}
        </h4>
        <p className="text-[10px] md:text-xs font-sans text-brand-grey/70 mt-0.5 font-light flex items-center gap-1.5 truncate">
          <span className="shrink-0 w-1 h-1 rounded-full bg-brand-red/50"></span>
          {project.location}
        </p>
      </div>
    </div>
  );
};

const ProjectsSection: React.FC<SectionProps> = ({ id, onProjectClick }) => {
  const [activeTab, setActiveTab] = useState<FilterCategory>(() => memo().tab || 'All');
  const [displayCount, setDisplayCount] = useState(() => memo().count || 8);
  useEffect(() => { try { sessionStorage.setItem(MEMO, JSON.stringify({ tab: activeTab, count: displayCount })); } catch { /* private mode */ } }, [activeTab, displayCount]);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [cols, setCols] = useState(4);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setCols(4);
      else if (window.innerWidth >= 768) setCols(2);
      else setCols(1);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  
  const tabs: FilterCategory[] = [
    'All',
    'Luxury Residences',
    'Hospitality',
    'Private Estates',
    'Housing & Townships',
    'Institutional & Commercial',
    'Terraces & Rooftops'
  ];

  const handleTabChange = (tab: FilterCategory) => {
    setActiveTab(tab);
    setDisplayCount(8);
  };

  const handleShowMore = () => {
    setDisplayCount(prev => prev + 8);
  };

  const handleShowLess = () => {
    setDisplayCount(prev => {
      const newCount = Math.max(8, prev - 8);
      window.scrollBy({ top: -400, behavior: 'smooth' });
      return newCount;
    });
  };

  // The order of data/projects.ts is the display order (hospitality first)
  const filteredProjects = projectData.filter(project =>
    !project.proposal && (activeTab === 'All' || project.category === activeTab)
  );

  const displayedProjects = filteredProjects.slice(0, displayCount);

  const rows = [];
  for (let i = 0; i < displayedProjects.length; i += cols) {
    rows.push(displayedProjects.slice(i, i + cols));
  }

  return (
    <section id={id} className="py-8 md:py-10 px-6 md:px-12 bg-white w-full">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="mb-4 md:mb-6">
          <div className="flex items-center gap-3 mb-2">
             <span className="kicker-line h-[1px] w-8 bg-brand-red"></span>
             <span className="text-brand-red font-sans text-xs uppercase tracking-wide font-medium">Portfolio</span>
          </div>
          <Rise as="h2" className="text-3xl md:text-4xl font-serif text-[#1A1A1A] leading-tight">Selected Works</Rise>
        </div>

        {/* Filters */}
        <div className="flex flex-nowrap lg:flex-wrap overflow-x-auto scrollbar-hide gap-x-5 gap-y-2 mb-6 -mr-6 pr-6 md:mr-0 md:pr-0 border-b border-brand-grey/10 lg:pb-2 whitespace-nowrap">
          {tabs.map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                onClick={() => handleTabChange(tab)}
                className={`
                  relative text-xs md:text-sm font-sans py-3 lg:py-1.5 px-1 transition-all duration-300
                  ${isActive ? 'text-[#1A1A1A] font-medium' : 'text-brand-grey/60 hover:text-[#1A1A1A] font-light'}
                `}
              >
                {tab}
                <span className={`absolute bottom-0 lg:bottom-[-13px] left-0 h-[2px] bg-brand-red transition-all duration-300 ${
                  isActive ? 'w-full' : 'w-0'
                }`}></span>
              </button>
            );
          })}
        </div>

        {/* The New Unbreakable Row Grid */}
        <div className="flex flex-col gap-4 md:gap-6">
          {rows.length > 0 ? (
            rows.map((row, rowIndex) => (
              <div key={rowIndex} className="flex flex-row flex-nowrap w-full gap-3 md:gap-4 lg:gap-6">
                {row.map((project, colIndex) => {
                  const globalIndex = rowIndex * cols + colIndex;
                  return (
                    <ProjectCard 
                      key={project.slug} 
                      project={project} 
                      index={globalIndex} 
                      onClick={() => onProjectClick && onProjectClick(project)}
                      isHovered={hoveredIndex === globalIndex}
                      isDesktop={cols >= 2}
                      onMouseEnter={() => setHoveredIndex(globalIndex)}
                      onMouseLeave={() => setHoveredIndex(null)}
                    />
                  );
                })}
              </div>
            ))
          ) : (
            <div className="w-full py-16 text-center font-sans text-brand-grey font-light">
              No projects found in this category.
            </div>
          )}
        </div>
        
        {/* Pagination Controls */}
        <div className="flex justify-center items-center mt-0 gap-8 w-full">
          {displayCount > 8 && (
            <button 
                onClick={handleShowLess}
                className="py-4 font-sans text-xs uppercase tracking-widest text-brand-grey hover:text-brand-red transition-colors duration-300"
            >
                Show Less
            </button>
          )}
          
          {displayCount < filteredProjects.length && (
            <button 
                onClick={handleShowMore}
                className="py-4 font-sans text-xs uppercase tracking-widest text-brand-grey hover:text-brand-red transition-colors duration-300"
            >
                Load More Projects
            </button>
          )}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;