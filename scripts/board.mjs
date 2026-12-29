// Lists every project's thumbnail in website order (used to judge the grid at one glance).
import { build } from 'vite';
const r = await build({ configFile: false, logLevel: 'silent', build: { write: false, minify: false, lib: { entry: 'data/projects.ts', formats: ['es'], fileName: 'p' } } });
const m = await import('data:text/javascript,' + encodeURIComponent(r[0].output[0].code));
console.log(JSON.stringify(m.projects.map(p => ({ t: p.title, i: p.image, g: p.gallery, c: p.category, prop: !!p.proposal }))));
