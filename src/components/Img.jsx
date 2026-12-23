import React from 'react';

// Imagen de /showcase con versión ligera para tamaños chicos (archivo-sm.webp).
// `sizes`: ancho al que se ve, para que el navegador elija la más pequeña que alcance.
// p-* son capturas de celular (600 px) y w-* de computadora (1280 px).
const FULL = { onebell: 525 };

export default function Img({ src, sizes = '300px', ...rest }) {
  const name = src.match(/\/showcase\/(.+)\.webp$/)?.[1];
  if (!name) return <img src={src} {...rest} />;
  const wide = name.startsWith('w-');
  const full = wide ? 1280 : name.startsWith('p-') ? 600 : FULL[name] || 1024;
  const small = wide ? 640 : full <= 600 ? 320 : 480;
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
