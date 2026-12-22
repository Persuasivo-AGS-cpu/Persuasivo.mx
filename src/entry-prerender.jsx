import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App.jsx';
import { pages, findPage } from './pages.jsx';

export const preloadAll = () => Promise.all(pages.map((p) => p.View.preload()));

export function render(url) {
  const html = renderToString(
    <React.StrictMode>
      <StaticRouter location={url}><App /></StaticRouter>
    </React.StrictMode>,
    { progressiveChunkSize: Infinity },
  );
  // React entrega primero las etiquetas de <head>; el resto es el contenido.
  const head = html.match(/^(?:<title[^>]*>[^<]*<\/title>|<(?:meta|link)\b[^>]*>)*/)[0];
  return { head, body: html.slice(head.length), file: findPage(url).View.file };
}
