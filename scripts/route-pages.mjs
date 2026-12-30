/**
 * Gives every route its own copy of index.html, run after `ng build`. The
 * server only sends files that exist, so without a copy a direct link such as
 * /startdesk/privacy is a 404, while links clicked on the site work.
 */
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';

const site = new URL('../dist/janton-dev/browser/', import.meta.url);
const routes = readFileSync(new URL('../src/app/app.routes.ts', import.meta.url), 'utf8');
const paths = [...routes.matchAll(/path: '([^'*:]+)'/g)].map(([, path]) => path);
if (paths.length === 0) throw new Error('No routes found in src/app/app.routes.ts');

for (const path of paths) {
  mkdirSync(new URL(`${path}/`, site), { recursive: true });
  copyFileSync(new URL('index.html', site), new URL(`${path}/index.html`, site));
}
console.log(`Pages for direct links: ${paths.map((path) => `/${path}`).join(', ')}`);
