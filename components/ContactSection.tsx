import React, { useState, useRef, useEffect } from 'react';
import { ArrowRight, ChevronDown, CheckCircle2, AlertCircle } from 'lucide-react';
import { roles, experienceOptions } from '../data/careers';
import { Rise } from './motion';

export type ContactTab = 'project' | 'careers';

interface SectionProps {
  id: string;
  tab: ContactTab;
  onTab: (t: ContactTab) => void;
}

// The site's own dropdown, used for every choice in the forms. Works with mouse, touch and keyboard.
const Dropdown: React.FC<{ id: string; label: string; name: string; value: string; placeholder: string; options: string[]; onChange: (v: string) => void }> = ({ id, label, name, value, placeholder, options, onChange }) => {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const outside = (e: MouseEvent) => { if (box.current && !box.current.contains(e.target as Node)) setOpen(false); };
    document.addEventListener('mousedown', outside);
    return () => document.removeEventListener('mousedown', outside);
  }, []);
  return (
    <div className="space-y-1">
      <label id={`${id}-label`} className="font-sans text-[11px] md:text-xs text-brand-red font-medium uppercase tracking-wide block">{label}</label>
      <input type="hidden" name={name} value={value || 'Not specified'} />
      <div className="relative" ref={box} onKeyDown={e => e.key === 'Escape' && setOpen(false)}>
        <button
          type="button"
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-labelledby={`${id}-label`}
          className="w-full bg-transparent border-b border-white/20 py-2 font-sans text-base font-light cursor-pointer flex justify-between items-center text-left transition-colors hover:border-white focus:border-white"
          onClick={() => setOpen(o => !o)}
        >
          <span className={value ? 'text-white' : 'text-white/30'}>{value || placeholder}</span>
          <ChevronDown size={18} className={`text-white/50 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
        </button>
        {open && (
          <div role="listbox" aria-labelledby={`${id}-label`} className="absolute top-full left-0 w-full mt-0 bg-[#1A1A1A] border border-white/10 shadow-2xl z-50">
            {options.map(o => (
              <button
                type="button"
                role="option"
                aria-selected={o === value}
                key={o}
                className="block w-full text-left px-4 py-3 font-sans text-xs md:text-sm text-white/80 hover:text-white hover:bg-white/5 cursor-pointer transition-colors border-b border-white/5 last:border-b-0"
                onClick={() => { onChange(o); setOpen(false); }}
              >
                {o}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const useScrollReveal = () => {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );
    
    if (domRef.current) observer.observe(domRef.current);
    return () => observer.disconnect();
  }, []);

  return { isVisible, domRef };
};

const ContactSection: React.FC<SectionProps> = ({ id, tab, onTab }) => {
  const [selectedTypology, setSelectedTypology] = useState("");
  const [role, setRole] = useState('');
  const [experience, setExperience] = useState('');
  const careers = tab === 'careers';

  // A message from one form should not stay on the other
  useEffect(() => { setSubmitStatus('idle'); }, [tab]);
  
  // Form Submission States
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  
  const { isVisible: isHeaderVisible, domRef: headerRef } = useScrollReveal();
  const { isVisible: isContentVisible, domRef: contentRef } = useScrollReveal();

  const typologies = [
    "Luxury Residential",
    "Hospitality & Wellness",
    "Commercial & Institutional",
    "Housing & Townships",
    "Other"
  ];

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;
    setIsSubmitting(true);
    setSubmitStatus('idle');

    const form = e.currentTarget;
    const formData = new FormData(form);
    formData.append("access_key", "00360382-cf07-43c4-b885-0df2d927ab1e");
    formData.append("subject", careers ? `Job application: ${role || 'Role not specified'}` : "New project enquiry from the SJAA website");
    formData.append("from_name", "SJAA Official Website");

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: formData
      });
      const result = await res.json().catch(() => ({ success: false }));
      // "Sent" is shown only when the service confirms it
      if (!res.ok || !result.success) throw new Error(result.message || `Status ${res.status}`);
      setSubmitStatus('success');
      form.reset();
      setSelectedTypology("");
      setRole('');
      setExperience('');
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id={id} className="pt-12 pb-10 md:pb-12 bg-[#111111] text-white w-full overflow-hidden">
      
      <div 
        ref={headerRef}
        className={`max-w-[86rem] mx-auto px-6 md:px-12 mb-8 transition-all duration-1000 ease-out ${
          isHeaderVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        <Rise as="h2" className="text-3xl md:text-4xl lg:text-5xl font-serif text-white leading-tight">Get in Touch</Rise>
        <p className="font-sans text-white/70 font-light max-w-2xl text-sm md:text-base leading-relaxed mt-2">
          {careers ? 'We are hiring in Jaipur. Tell us about yourself and share your portfolio.' : 'We would love to hear about your upcoming project.'}
        </p>
        <div role="tablist" aria-label="Choose a form" className="flex flex-wrap gap-x-5 gap-y-2 mt-4 border-b border-white/10 pb-2">
          {([['project', 'Start a project'], ['careers', 'Join the studio']] as [ContactTab, string][]).map(([key, label]) => (
            <button
              key={key}
              role="tab"
              aria-selected={tab === key}
              onClick={() => onTab(key)}
              className={`relative text-xs md:text-sm font-sans py-3 md:py-1.5 px-1 transition-all duration-300 ${tab === key ? 'text-white font-medium' : 'text-white/60 hover:text-white font-light'}`}
            >
              {label}
              <span className={`absolute bottom-[-9px] left-0 h-[2px] bg-brand-red transition-all duration-300 ${tab === key ? 'w-full' : 'w-0'}`}></span>
            </button>
          ))}
        </div>
      </div>

      <div 
        ref={contentRef}
        className={`max-w-[86rem] mx-auto px-6 md:px-12 grid grid-cols-1 xl:grid-cols-2 gap-12 xl:gap-16 transition-all duration-1000 delay-200 ease-out ${
          isContentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}
      >
        
        <div className="min-w-0">
          {/* Two fields to a row; the message box takes the height that is left, so the form ends level with the map */}
          <form onSubmit={handleSubmit} className="h-full flex flex-col gap-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
            
            <div className="space-y-1">
              <label htmlFor="name" className="font-sans text-[11px] md:text-xs text-brand-red font-medium uppercase tracking-wide block">Name</label>
              <input 
                type="text" 
                id="name"
                name="name"
                autoComplete="name"
                required
                className="w-full bg-transparent border-b border-white/20 py-2 font-sans text-base font-light focus:outline-none focus:border-white transition-colors placeholder-white/30 rounded-none"
                placeholder="Your full name"
              />
            </div>

            <div className="space-y-1">
              <label htmlFor="phone" className="font-sans text-[11px] md:text-xs text-brand-red font-medium uppercase tracking-wide block">Phone</label>
              <input 
                type="tel" 
                id="phone"
                name="phone"
                autoComplete="tel"
                required
                className="w-full bg-transparent border-b border-white/20 py-2 font-sans text-base font-light focus:outline-none focus:border-white transition-colors placeholder-white/30 rounded-none"
                placeholder="+91 00000 00000"
              />
            </div>

            <div className="space-y-1">
              <label htmlFor="email" className="font-sans text-[11px] md:text-xs text-brand-red font-medium uppercase tracking-wide block">Email Address</label>
              <input 
                type="email" 
                id="email"
                name="email"
                autoComplete="email"
                required
                className="w-full bg-transparent border-b border-white/20 py-2 font-sans text-base font-light focus:outline-none focus:border-white transition-colors placeholder-white/30 rounded-none"
                placeholder="yourname@example.com"
              />
            </div>

            {careers ? (
              <>
                <div className="space-y-1">
                  <label htmlFor="portfolio" className="font-sans text-[11px] md:text-xs text-brand-red font-medium uppercase tracking-wide block">Portfolio or CV Link</label>
                  <input
                    type="url"
                    id="portfolio"
                    name="portfolio"
                    className="w-full bg-transparent border-b border-white/20 py-2 font-sans text-base font-light focus:outline-none focus:border-white transition-colors placeholder-white/30 rounded-none"
                    placeholder="https:// (Drive, Behance...)"
                  />
                </div>
                <Dropdown id="role" label="Role" name="role" value={role} placeholder="Select role..." options={roles.map(r => r.title)} onChange={setRole} />
                <Dropdown id="experience" label="Experience" name="experience" value={experience} placeholder="Select experience..." options={experienceOptions} onChange={setExperience} />
              </>
            ) : (
              <Dropdown id="typology" label="Project Typology" name="project_typology" value={selectedTypology} placeholder="Select typology..." options={typologies} onChange={setSelectedTypology} />
            )}
            </div>

            <div className="flex-1 flex flex-col">
              <label htmlFor="details" className="font-sans text-[11px] md:text-xs text-brand-red font-medium uppercase tracking-wide block">{careers ? 'About You' : 'Project Details'}</label>
              <textarea 
                id="details"
                name="message"
                rows={3}
                required
                className="flex-1 w-full mt-2 p-3 bg-white/5 border border-white/10 font-sans text-base font-light focus:outline-none focus:border-white/50 transition-colors resize-none placeholder-white/30 rounded-sm"
                placeholder={careers ? 'Education, software, when you can join...' : 'Briefly describe your site...'}
              ></textarea>
            </div>

            {/* Hidden trap for spam robots */}
            <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />

            <div>
              <button 
                type="submit" 
                disabled={isSubmitting}
                className="group flex items-center gap-3 py-3 -mt-2 -mb-3 text-white hover:text-brand-red transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span className="font-sans text-xs md:text-sm font-medium tracking-wide uppercase">
                  {isSubmitting ? 'Sending...' : careers ? 'Send Application' : 'Send Enquiry'}
                </span>
                {!isSubmitting && <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform"/>}
              </button>

              {submitStatus === 'success' && (
                <div role="status" className="flex items-center gap-2 mt-4 text-green-400 font-sans text-sm">
                  <CheckCircle2 size={16} />
                  <span>{careers ? 'Application sent. We will contact you if there is a match.' : 'Message sent successfully. We will be in touch shortly.'}</span>
                </div>
              )}

              {submitStatus === 'error' && (
                <div role="alert" className="flex items-start gap-2 mt-4 text-brand-red font-sans text-sm">
                  <AlertCircle size={16} className="shrink-0 mt-0.5" />
                  <span>
                    Your message was not sent. Please try again, or write to us on{' '}
                    <a href="https://wa.me/919314622669" target="_blank" rel="noopener noreferrer" className="underline">WhatsApp</a> or{' '}
                    <a href="mailto:info@shreejinendra.com" className="underline">info@shreejinendra.com</a>.
                  </span>
                </div>
              )}
            </div>
          </form>
        </div>

        <div className="min-w-0 flex flex-col gap-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
              <div>
                 <h4 className="font-sans text-[11px] md:text-xs text-brand-red mb-3 font-medium uppercase tracking-wide">Contact</h4>
                 <div className="font-sans font-light text-sm md:text-base text-white flex flex-col gap-0 md:gap-2">
                   <a href="tel:+919314622669" className="flex items-center gap-2 py-1.5 md:py-0 hover:text-brand-red transition-colors w-fit">
                     <span className="text-white/40 text-xs">M:</span> +91 93146 22669
                   </a>
                   <a href="tel:+911413173720" className="flex items-center gap-2 py-1.5 md:py-0 hover:text-brand-red transition-colors w-fit">
                     <span className="text-white/40 text-xs">T:</span> +91 141 3173720
                   </a>
                   <a href="mailto:info@shreejinendra.com" className="flex items-center gap-2 py-1.5 md:py-0 hover:text-brand-red transition-colors w-fit">
                     <span className="text-white/40 text-xs">E:</span> info@shreejinendra.com
                   </a>
                 </div>
              </div>
              <div>
                 <h4 className="font-sans text-[11px] md:text-xs text-brand-red mb-3 font-medium uppercase tracking-wide">Studio</h4>
                 <p className="font-sans font-light text-sm md:text-base leading-relaxed md:leading-8 md:-mt-1 text-white">
                   C-86C, Nandkishore Pareek Marg,<br/>
                   near Kanoria College, Bapu Nagar,<br/>
                   Jaipur (Rajasthan) 302015
                 </p>
              </div>
          </div>

          <div className="border-t border-white/10 pt-6">
             <h4 className="font-sans text-[11px] md:text-xs text-brand-red mb-3 font-medium uppercase tracking-wide">Careers</h4>
             <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-8 gap-y-4">
                {roles.map(r => (
                  <button
                    key={r.title}
                    type="button"
                    onClick={() => { setRole(r.title); onTab('careers'); document.getElementById('name')?.focus(); }}
                    className="group text-left font-sans text-sm md:text-base font-light text-white"
                  >
                    <span className="border-b border-white/20 group-hover:text-brand-red group-hover:border-brand-red pb-0.5 transition-colors">{r.title}</span>
                    <span className="block text-white/40 text-xs mt-1">{r.experience}</span>
                  </button>
                ))}
             </div>
          </div>

          <div className="w-full flex-1 min-h-[11rem] bg-white/5 rounded-sm overflow-hidden border border-white/10 relative group">
                <iframe 
                  src="https://maps.google.com/maps?q=Shree%20Jinendra%20Architect%20%26%20Associates%2C%20Jaipur&t=&z=16&ie=UTF8&iwloc=&output=embed" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen={false} 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="SJAA Studio Location"
                  className="absolute inset-0 transition-all duration-700 grayscale invert contrast-75 opacity-80 group-hover:grayscale-0 group-hover:invert-0 group-hover:contrast-100 group-hover:opacity-100"
                ></iframe>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ContactSection;