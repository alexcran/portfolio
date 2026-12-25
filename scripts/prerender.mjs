// Runs after `vite build`. Writes one HTML file per page, with its own head tags
// and text, so search engines and link previews don't need to run JavaScript.
// Also writes 404.html and sitemap.xml. New projects are picked up automatically.
//
// Preview image for a project: public/og/<project id>.jpg (1200x630) if it exists,
// then the project's heroImage, then public/og/home.jpg.
import { existsSync } from 'node:fs';
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { build } from 'vite';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const ssrDir = join(root, 'dist-ssr');

await build({
  root,
  logLevel: 'warn',
  build: { ssr: 'src/entry-server.jsx', outDir: ssrDir, emptyOutDir: true, copyPublicDir: false },
});
const { render, getSeo, paths, SITE_NAME, SITE_URL } = await import(
  pathToFileURL(join(ssrDir, 'entry-server.js')).href
);

const escape = (text) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function previewImage(project) {
  const custom = project && `/og/${project.id}.jpg`;
  if (custom && existsSync(join(dist, custom))) return { src: custom, sized: true };
  if (project?.heroImage) return { src: project.heroImage, sized: false };
  return { src: '/og/home.jpg', sized: true };
}

function headTags(seo) {
  const tags = [
    `<title>${escape(seo.title)}</title>`,
    `<meta name="description" content="${escape(seo.description)}" />`,
  ];
  if (seo.noindex) return [...tags, '<meta name="robots" content="noindex" />'];

  const image = previewImage(seo.project);
  const og = {
    'og:type': seo.type ?? 'website',
    'og:site_name': SITE_NAME,
    'og:title': seo.title,
    'og:description': seo.description,
    'og:url': seo.url,
    'og:image': SITE_URL + image.src,
    ...(image.sized && { 'og:image:width': '1200', 'og:image:height': '630' }),
    'og:image:alt': seo.project?.title ?? SITE_NAME,
  };
  return [
    ...tags,
    `<link rel="canonical" href="${escape(seo.url)}" />`,
    ...Object.entries(og).map(([key, value]) => `<meta property="${key}" content="${escape(value)}" />`),
    '<meta name="twitter:card" content="summary_large_image" />',
  ];
}

function replaceOnce(html, pattern, value) {
  if (!pattern.test(html)) throw new Error(`index.html no longer contains ${pattern}`);
  return html.replace(pattern, () => value);
}

const template = await readFile(join(dist, 'index.html'), 'utf8');

async function writePage(path, file) {
  let html = replaceOnce(template, /\s*<meta name="description"[^>]*>/, '');
  html = replaceOnce(html, /<title>.*?<\/title>/s, headTags(getSeo(path)).join('\n    '));
  html = replaceOnce(html, /<div id="root"><\/div>/, `<div id="root">${render(path)}</div>`);
  await mkdir(dirname(join(dist, file)), { recursive: true });
  await writeFile(join(dist, file), html);
}

for (const path of paths) {
  await writePage(path, path === '/' ? 'index.html' : `${path.slice(1)}.html`);
}
await writePage('/404', '404.html');

const urls = paths.map((path) => `  <url><loc>${escape(getSeo(path).url)}</loc></url>`);
await writeFile(
  join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`
);

await rm(ssrDir, { recursive: true, force: true });
console.log(`Prerendered ${paths.length} pages, 404.html, and sitemap.xml`);
