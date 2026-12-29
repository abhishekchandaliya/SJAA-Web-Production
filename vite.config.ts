import fs from 'fs';
import path from 'path';
import { createServer, defineConfig, Plugin } from 'vite';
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

// Who we are, in the form search engines read (schema.org)
const firm = {
  '@context': 'https://schema.org', '@type': 'ProfessionalService', '@id': `${SITE}/#firm`,
  name: 'Shree Jinendra Architect & Associates', alternateName: 'SJAA', url: `${SITE}/`,
  logo: `${SITE}/images/logo/sjaa-logo.png`, image: `${SITE}/images/og-image.jpg`,
  description: 'Landscape architecture, architecture and interior design studio in Jaipur, for hotels, resorts, townships and private estates.',
  telephone: '+91-93146-22669', email: 'info@shreejinendra.com', foundingDate: '2008',
  founder: { '@type': 'Person', name: 'Ar. Abhishek Chandaliya' },
  address: { '@type': 'PostalAddress', streetAddress: 'C-86C, Nandkishore Pareek Marg, near Kanoria College, Bapu Nagar', addressLocality: 'Jaipur', addressRegion: 'Rajasthan', postalCode: '302015', addressCountry: 'IN' },
  hasMap: `${SITE}/map`, areaServed: ['Jaipur', 'Rajasthan', 'India'],
  sameAs: ['https://www.instagram.com/shreejinendra/', 'https://www.linkedin.com/company/shreejinendra'],
};
const facts = (...x: object[]) => x.map(o => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`).join('');
// Without scripts nothing uncovers itself, so show it at once
const PLAIN = '<noscript><style>.rise>span{transform:none!important}.uncover>.uncover-inner{clip-path:none!important}#root .opacity-0,.drop-pic{opacity:1!important}</style></noscript>';

// Every project and page gets its own address (/project/<slug>) with its own title, words and picture,
// so a link from the firm profile, WhatsApp, LinkedIn or Google opens and previews that project.
const ownPages = (): Plugin => {
  let out = 'dist';
  return {
    name: 'own-pages',
    apply: 'build',
    configResolved(c) { out = path.resolve(c.root, c.build.outDir); },
    async closeBundle() {
      const maker = await createServer({ configFile: false, root: __dirname, server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom', logLevel: 'error', optimizeDeps: { noDiscovery: true } });
      const { readyPage } = await maker.ssrLoadModule('/scripts/ready-page.tsx');
      const fill = async (html: string, at: string, about: string) => { const words = await readyPage(at); return html.replace('</head>', () => `${about}${PLAIN}</head>`).replace('<div id="root"></div>', () => `<div id="root">${words}</div>`); };
      // Visitor counting by Vercel, without cookies. Works once Web Analytics is switched on in the Vercel dashboard.
      const home = fs.readFileSync(path.join(out, 'index.html'), 'utf8').replace('</head>', () => '<script defer src="/_vercel/insights/script.js"></script></head>');
      const pages = [
        ...projects.map(p => ({ at: `project/${p.slug}`, title: `${p.title}, ${p.location} | SJAA`, text: short(p.description), image: `/images/share/${p.slug}.jpg`, first: early(p.image, MAIN_SIZES), about: facts(
          { '@context': 'https://schema.org', '@type': 'CreativeWork', name: p.title, description: p.description, url: `${SITE}/project/${p.slug}`, image: SITE + encodeURI(p.image), locationCreated: { '@type': 'Place', name: p.location }, creator: { '@id': `${SITE}/#firm`, '@type': 'ProfessionalService', name: firm.name } },
          { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'SJAA', item: `${SITE}/` }, { '@type': 'ListItem', position: 2, name: p.title, item: `${SITE}/project/${p.slug}` }] },
        ) })),
        { at: 'hospitality', title: 'Hospitality & Resort Landscapes | SJAA', text: 'Landscapes for hotels, resorts and wellness retreats: arrival courts, event lawns, pools, wellness gardens and heritage craft, by one studio in Jaipur.', image: '/images/og-image.jpg' },
        { at: 'careers', title: 'Careers at SJAA, Jaipur', text: 'Openings for architects, landscape architects, interior designers, draftspersons and architectural interns at SJAA, Jaipur.', image: '/images/og-image.jpg' },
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
        fs.writeFileSync(path.join(out, p.at, 'index.html'), await fill('first' in p ? withEarly(html, p.first as string) : html, `/${p.at}`, 'about' in p ? p.about as string : facts(firm)));
      }
      fs.writeFileSync(path.join(out, 'index.html'), await fill(withEarly(home, early(heroSlides[0].image, '100vw')), '/', facts(firm)));
      await maker.close();
      const urls = ['', ...pages.map(p => p.at)].map(u => `  <url><loc>${SITE}/${u}</loc></url>`).join('\n');
      fs.writeFileSync(path.join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
    },
  };
};

// The same protections as on the live site, so 'vite preview' tests them
const protections = Object.fromEntries(JSON.parse(fs.readFileSync(path.join(__dirname, 'vercel.json'), 'utf8')).headers.find((h: any) => h.source === '/(.*)').headers.map((h: any) => [h.key, h.value]));

export default defineConfig({
  preview: { headers: protections },
  server: { port: 3000, host: '0.0.0.0' },
  plugins: [react(), ownPages()],
  resolve: { alias: { '@': path.resolve(__dirname, '.') } },
});
