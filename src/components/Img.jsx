import React from 'react';

// Imagen de /showcase con versión ligera para tamaños chicos (archivo-sm.webp).
// `sizes`: ancho al que se ve, para que el navegador elija la más pequeña que alcance.
const FULL = { elypse: 476, monterrey: 475, onebell: 525, renters: 467 };

export default function Img({ src, sizes = '300px', ...rest }) {
  const name = src.match(/\/showcase\/(.+)\.webp$/)?.[1];
  if (!name) return <img src={src} {...rest} />;
  const full = FULL[name] || 1024;
  const small = full < 600 ? 320 : 480;
  return (
    <img
      src={src}
      srcSet={`/showcase/${name}-sm.webp ${small}w, ${src} ${full}w`}
      sizes={sizes}
      decoding="async"
      {...rest}
    />
  );
}
