// Run after adding a project:  node scripts/share-images.mjs
// Lists each project's main picture for scripts/share-images.py, which makes the 1200 x 630 link previews.
import { createServer } from 'vite';
const s = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' });
const { projects } = await s.ssrLoadModule('/data/projects.ts');
console.log(JSON.stringify(projects.map(p => [p.slug, p.image])));
await s.close();
