import React, { useRef, useState, useEffect } from 'react';
import { Project, findProject } from './data/projects';
import { acceptOldLink, readRoute, enter, entry, rememberScroll, land } from './components/route';
import Header from './components/Header';
import Hero from './components/Hero';
import FirmSection from './components/FirmSection';
import ProjectsSection from './components/ProjectsSection';
import SignatureElementsSection from './components/SignatureElementsSection';
import CollaborationsSection from './components/CollaborationsSection';
import TestimonialsSection from './components/TestimonialsSection';
import PublicationsSection, { Publication } from './components/PublicationsSection';
import ContactSection, { ContactTab } from './components/ContactSection';
import NumbersBand from './components/NumbersBand';
import { DayToNight } from './components/ScrollCompare';
import Footer from './components/Footer';
import PhoneBar from './components/PhoneBar';
import { palmCursor } from './components/palm-cursor';
import ProjectDetail from './components/ProjectDetail';
import PublicationDetail from './components/PublicationDetail';
import HospitalityPage from './components/HospitalityPage';
import HospitalityTeaser from './components/HospitalityTeaser';

// The map is a separate file, so it never delays the first picture
const ReachSection = React.lazy(() => import('./components/ReachSection'));

const App: React.FC = () => {
  // Search State
  const [currentMatchIndex, setCurrentMatchIndex] = useState(0);
  const [totalMatches, setTotalMatches] = useState(0);
  const matchesRef = useRef<Range[]>([]);
  const toastRef = useRef<HTMLDivElement>(null);
  const toastTimeoutRef = useRef<number | null>(null);

  // Page state. Pages have their own links so they can be shared (see components/route.ts):
  //   /project/<slug>   one project (slugs are in data/projects.ts)
  //   /hospitality      hospitality & resorts page
  //   /careers          openings and the application form
  //   /contact          project enquiry form
  const [start] = useState(readRoute);
  const [activeProject, setActiveProject] = useState<Project | null>(start.project);
  const [activePublication, setActivePublication] = useState<Publication | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [displayContent, setDisplayContent] = useState<'home' | 'project' | 'publication' | 'hospitality'>(start.page);
  const shownPage = useRef(''); // what is on screen now, so the same page never fades out and in
  const fade = useRef(0);
  const [contactTab, setContactTab] = useState<ContactTab>(start.contact || 'project');

  const topOf = (id: string) => {
    const element = document.getElementById(id);
    return element ? element.getBoundingClientRect().top + window.scrollY - 100 : 0;
  };
  const scrollToId = (id: string) => {
    if (document.getElementById(id)) window.scrollTo({ top: Math.max(0, topOf(id)), behavior: 'smooth' });
  };

  // Show whatever the address bar asks for. target: part of the home page to open at.
  const applyRoute = (target?: string) => {
    const { page: next, project, contact } = readRoute();
    if (contact) setContactTab(contact);
    const page = next === 'project' ? `project/${project!.slug}` : next;
    const same = shownPage.current === page;
    const first = shownPage.current === '';
    shownPage.current = page;
    const spot = enter(next);
    const id = contact ? 'contact' : target;
    // Been here before: back to the same spot. New page: from the top, or at the part asked for.
    const settle = () => land(() => (spot !== undefined ? spot : next === 'home' && id ? topOf(id) : 0));

    const show = () => {
      setActiveProject(project);
      setActivePublication(null);
      setDisplayContent(next);
      setIsTransitioning(false);
      setTimeout(settle, 0);
    };

    if (first) {
      setTimeout(settle, 0);
    } else if (same) {
      if (spot !== undefined || id) settle();
    } else {
      clearTimeout(fade.current);
      setIsTransitioning(true);
      fade.current = window.setTimeout(show, 300);
    }
  };

  useEffect(() => {
    const forget = rememberScroll();
    applyRoute();
    const onHash = () => { acceptOldLink(); applyRoute(); };
    const onPop = () => {
      const s = window.history.state;
      if (s?.overlay || (s?.entry && s.entry === entry()?.entry)) return; // only a menu or picture was opened or closed
      applyRoute();
    };
    window.addEventListener('hashchange', onHash);
    window.addEventListener('popstate', onPop);
    return () => { forget(); window.removeEventListener('hashchange', onHash); window.removeEventListener('popstate', onPop); };
  }, []);

  useEffect(() => palmCursor(), []);

  const visit = (path: string, target?: string) => {
    window.history.pushState(null, '', path);
    applyRoute(target);
  };
  const goHome = (target: string) => visit('/', target);

  const openHospitality = () => {
    if (displayContent === 'hospitality') window.scrollTo({ top: 0, behavior: 'smooth' });
    else visit('/hospitality');
  };

  const openContact = (tab: ContactTab) => {
    if (displayContent !== 'home') {
      visit(tab === 'careers' ? '/careers' : '/contact');
      return;
    }
    setContactTab(tab);
    window.history.replaceState(window.history.state, '', tab === 'careers' ? '/careers' : '/');
    scrollToId('contact');
  };

  // Header navigation
  const scrollToSection = (id: string) => {
    if (id === 'contact' || id === 'careers') {
      openContact(id === 'careers' ? 'careers' : 'project');
      return;
    }
    if (id === 'hospitality') {
      openHospitality();
      return;
    }
    if (displayContent !== 'home') {
      goHome(id);
      return;
    }
    scrollToId(id);
  };

  const handleOpenProject = (project: Project) => {
    visit(`/project/${project.slug}`);
  };

  // Back to the list the reader came from, at the same spot
  const handleCloseDetail = () => {
    const steps = entry()?.depth || 0;
    if (steps) window.history.go(-steps);
    else goHome('projects');
  };
  // ---------------------------------------

  // Search marks words with the browser's own highlighter, so the page itself is never changed
  const paint = (name: string, ranges: Range[]) => {
    const w = window as any;
    if (!w.CSS?.highlights || !w.Highlight) return;
    if (ranges.length) w.CSS.highlights.set(name, new w.Highlight(...ranges));
    else w.CSS.highlights.delete(name);
  };

  const clearHighlights = () => {
    paint('sjaa-search', []);
    paint('sjaa-search-active', []);
    matchesRef.current = [];
    setTotalMatches(0);
    setCurrentMatchIndex(0);
  };

  // Show Toast
  const showToast = (message: string) => {
    if (toastRef.current) {
      toastRef.current.textContent = message;
      toastRef.current.classList.add('show');
      if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current);
      toastTimeoutRef.current = window.setTimeout(() => {
        if (toastRef.current) toastRef.current.classList.remove('show');
      }, 3000);
    }
  };

  // Highlight the current match
  const highlightCurrentMatch = (index: number) => {
    const current = matchesRef.current[index];
    if (!current) return;
    paint('sjaa-search-active', [current]);
    const top = current.getBoundingClientRect().top + window.pageYOffset - window.innerHeight / 3;
    window.scrollTo({ top, behavior: 'smooth' });
    // bring matches inside sideways-scrolling rows into view as well
    current.startContainer.parentElement?.closest('.snap-x > *')?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
  };

  const performSearch = (term: string) => {
    clearHighlights();
    const needle = term.trim().toLowerCase();
    if (!needle) return;

    const walker = document.createTreeWalker(document.querySelector('main') || document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: node =>
        node.parentElement?.closest('script,style,[aria-hidden="true"]') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT,
    });
    const found: Range[] = [];
    while (walker.nextNode()) {
      const text = (walker.currentNode.nodeValue || '').toLowerCase();
      for (let i = text.indexOf(needle); i !== -1; i = text.indexOf(needle, i + needle.length)) {
        const range = document.createRange();
        range.setStart(walker.currentNode, i);
        range.setEnd(walker.currentNode, i + needle.length);
        found.push(range);
      }
    }

    matchesRef.current = found;
    setTotalMatches(found.length);
    paint('sjaa-search', found);
    if (found.length > 0) {
      setCurrentMatchIndex(1);
      highlightCurrentMatch(0);
    } else {
      showToast('No matches found on this page.');
    }
  };

  const handleNext = () => {
    if (matchesRef.current.length === 0) return;
    const nextIndex = (currentMatchIndex % matchesRef.current.length);
    setCurrentMatchIndex(nextIndex + 1);
    highlightCurrentMatch(nextIndex);
  };

  const handlePrev = () => {
    if (matchesRef.current.length === 0) return;
    let prevIndex = (currentMatchIndex - 2 + matchesRef.current.length) % matchesRef.current.length;
    setCurrentMatchIndex(prevIndex + 1);
    highlightCurrentMatch(prevIndex);
  };

  const handleClear = () => {
    clearHighlights();
  };

  return (
    <div className="min-h-screen flex flex-col w-full overflow-x-clip bg-white">
      <Header 
        onNavigate={scrollToSection} 
        onSearch={performSearch}
        onNext={handleNext}
        onPrev={handlePrev}
        onClear={handleClear}
        currentMatch={currentMatchIndex}
        totalMatches={totalMatches}
        onOpenProject={handleOpenProject}
        solid={displayContent === 'project' || displayContent === 'publication'}
      />
      
      <div id="search-toast" ref={toastRef}>No matches found on page.</div>

      {/* Transition Wrapper */}
      <main className={`flex-grow pt-24 transition-opacity duration-300 ease-in-out ${isTransitioning ? 'opacity-0' : 'opacity-100'}`}>
        {displayContent === 'project' && activeProject && (
          <ProjectDetail 
            key={activeProject.slug}
            project={activeProject} 
            onOpenProject={handleOpenProject}
            onBack={handleCloseDetail}
            backLabel={entry()?.list === 'hospitality' ? 'Back to Hospitality' : 'Back to Projects'}
          />
        )}
        
        {displayContent === 'publication' && activePublication && (
          <PublicationDetail 
            publication={activePublication}
            onBack={handleCloseDetail}
          />
        )}

        {displayContent === 'hospitality' && (
          <HospitalityPage onOpenProject={handleOpenProject} onBack={() => goHome('projects')} />
        )}

        {displayContent === 'home' && (
          <>
            <Hero id="home" onSeeWork={() => scrollToId('projects')} onDiscuss={() => openContact('project')} onOpenProject={handleOpenProject} />
            <NumbersBand />
            <ProjectsSection id="projects" onProjectClick={handleOpenProject} />
            <HospitalityTeaser id="hospitality-teaser" onOpen={openHospitality} />
            <DayToNight
              label="Day to night"
              title="Designed for the day, and for the evening."
              text="Glass Haven, Jaipur, photographed from the same spot. Scroll to bring the lights on."
              action="See Glass Haven"
              onAction={() => handleOpenProject(findProject('glass-haven')!)}
              day={{ src: '/images/projects/glass-haven-day.webp', alt: 'Glass Haven garden and pavilions by day' }}
              night={{ src: '/images/projects/glass-haven-night.webp', alt: 'The same garden lit at night' }}
            />
            <FirmSection id="firm" />
            <React.Suspense fallback={<div id="reach" className="min-h-[1250px] lg:min-h-[720px]" />}><ReachSection id="reach" /></React.Suspense>
            <SignatureElementsSection id="elements" />
            <CollaborationsSection id="collaborations" />
            <TestimonialsSection id="testimonials" />
            <ContactSection id="contact" tab={contactTab} onTab={setContactTab} />
          </>
        )}
      </main>
      <PhoneBar page={displayContent} onWork={() => (displayContent === 'home' ? scrollToId('projects') : goHome('projects'))} onEnquire={() => openContact('project')} />
      <Footer roomForBar={displayContent !== 'home'} />
    </div>
  );
};

export default App;