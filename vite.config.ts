import fs from 'fs';
import path from 'path';
import { defineConfig, Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { projects } from './data/projects';
import { heroSlides } from './data/hero';
import { srcSetOf, MAIN_SIZES } from './components/picture';

const SITE = 'https://www.shreejinendra.com';
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
// The first picture of a page is asked for before any code runs
const early = (src: string, sizes: string) => `<link rel="preload" as="image" href="${encodeURI(src)}" imagesrcset="${srcSetOf(src) || ''}" imagesizes="${sizes}" fetchpriority="high">`;
const withEarly = (html: string, tag: string) => html.replace('</title>', () => `</title>\n    ${tag}`);
const short = (s: string) => (s.length > 160 ? s.slice(0, 157).replace(/\s+\S*$/, '') + '...' : s);

// Every project and page gets its own address (/project/<slug>) with its own title, words and picture,
// so a link from the firm profile, WhatsApp, LinkedIn or Google opens and previews that project.
const ownPages = (): Plugin => {
  let out = 'dist';
  return {
    name: 'own-pages',
    apply: 'build',
    configResolved(c) { out = path.resolve(c.root, c.build.outDir); },
    closeBundle() {
      const home = fs.readFileSync(path.join(out, 'index.html'), 'utf8');
      const pages = [
        ...projects.map(p => ({ at: `project/${p.slug}`, title: `${p.title}, ${p.location} | SJAA`, text: short(p.description), image: `/images/share/${p.slug}.jpg`, first: early(p.image, MAIN_SIZES) })),
        { at: 'hospitality', title: 'Hospitality & Resort Landscapes | SJAA', text: 'Landscapes for hotels, resorts and wellness retreats: arrival courts, event lawns, pools, wellness gardens and heritage craft, by one studio in Jaipur.', image: '/images/og-image.jpg' },
        { at: 'careers', title: 'Careers at SJAA, Jaipur', text: 'Openings for architects, landscape architects, interior designers, draftspersons and interns at SJAA, Jaipur.', image: '/images/og-image.jpg' },
        { at: 'contact', title: 'Contact SJAA, Jaipur', text: 'Start a landscape, architecture or interior design project with SJAA, Jaipur.', image: '/images/og-image.jpg' },
      ];
      for (const p of pages) {
        const url = `${SITE}/${p.at}`;
        const html = home
          .replace(/<title>.*?<\/title>/, () => `<title>${esc(p.title)}</title>`)
          .replace(/(<meta name="title" content=")[^"]*/, (_, a) => a + esc(p.title))
          .replace(/(<meta name="description" content=")[^"]*/, (_, a) => a + esc(p.text))
          .replace(/(<link rel="canonical" href=")[^"]*/, (_, a) => a + url)
          .replace(/((?:og|twitter):url" content=")[^"]*/g, (_, a) => a + url)
          .replace(/((?:og|twitter):title" content=")[^"]*/g, (_, a) => a + esc(p.title))
          .replace(/((?:og|twitter):description" content=")[^"]*/g, (_, a) => a + esc(p.text))
          .replace(/((?:og|twitter):image" content=")[^"]*/g, (_, a) => a + SITE + p.image);
        fs.mkdirSync(path.join(out, p.at), { recursive: true });
        fs.writeFileSync(path.join(out, p.at, 'index.html'), 'first' in p ? withEarly(html, p.first as string) : html);
      }
      fs.writeFileSync(path.join(out, 'index.html'), withEarly(home, early(heroSlides[0].image, '100vw')));
      const urls = ['', ...pages.map(p => p.at)].map(u => `  <url><loc>${SITE}/${u}</loc></url>`).join('\n');
      fs.writeFileSync(path.join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
    },
  };
};

export default defineConfig({
  server: { port: 3000, host: '0.0.0.0' },
  plugins: [react(), ownPages()],
  resolve: { alias: { '@': path.resolve(__dirname, '.') } },
});
