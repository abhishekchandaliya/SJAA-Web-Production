import { findProject, Project } from '../data/projects';

// Every page has its own clean address: /project/<slug>, /hospitality, /careers, /contact.
// Old addresses with a # (/#/project/<slug>) still work: they are turned into the clean one.

export type Page = 'home' | 'project' | 'hospitality';
export interface Route { page: Page; project: Project | null; contact: 'project' | 'careers' | null }

const SITE = 'https://www.shreejinendra.com';
const OLD = /^#?\/?(?:#|%23)?\/?(project\/[^/]+|hospitality|careers|contact)\/?$/i;

/** Turn an old # address into the clean one. Call before reading the address. */
export function acceptOldLink() {
  const { hash, pathname } = window.location;
  const m = OLD.exec(hash) || (/^\/(?:#|%23)/.test(pathname) ? OLD.exec(pathname) : null);
  if (m) window.history.replaceState(null, '', `/${m[1]}`);
}

/** Set only while the build writes the ready-made pages, where there is no browser. */
let builtPath = '/';
export const setBuiltPath = (p: string) => { builtPath = p; };

export const shortLink = (path: string) => `${typeof window === 'undefined' ? SITE : window.location.origin}/${path}`;

export function readRoute(): Route {
  const path = (typeof window === 'undefined' ? builtPath : window.location.pathname).replace(/\/+$/, '').toLowerCase();
  if (path.startsWith('/project/')) {
    let slug = path.slice('/project/'.length);
    try { slug = decodeURIComponent(slug); } catch { /* keep as typed */ }
    const project = findProject(slug) || null;
    return { page: project ? 'project' : 'home', project, contact: null };
  }
  if (path === '/hospitality') return { page: 'hospitality', project: null, contact: null };
  return { page: 'home', project: null, contact: path === '/careers' ? 'careers' : path === '/contact' ? 'project' : null };
}

/** For real links: a plain click stays inside the site; Ctrl-click, middle click and search engines use the address. */
export const plainClick = (go: () => void) => (e: { metaKey: boolean; ctrlKey: boolean; shiftKey: boolean; button: number; preventDefault: () => void }) => {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
  e.preventDefault();
  go();
};

// ---- Coming back to a page returns the reader to the exact spot they left ----

interface Entry { entry: string; depth: number; list: 'home' | 'hospitality' }
const KEY = 'sjaa-spots';
let spots: Record<string, number> = {};
try { spots = JSON.parse(sessionStorage.getItem(KEY) || '{}'); } catch { /* private mode */ }
let now: Entry | null = null;
let shown: Page | null = null;

/** Note which history entry we are on. Returns the remembered scroll position if we have been here before. */
export function enter(page: Page): number | undefined {
  const known = window.history.state as Entry | null;
  if (known?.entry) {
    now = known;
    shown = page;
    return spots[known.entry];
  }
  // depth: how many steps back the list of projects is (0 = opened from a link, there is no list to go back to)
  const fromProject = shown === 'project';
  const depth = page !== 'project' || !shown ? 0 : fromProject ? (now?.depth ? now.depth + 1 : 0) : 1;
  const list = page !== 'project' || !shown ? 'home' : fromProject ? now?.list || 'home' : (shown as 'home' | 'hospitality');
  now = { entry: `${Date.now()}-${Math.round(Math.random() * 1e6)}`, depth, list };
  shown = page;
  window.history.replaceState(now, '');
  return undefined;
}

export const entry = () => now;

/** Remember the reading position while scrolling. */
export function rememberScroll(): () => void {
  if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual';
  let waiting = 0;
  const save = () => {
    waiting = 0;
    if (!now || document.body.style.overflow === 'hidden') return;
    spots[now.entry] = Math.round(window.scrollY);
    try { sessionStorage.setItem(KEY, JSON.stringify(spots)); } catch { /* private mode */ }
  };
  const on = () => { if (!waiting) waiting = window.setTimeout(save, 120); };
  window.addEventListener('scroll', on, { passive: true });
  return () => { clearTimeout(waiting); window.removeEventListener('scroll', on); };
}

/** Go to a position at once and hold it while the page above settles, unless the reader takes over. */
export function land(where: () => number) {
  const put = () => window.scrollTo({ top: Math.max(0, where()), behavior: 'instant' as ScrollBehavior });
  put();
  const timers = [60, 200, 500, 1000].map(t => window.setTimeout(put, t));
  const events = ['wheel', 'touchstart', 'keydown', 'pointerdown'];
  const stop = () => { timers.forEach(clearTimeout); events.forEach(e => window.removeEventListener(e, stop)); };
  events.forEach(e => window.addEventListener(e, stop, { passive: true }));
  timers.push(window.setTimeout(stop, 1100));
}
