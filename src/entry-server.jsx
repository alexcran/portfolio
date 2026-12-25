import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import App from './App';
import ScrollToTop from './components/ScrollToTop';

export { getSeo, paths, SITE_NAME, SITE_URL } from './lib/seo';

// Must render the same tree as main.jsx so the browser can hydrate it.
export function render(url) {
  return renderToString(
    <React.StrictMode>
      <StaticRouter location={url}>
        <ScrollToTop />
        <App />
      </StaticRouter>
    </React.StrictMode>
  );
}
