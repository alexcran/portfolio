import { projects } from './projects';

export const SITE_URL = 'https://alexcranstoun.com';
export const SITE_NAME = 'Alex Cranstoun';

const pages = {
  '/': {
    title: 'Alex Cranstoun | Designer, Photographer, and Communicator',
    description:
      'Alex Cranstoun is a designer, photographer, writer, and communicator based in Seattle. Selected work in graphic design, brand identity, photography, and internal communications.',
  },
  '/resume': {
    title: 'Resume | Alex Cranstoun',
    description:
      'Resume of Alex Cranstoun, a Seattle-based designer, photographer, writer, and communicator with experience in internal communications, graphic design, and publications.',
  },
  '/colophon': {
    title: 'Colophon | Alex Cranstoun',
    description: 'The typefaces, colors, and design decisions behind alexcranstoun.com.',
  },
};

for (const project of projects) {
  pages[`/work/${project.id}`] = {
    title: `${project.title} | Alex Cranstoun`,
    // Descriptions may contain Markdown emphasis, which has no place in a meta tag.
    description: (project.description ?? '').replace(/\*/g, ''),
    type: 'article',
    project,
  };
}

const notFound = {
  title: 'Page not found | Alex Cranstoun',
  description: 'This page does not exist.',
  noindex: true,
};

// Every real page on the site; used for prerendering and the sitemap.
export const paths = Object.keys(pages);

export function getSeo(pathname) {
  const path = pathname.replace(/\/+$/, '') || '/';
  const page = pages[path];
  return page
    ? { ...page, path, url: `${SITE_URL}${path}` }
    : { ...notFound, path, url: null };
}
