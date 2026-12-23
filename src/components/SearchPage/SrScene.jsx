import React from 'react';

// Dibujos de los anuncios de muestra. El titular del anuncio va encima, en la mitad superior.
const scenes = {
  bodega: (
    <>
      <rect width="320" height="400" fill="#f2b632" /><rect y="330" width="320" height="70" fill="#3b3f46" />
      <path d="M20 190L160 140L300 190V332H20Z" fill="#fff4d6" /><path d="M10 194L160 138L310 194" fill="none" stroke="#1d222b" strokeWidth="9" />
      <rect x="62" y="206" width="196" height="126" fill="#1d222b" />
      <g className="sr-roll"><rect x="62" y="206" width="196" height="74" fill="#c9d0d8" /><path d="M62 218H258M62 231H258M62 244H258M62 257H258M62 270H258" stroke="#98a2ae" strokeWidth="3" /><rect x="62" y="276" width="196" height="8" fill="#e4572e" /></g>
      <path d="M150 332V296H190L204 316V332Z" fill="#e4572e" /><path d="M154 298V268H186L190 296" fill="none" stroke="#e4572e" strokeWidth="6" /><path d="M210 262V330H238" fill="none" stroke="#c9d0d8" strokeWidth="6" />
      <rect x="216" y="296" width="30" height="28" fill="#b98a5c" /><circle cx="162" cy="334" r="10" fill="#0d1016" stroke="#c9d0d8" strokeWidth="3" /><circle cx="196" cy="334" r="10" fill="#0d1016" stroke="#c9d0d8" strokeWidth="3" />
    </>
  ),
  diente: (
    <>
      <rect width="320" height="400" fill="#bfe6df" /><circle cx="160" cy="290" r="132" fill="#d9f3ee" />
      <path d="M160 196C132 172 86 184 84 232C82 270 100 290 106 330C110 358 116 374 128 374C144 374 140 326 160 326S176 374 192 374C204 374 210 358 214 330C220 290 238 270 236 232C234 184 188 172 160 196Z" fill="#fff" />
      <path d="M102 226C104 208 116 200 128 202" fill="none" stroke="#d6e9e6" strokeWidth="8" strokeLinecap="round" />
      <path d="M126 252Q133 244 140 252M180 252Q187 244 194 252" fill="none" stroke="#17434a" strokeWidth="5" strokeLinecap="round" /><path d="M144 272Q160 288 176 272" fill="none" stroke="#17434a" strokeWidth="5" strokeLinecap="round" />
      <circle cx="122" cy="268" r="8" fill="#ffc9bd" /><circle cx="198" cy="268" r="8" fill="#ffc9bd" />
      <path d="M262 196V220M250 208H274M52 290V310M42 300H62" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
    </>
  ),
  oficina: (
    <>
      <rect width="320" height="400" fill="#273a6b" /><circle cx="262" cy="176" r="20" fill="#f7e3a4" />
      <rect x="0" y="250" width="74" height="150" fill="#1b2a52" /><rect x="252" y="230" width="68" height="170" fill="#1b2a52" />
      <rect x="62" y="172" width="196" height="228" fill="#e8ecf6" />
      {[0, 1, 2].map((r) => [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={78 + c * 58} y={188 + r * 58} width="48" height="44" fill={r === 1 && c === 1 ? '#ffd45e' : '#8ea3d2'} />))}
      <path d="M144 290V274H176V290M152 274V262H168V274" fill="#273a6b" /><circle cx="160" cy="256" r="6" fill="#273a6b" />
      <rect x="140" y="358" width="40" height="42" fill="#273a6b" /><path d="M160 358V400" stroke="#e8ecf6" strokeWidth="2" />
    </>
  ),
  local: (
    <>
      <rect width="320" height="400" fill="#ff9d7a" /><rect y="352" width="320" height="48" fill="#5b2f3a" />
      <rect x="44" y="196" width="232" height="158" fill="#fff3e4" /><rect x="62" y="254" width="116" height="74" fill="#9fd3da" /><path d="M74 318L112 262M96 318L134 262" stroke="#c9ebef" strokeWidth="7" />
      <rect x="196" y="254" width="60" height="100" fill="#5b2f3a" /><circle cx="246" cy="306" r="4" fill="#ffd45e" />
      <rect x="44" y="172" width="232" height="34" fill="#5b2f3a" /><text x="160" y="195" textAnchor="middle" fill="#fff3e4" fontSize="19" fontWeight="700" fontFamily="DM Sans, sans-serif">Tu negocio</text>
      {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${38 + i * 40.7} 206H${78.7 + i * 40.7}V228A20.35 20.35 0 0 1 ${38 + i * 40.7} 228Z`} fill={i % 2 ? '#fff' : '#d8344b'} />)}
    </>
  ),
};

export default function SrScene({ name }) {
  return <svg className="sr-scene" viewBox="0 0 320 400" aria-hidden="true">{scenes[name]}</svg>;
}
