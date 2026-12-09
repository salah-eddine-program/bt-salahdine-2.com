import { readdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
const dist = path.resolve('dist');
const aliases = [
  'project/control-pump.html', 'project/solar-pump.html',
  'en/project/control-pump.html', 'en/project/solar-pump.html',
  'fr/project/control-pump.html', 'fr/project/solar-pump.html',
];
const dynamicCollections = [
  ['project', 'projects', 'ar'], ['en/project', 'projects', 'en'], ['fr/project', 'projects', 'fr'],
  ['journal', 'journal', 'ar'], ['en/journal', 'journal', 'en'], ['fr/journal', 'journal', 'fr'],
];
for (const [route, collection, language] of dynamicCollections) {
  const sourceDir = path.resolve('src/content', collection);
  const knownSlugs = new Set();
  for (const file of await readdir(sourceDir, { withFileTypes: true }).catch((error) => {
    if (error.code === 'ENOENT') { console.warn(`Content directory ${path.relative(process.cwd(), sourceDir)} not found; treating "${collection}" as empty.`); return []; }
    throw error;
  })) {
    if (!file.isFile() || !file.name.endsWith('.md')) continue;
    const content = await readFile(path.join(sourceDir, file.name), 'utf8');
    const declaredLanguage = content.match(/^lang:\s*['"]?(ar|fr|en)['"]?\s*$/m)?.[1] ?? 'ar';
    if (declaredLanguage === language) knownSlugs.add(file.name.slice(0, -3));
  }
  const routeDir = path.join(dist, route);
  for (const child of await readdir(routeDir, { withFileTypes: true }).catch(() => [])) {
    if (!child.isDirectory() || child.name.endsWith('.html') || knownSlugs.has(child.name)) continue;
    const orphan = path.join(routeDir, child.name);
    try { await readFile(path.join(orphan, 'index.html')); await rm(orphan, { recursive: true, force: true }); }
    catch { /* Keep non-page asset folders untouched. */ }
  }
}
for (const alias of aliases) {
  const routeDir = path.join(dist, alias);
  const html = await readFile(path.join(routeDir, 'index.html')).catch(() => null);
  if (!html) { console.warn(`Alias route ${alias} was not generated; skipping.`); continue; }
  await rm(routeDir, { recursive: true, force: true });
  await writeFile(path.join(dist, alias), html);
}
const urls = [];
async function walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const absolute = path.join(dir, entry.name);
    if (entry.isDirectory()) await walk(absolute);
    else if (entry.name === 'index.html') {
      const rel = path.relative(dist, absolute).split(path.sep).join('/');
      if (!rel.startsWith('legacy/') && !rel.startsWith('404')) {
        const clean = rel === 'index.html' ? '/' : `/${rel.slice(0, -'index.html'.length)}`;
        urls.push(clean);
      }
    } else if (entry.name.endsWith('.html') && !absolute.includes(`${path.sep}legacy${path.sep}`) && entry.name !== '404.html') {
      urls.push(`/${path.relative(dist, absolute).split(path.sep).join('/')}`);
    }
  }
}
await walk(dist);
const base = 'https://salah-eddine-program.github.io/bt-salahdine.com';
const entries = [...new Set(urls)].sort().map((url) => `  <url><loc>${base}${url === '/' ? '/' : url}</loc></url>`).join('\n');
await writeFile(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`);
console.log(`Normalized ${aliases.length} .html compatibility routes and wrote ${new Set(urls).size} sitemap URLs.`);
