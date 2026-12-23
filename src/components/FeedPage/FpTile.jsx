import React from 'react';

// Dibujos propios: uno por giro para "Caso" y una persona para "Equipo". Los colores salen del giro (--a a --d).
function Art({ sector }) {
  if (sector === 'obra') {
    return (
      <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMax slice">
        <circle cx="76" cy="40" r="11" fill="var(--a)" />
        <path d="M0 88H100V100H0Z" fill="var(--d)" />
        <path d="M20 88V50L52 38V88Z" fill="#fff" /><path d="M52 88V38L74 52V88Z" fill="var(--d)" />
        <path d="M26 56L34 53V61L26 63ZM39 51L47 48V57L39 59.5ZM26 69L34 67V75L26 76ZM39 65L47 63V72L39 74Z" fill="var(--d)" />
        <path d="M58 50L62 52.5V60L58 58ZM66 55L70 57.5V65L66 63ZM58 65L62 67V74L58 73ZM66 69L70 71V78L66 77Z" fill="var(--a)" />
        <path d="M84 88V44M78 88V50M78 50H90M78 60L84 66M84 60L78 66M78 72L84 78M84 72L78 78" stroke="var(--d)" strokeWidth="1.5" fill="none" />
      </svg>
    );
  }
  if (sector === 'legal') {
    return (
      <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMax slice">
        <g transform="rotate(-7 50 75)"><rect x="26" y="42" width="44" height="60" fill="#fff" /><path d="M32 52H64M32 59H64M32 66H52" stroke="var(--d)" strokeWidth="2" /></g>
        <path d="M34 84C40 72 44 72 42 82S50 78 53 80S60 82 64 78" stroke="var(--d)" strokeWidth="1.8" fill="none" strokeLinecap="round" />
        <path d="M63 78L88 44L95 49L70 83L61 87Z" fill="var(--a)" /><path d="M63 78L70 83L61 87Z" fill="var(--d)" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMax slice">
      <path d="M50 54C41 46 23 49 23 69C23 88 38 99 45 96C48 95 52 95 55 96C62 99 77 88 77 69C77 49 59 46 50 54Z" fill="var(--a)" />
      <path d="M80 57C72 59 70 64 72 68C67 69 66 74 69 77C65 80 67 86 72 86C76 80 79 70 77 62Z" fill="var(--b)" />
      <path d="M50 55C49 48 51 43 55 39" stroke="var(--d)" strokeWidth="3" fill="none" strokeLinecap="round" /><path d="M54 45C60 37 68 38 72 41C68 48 60 50 54 45Z" fill="var(--d)" />
      <path d="M33 64C34 59 38 57 42 58" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" />
    </svg>
  );
}

function Person({ sector, alt }) {
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMax slice">
      <path d="M16 100C17 82 30 74 43 73H57C70 74 83 82 84 100Z" fill="var(--d)" />
      <path d="M43 73L50 84L57 73V64H43Z" fill={alt ? '#8a563a' : '#b9794f'} />
      {alt && sector !== 'obra' && <path d="M31 72C28 40 38 31 50 31S72 40 69 72C62 76 38 76 31 72Z" fill="#2b1c17" />}
      <path d="M35 47C35 37 41 33 50 33S65 37 65 47V55C65 65 58 70 50 70S35 65 35 55Z" fill={alt ? '#a86f4b' : '#d79a6f'} />
      <path d="M34 48C32 34 40 28 50 28S68 34 66 48C63 42 58 40 50 41C42 40 37 42 34 48Z" fill="#2b1c17" />
      {sector === 'obra' && <path d="M32 42C32 28 40 23 50 23S68 28 68 42H72V46H28V42Z" fill="var(--a)" />}
      <path d="M42 51V53M58 51V53" stroke="#2b1c17" strokeWidth="3" strokeLinecap="round" /><path d="M45 60C48 63 52 63 55 60" stroke="#7a2f28" strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  );
}

// Imagen cuadrada de una publicación de ejemplo.
export default function FpTile({ post, sector, alt }) {
  return (
    <span className={`fp-art fp-art--${post.t}`} data-sector={sector}>
      {post.t === 'caso' && <Art sector={sector} />}
      {post.t === 'equipo' && <Person sector={sector} alt={alt} />}
      <span className="fp-art-x">{post.x}</span>
    </span>
  );
}
