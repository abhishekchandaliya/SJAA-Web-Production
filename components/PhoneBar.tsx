import React, { useEffect, useState } from 'react';

// Three thumb-reach actions on phones. Appears after the hero, steps aside at the contact form.
const PhoneBar: React.FC<{ onWork: () => void; onEnquire: () => void; page: string }> = ({ onWork, onEnquire, page }) => {
  const [show, setShow] = useState(false);
  useEffect(() => {
    let raf = 0;
    const read = () => {
      raf = 0;
      const contact = document.getElementById('contact');
      const atContact = !!contact && contact.getBoundingClientRect().top < window.innerHeight * 0.8;
      setShow(window.scrollY > window.innerHeight * 0.7 && !atContact);
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(read); };
    read();
    window.addEventListener('scroll', on, { passive: true });
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', on); };
  }, [page]);
  const cls = 'flex-1 h-14 flex items-center justify-center font-sans text-xs font-medium uppercase tracking-widest';
  return (
    <nav
      aria-label="Quick actions"
      inert={!show}
      className={`md:hidden fixed bottom-0 inset-x-0 z-40 flex bg-white/95 backdrop-blur-md border-t border-brand-grey/10 text-brand-grey transition-transform duration-500 pb-[env(safe-area-inset-bottom)] ${show ? 'translate-y-0' : 'translate-y-full'}`}
    >
      <button onClick={onWork} className={cls}>Our work</button>
      <a href="https://wa.me/919314622669" target="_blank" rel="noopener noreferrer" className={`${cls} border-x border-brand-grey/10`}>WhatsApp</a>
      <button onClick={onEnquire} className={`${cls} bg-brand-red text-white`}>Enquire</button>
    </nav>
  );
};

export default PhoneBar;
