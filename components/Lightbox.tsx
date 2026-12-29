import { Pic, srcSetOf } from './motion';
import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

/** The phone's Back button closes an overlay instead of leaving the page. */
export function useBackToClose(open: boolean, close: () => void) {
  const closeRef = useRef(close);
  closeRef.current = close;
  const token = useRef('');
  const undo = useRef(0);
  useEffect(() => {
    if (!open) return;
    clearTimeout(undo.current);
    if (!token.current || window.history.state?.overlay !== token.current) {
      token.current = `${Date.now()}-${Math.random()}`;
      window.history.pushState({ overlay: token.current }, '');
    }
    const onPop = () => {
      if (window.history.state?.overlay === token.current) return; // an overlay above this one was closed
      closeRef.current();
    };
    window.addEventListener('popstate', onPop);
    return () => {
      window.removeEventListener('popstate', onPop);
      // Closed with the X or Escape: take our own history step away again
      undo.current = window.setTimeout(() => {
        if (window.history.state?.overlay === token.current) window.history.back();
      }, 0);
    };
  }, [open]);
}

interface Props {
  images: string[];
  title: string;
  index: number;
  onIndex: (i: number) => void;
  onClose: () => void;
}

const Lightbox: React.FC<Props> = ({ images, title, index, onIndex, onClose }) => {
  const touchX = useRef<number | null>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const many = images.length > 1;
  const next = () => onIndex((index + 1) % images.length);
  const prev = () => onIndex((index - 1 + images.length) % images.length);

  useBackToClose(true, onClose);

  useEffect(() => {
    const before = document.activeElement as HTMLElement | null;
    closeBtn.current?.focus();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = overflow; before?.focus?.(); };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { e.stopImmediatePropagation(); onClose(); }
      if (many && e.key === 'ArrowRight') next();
      if (many && e.key === 'ArrowLeft') prev();
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  });

  // Fetch the neighbours so next and previous are instant
  useEffect(() => {
    [index + 1, index - 1 + images.length].forEach(i => { const im = new Image(), src = images[i % images.length]; im.sizes = '100vw'; im.srcset = srcSetOf(src) || ''; im.src = src; });
  }, [index, images]);

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${title}, picture ${index + 1} of ${images.length}`}
      className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/95 backdrop-blur-md p-4 animate-fade-in"
      onClick={onClose}
      onTouchStart={e => { touchX.current = e.touches[0].clientX; }}
      onTouchEnd={e => {
        if (touchX.current === null || !many) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        touchX.current = null;
        if (Math.abs(dx) > 50) (dx < 0 ? next : prev)();
      }}
    >
      <button ref={closeBtn} onClick={onClose} className="absolute top-6 right-6 z-[110] p-2 text-white/60 hover:text-white rounded-full" aria-label="Close">
        <X size={32} strokeWidth={1.5} />
      </button>
      {many && (
        <>
          <button onClick={e => { e.stopPropagation(); prev(); }} className="absolute left-3 md:left-6 z-[110] p-3 text-white/60 hover:text-white bg-white/5 hover:bg-white/10 rounded-full" aria-label="Previous picture">
            <ChevronLeft size={28} strokeWidth={1.5} />
          </button>
          <button onClick={e => { e.stopPropagation(); next(); }} className="absolute right-3 md:right-6 z-[110] p-3 text-white/60 hover:text-white bg-white/5 hover:bg-white/10 rounded-full" aria-label="Next picture">
            <ChevronRight size={28} strokeWidth={1.5} />
          </button>
        </>
      )}
      <Pic key={images[index]} src={images[index]} width={undefined} height={undefined} style={{ backgroundColor: 'transparent' }} loading="eager" alt={`${title}, picture ${index + 1}`} className="max-w-full max-h-[88vh] object-contain select-none animate-fade-in" onClick={e => e.stopPropagation()} />
      {many && (
        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 text-white/60 text-xs font-sans tracking-widest">
          {index + 1} / {images.length}
        </div>
      )}
    </div>,
    document.body
  );
};

export default Lightbox;
