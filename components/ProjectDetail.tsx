import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Link2, Check } from 'lucide-react';
import Lightbox from './Lightbox';
import { Pic, Rise } from './motion';
import { projects, Project } from '../data/projects';
import { plainClick, shortLink } from './route';
import { captionOf, fetchEarly, tinyOf, GALLERY_SIZES, MAIN_SIZES } from './picture';

interface ProjectDetailProps {
  project: Project;
  onBack: () => void;
  onOpenProject: (p: Project) => void;
  backLabel?: string;
}

const WHATSAPP = '919314622669';

const ProjectDetail: React.FC<ProjectDetailProps> = ({ project, onBack, onOpenProject, backLabel = 'Back to Projects' }) => {
  const images = [project.image, ...project.gallery];
  const [active, setActive] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  const shareUrl = shortLink(`project/${project.slug}`);
  const list = projects.filter(p => !p.proposal);
  const next = list[(list.findIndex(p => p.slug === project.slug) + 1) % list.length];

  useEffect(() => {
    document.title = `${project.title}, ${project.location} | SJAA`;
    return () => { document.title = 'SJAA - Shree Jinendra Architect & Associates'; };
  }, [project.slug]);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt('Copy this link', shareUrl);
    }
  };

  const enquiry = encodeURIComponent(`Hello SJAA, I saw ${project.title} on your website and would like to discuss a project.`);

  return (
    <div className="min-h-screen bg-white pt-6 md:pt-10 pb-16 animate-fade-in">
      {/* Back */}
      <div className="max-w-[86rem] mx-auto px-6 md:px-12 mb-8 flex items-center justify-between gap-4">
        <button onClick={onBack} className="group flex items-center gap-3 text-brand-grey hover:text-brand-red transition-colors">
          <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
          <span className="font-sans text-sm tracking-wide">{backLabel}</span>
        </button>
        <button onClick={copyLink} className="flex items-center gap-2 text-xs font-sans tracking-wide text-brand-grey hover:text-brand-red transition-colors" aria-label="Copy link to this project">
          {copied ? <Check size={16} /> : <Link2 size={16} />}
          {copied ? 'Link copied' : 'Copy project link'}
        </button>
      </div>

      {/* Hero image, shown whole */}
      <div className="w-full max-w-[100rem] mx-auto px-4 md:px-8 mb-12">
        <div role="button" tabIndex={0} aria-label="Open picture 1" onKeyDown={e => e.key === 'Enter' && setActive(0)} className="relative w-full bg-[#F4F1EC] rounded-sm cursor-zoom-in flex items-center justify-center overflow-hidden" onClick={() => setActive(0)}>
          <Pic src={project.image} alt={captionOf(project.image) || project.title} loading="eager" fetchPriority="high" sizes={MAIN_SIZES} style={{ background: `url("${tinyOf(project.image)}") center / contain no-repeat` }} className="w-full max-h-[80vh] object-contain" />
        </div>
      </div>

      {/* Title and facts */}
      <div className="max-w-[86rem] mx-auto px-6 md:px-12 mb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16">
          <div className="lg:col-span-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="kicker-line h-[1px] w-8 bg-brand-red"></span>
              <span className="text-brand-red font-sans text-sm tracking-wide">{project.category}</span>
            </div>
            <Rise as="h1" className="text-4xl md:text-5xl font-serif text-[#1A1A1A] leading-tight mb-6">{project.title}</Rise>
            <p className="font-sans text-base md:text-lg text-brand-grey font-light leading-relaxed max-w-3xl">{project.description}</p>
            {project.note && (
              <p className="mt-5 font-sans text-xs text-brand-grey/70 italic max-w-3xl">{project.note}</p>
            )}
          </div>

          <div className="lg:col-span-4 grid grid-cols-2 lg:grid-cols-1 gap-6 pt-2 lg:pt-14 border-t lg:border-t-0 border-brand-grey/10 mt-6 lg:mt-0">
            <div>
              <h4 className="font-sans text-xs text-brand-grey/60 mb-1">Location</h4>
              <p className="font-sans text-base text-[#1A1A1A]">{project.location}</p>
            </div>
            <div>
              <h4 className="font-sans text-xs text-brand-grey/60 mb-1">Status</h4>
              <p className="font-sans text-base text-[#1A1A1A]">{project.status}</p>
            </div>
            {project.facts?.map(f => (
              <div key={f.label}>
                <h4 className="font-sans text-xs text-brand-grey/60 mb-1">{f.label}</h4>
                <p className="font-sans text-base text-[#1A1A1A]">{f.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Gallery: pictures at their true proportions, never cropped */}
      {project.gallery.length > 0 && (
        <div className="max-w-[86rem] mx-auto px-6 md:px-12">
          <div className="columns-1 md:columns-2 lg:columns-3 gap-4 md:gap-6">
            {project.gallery.map((img, index) => (
              <figure key={img} className="mb-6 md:mb-8 break-inside-avoid">
                <div
                  role="button"
                  tabIndex={0}
                  aria-label={`Open picture ${index + 2}: ${captionOf(img)}`}
                  onKeyDown={e => e.key === 'Enter' && setActive(index + 1)}
                  onClick={() => setActive(index + 1)}
                  className="overflow-hidden bg-brand-grey/5 group cursor-zoom-in rounded-sm"
                >
                  <Pic
                    src={img}
                    alt={captionOf(img) || `${project.title}, picture ${index + 2}`}
                    sizes={GALLERY_SIZES}
                    className="w-full h-auto block transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="mt-2 font-sans text-xs text-brand-grey">{captionOf(img)}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      )}

      {/* Enquiry */}
      <div className="max-w-[86rem] mx-auto px-6 md:px-12 mt-16">
        <div className="border-t border-brand-grey/10 pt-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <p className="font-serif text-2xl text-[#1A1A1A]">Planning a project like this?</p>
          <div className="flex flex-wrap gap-3">
            <a href={`https://wa.me/${WHATSAPP}?text=${enquiry}`} target="_blank" rel="noopener noreferrer" className="px-5 py-3 bg-[#1A1A1A] text-white text-xs uppercase tracking-widest hover:bg-brand-red transition-colors">
              WhatsApp us
            </a>
            <a href={`mailto:info@shreejinendra.com?subject=${encodeURIComponent('Enquiry: ' + project.title)}`} className="px-5 py-3 border border-[#1A1A1A] text-[#1A1A1A] text-xs uppercase tracking-widest hover:border-brand-red hover:text-brand-red transition-colors">
              Email us
            </a>
          </div>
        </div>
        <a href={`/project/${next.slug}`} onPointerEnter={() => fetchEarly(next.image, MAIN_SIZES)} onClick={plainClick(() => onOpenProject(next))} className="group mt-10 border-t border-brand-grey/10 pt-6 w-full flex items-center justify-between gap-6 text-left">
          <span>
            <span className="block font-sans text-xs text-brand-grey/60 mb-1">Next project</span>
            <span className="block font-serif text-2xl text-[#1A1A1A] group-hover:text-brand-red transition-colors">{next.title}</span>
          </span>
          <ArrowRight size={22} strokeWidth={1.5} className="shrink-0 text-brand-grey group-hover:text-brand-red group-hover:translate-x-1 transition-all" />
        </a>
      </div>

      {active !== null && <Lightbox images={images} title={project.title} index={active} onIndex={setActive} onClose={() => setActive(null)} />}
    </div>
  );
};

export default ProjectDetail;
