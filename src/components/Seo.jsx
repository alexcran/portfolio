import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getSeo } from '../lib/seo';

function setTag(selector, tagName, attributes) {
  let el = document.head.querySelector(selector);
  if (!attributes) {
    el?.remove();
    return;
  }
  if (!el) {
    el = document.createElement(tagName);
    document.head.appendChild(el);
  }
  Object.entries(attributes).forEach(([key, value]) => el.setAttribute(key, value));
}

// The first page load gets its head tags from the prerendered HTML
// (scripts/prerender.mjs). This keeps them right as visitors move between pages.
export default function Seo() {
  const { pathname } = useLocation();

  useEffect(() => {
    const { title, description, url, noindex } = getSeo(pathname);
    document.title = title;
    setTag('meta[name="description"]', 'meta', { name: 'description', content: description });
    setTag('link[rel="canonical"]', 'link', url && { rel: 'canonical', href: url });
    setTag('meta[name="robots"]', 'meta', noindex && { name: 'robots', content: 'noindex' });
  }, [pathname]);

  return null;
}
