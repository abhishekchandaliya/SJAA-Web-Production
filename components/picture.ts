import widths from '../data/image-widths.json';
import captions from '../data/captions.json';

// Everything the site knows about a picture file, in one place. Also used by vite.config.ts.

const keyOf = (src: string) => src.replace('/images/', '');

/** One line about the picture, from data/captions.json. */
export const captionOf = (src: string): string => (captions as Record<string, string>)[keyOf(src)] || '';

/** The sizes a picture exists in, for the browser to choose from. */
export const srcSetOf = (src: string) => {
  const key = keyOf(src);
  const w = (widths as Record<string, number>)[key];
  // Commas and spaces have a meaning in srcset, so file names are encoded
  const file = (d: string, s: number) => (w > s ? `${encodeURI(`/images/${d}/${key}`)} ${s}w, ` : '');
  return w ? `${file('xs', 480)}${file('sm', 800)}${file('md', 1280)}${encodeURI(src)} ${w}w` : undefined;
};

/** The smallest copy, shown for a moment behind a large picture while it loads. */
export const tinyOf = (src: string) => encodeURI((widths as Record<string, number>)[keyOf(src)] ? `/images/xs/${keyOf(src)}` : src);

/** Width of the main picture on a project page (the same words are used to fetch it early). */
export const MAIN_SIZES = '(min-width: 1400px) 1280px, 100vw';
/** Gallery pictures. A phone screen is so fine that two thirds of its width in dots already looks sharp, at half the weight. */
export const GALLERY_SIZES = '(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 68vw';

const asked = new Set<string>();
/** Fetch a picture before it is needed, for example when the mouse or finger reaches its card. */
export const fetchEarly = (src: string, sizes: string) => {
  const c = (navigator as any).connection;
  if (asked.has(src) || c?.saveData) return;
  asked.add(src);
  const im = new Image();
  im.sizes = sizes;
  im.srcset = srcSetOf(src) || '';
  im.src = src;
};
