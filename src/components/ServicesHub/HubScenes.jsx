import React from 'react';
import { brandLooks } from '../../data/brandBoard';
import { Lockup, Symbol } from '../BrandBoard/BbLockup';

const look = brandLooks[0];
const NAME = 'Tu empresa';
const T = ({ x, y, s = 20, w = 700, c = '#1b1d21', a, children }) => <text x={x} y={y} fontSize={s} fontWeight={w} fill={c} textAnchor={a} fontFamily="DM Sans, sans-serif">{children}</text>;
const Bar = ({ x, y, w, h = 8, c = '#d5dae3' }) => <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={c} />;

function Street() {
  return (
    <>
      <path d="M0 246H480V290H0Z" fill="#45484d" /><path d="M0 240H480V247H0Z" fill="#c3c6c9" />
      <path d="M28 44H282V240H28Z" fill="#fbfaf7" /><path d="M20 34H290V46H20Z" fill={look.main} />
      <rect x="40" y="58" width="230" height="58" rx="4" fill={look.accent} />
      <Lockup look={look} name={NAME} x={50} y={66} w={210} h={42} color={look.main} fill={look.main} ink={look.accent} />
      <rect x="40" y="130" width="112" height="82" fill={look.main} opacity="0.88" />
      <g opacity="0.6"><Symbol look={look} name={NAME} x={74} y={149} size={44} fill="#fff" ink={look.main} /></g>
      <rect x="168" y="130" width="66" height="110" fill={look.main} /><rect x="177" y="139" width="48" height="74" fill={look.soft} />
      <g className="hub-van"><g transform="translate(196 104) scale(.66)">
        <ellipse cx="205" cy="216" rx="196" ry="9" opacity="0.28" />
        <path d="M14 186V124Q14 110 28 106L62 96L102 40Q110 28 126 28H378Q396 28 396 46V186Q396 192 390 192H20Q14 192 14 186Z" fill={look.main} />
        <path d="M76 98L110 50Q114 44 122 44H152V98Z" fill="#cfe3ea" /><path d="M14 160H396V174H14Z" fill={look.accent} />
        <rect x="14" y="122" width="16" height="18" rx="5" fill="#fff3c4" />
        <Lockup look={look} name={NAME} x={168} y={62} w={218} h={70} color="#fff" />
        {[92, 312].map((x) => <g key={x}><circle cx={x} cy="190" r="31" fill="#121316" /><circle cx={x} cy="190" r="15" fill="#d6d9dc" /><path className="hub-wheel" d={`M${x} 178V202M${x - 12} 190H${x + 12}`} stroke="#8b9096" strokeWidth="4" /></g>)}
      </g></g>
    </>
  );
}

function Browser() {
  return (
    <>
      <path d="M36 300V32Q36 18 50 18H430Q444 18 444 32V300Z" fill="#fff" stroke="#111" strokeWidth="2.5" />
      <path d="M37 50H443V32Q443 19 430 19H50Q37 19 37 32Z" fill="#ececec" />{[54, 70, 86].map((x) => <circle key={x} cx={x} cy="34" r="5" fill="#b9b9b9" />)}
      <g className="hub-b1"><rect x="37" y="50" width="406" height="140" fill="#f7e3d6" />
        <text x="58" y="104" fontSize="32" fontFamily="Instrument Serif, serif" fill="#3b2318">Cocinas hechas</text><text x="58" y="136" fontSize="32" fontFamily="Instrument Serif, serif" fill="#3b2318">para tu casa.</text>
        <rect x="58" y="150" width="92" height="27" rx="6" fill="#8d4a2c" /><T x={104} y={169} s={16} c="#fff" a="middle">Cotizar</T></g>
      <g className="hub-b2"><rect x="286" y="66" width="140" height="124" fill="#edc9b3" /><rect x="298" y="78" width="60" height="42" fill="#cfe0dc" /><path d="M298 120V108L318 94L336 108L358 98V120Z" fill="#7d9b78" />
        <path d="M396 66V84" stroke="#3b2318" strokeWidth="3" /><path d="M382 100Q382 84 396 84T410 100Z" fill="#f2b233" /><path d="M286 138H426V146H286Z" fill="#3b2318" /><path d="M292 146H420V190H292Z" fill="#8d4a2c" /><path d="M335 146V190M378 146V190" stroke="#6d3519" strokeWidth="3" /></g>
      <g className="hub-b3">{[['Medimos', 54], ['Diseñamos', 184], ['Instalamos', 314]].map(([t, x]) => <g key={t}><rect x={x} y="206" width="114" height="100" rx="8" fill="#f6f1ec" /><T x={x + 12} y={233} s={17} c="#3b2318">{t}</T><Bar x={x + 12} y={247} w={84} c="#dccfc4" /><Bar x={x + 12} y={262} w={62} c="#dccfc4" /></g>)}</g>
    </>
  );
}

// Mano enguantada que empuja la barra de una puerta de emergencia.
const Door = () => (
  <>
    <path d="M0 0H200V300H0Z" fill="#8199b5" /><path d="M176 0H200V300H176Z" fill="#141b24" /><rect x="52" y="-20" width="76" height="98" rx="4" fill="#dfe7ee" /><rect x="61" y="-20" width="58" height="89" fill="#243447" /><path d="M66 68L108 0H119V20L88 68Z" fill="#fff" opacity="0.16" />
    <g className="hub-push"><rect x="6" y="110" width="16" height="42" rx="4" fill="#fff" /><rect x="8" y="116" width="162" height="28" rx="5" fill="#e2432c" /><rect x="14" y="120" width="150" height="6" rx="3" fill="#fff" opacity="0.4" />
      <path d="M116 200L170 190L206 310H126Z" fill="#c1622b" /><path d="M102 160Q102 146 116 146H166V196Q166 210 152 210H120Q102 210 102 192Z" fill="#23262d" />
      {[104, 120, 136, 152].map((x, i) => <rect key={x} x={x} y={i % 3 ? 104 : 110} width="15" height="62" rx="7.5" fill="#2d3139" stroke="#17191e" strokeWidth="2" />)}<rect x="84" y="150" width="46" height="17" rx="8.5" transform="rotate(-18 107 158)" fill="#2d3139" stroke="#17191e" strokeWidth="2" /></g>
  </>
);

function Phone() {
  return (
    <>
      <rect x="132" y="12" width="216" height="330" rx="30" fill="#2a2a2d" /><clipPath id="hub-ph"><rect x="140" y="20" width="200" height="320" rx="23" /></clipPath>
      <g clipPath="url(#hub-ph)"><g transform="translate(140 20)"><Door /></g></g>
      <rect x="140" y="236" width="200" height="60" fill="#0b0b0c" opacity="0.82" /><T x={240} y={260} s={21} c="#fff" a="middle">Empujas la barra</T><T x={240} y={283} s={21} c="#E0FF31" a="middle">y se abre.</T>
      <g fill="#E0FF31"><rect x="372" y="60" width="84" height="14" rx="4" /><rect x="390" y="82" width="90" height="14" rx="4" fill="#ff9b73" /><rect x="372" y="104" width="60" height="14" rx="4" fill="#8ab4ff" /></g>
      <circle cx="36" cy="52" r="8" fill="#ff3b30" /><T x={52} y={59} c="#fff">REC</T>
    </>
  );
}

const Person = ({ x, y }) => <g transform={`translate(${x} ${y})`}><path d="M20 98Q20 70 48 70T76 98Z" fill="#1f2930" /><rect x="30" y="34" width="36" height="42" rx="17" fill="#c98f63" /><path d="M24 38Q24 14 48 14T72 38Z" fill="#ff6a2b" /><path d="M18 36H78V42H18Z" fill="#e2571b" /><circle cx="41" cy="49" r="2.6" /><circle cx="55" cy="49" r="2.6" /><path d="M41 60Q48 66 55 60" fill="none" stroke="#5d3519" strokeWidth="2.5" /></g>;
const Building = ({ x, y }) => <g transform={`translate(${x} ${y})`}><path d="M18 44L52 24V98H18Z" fill="#fff" /><path d="M52 24L82 40V98H52Z" fill="#1f2930" /><path d="M26 52H34V62H26ZM38 48H46V58H38ZM26 72H34V82H26ZM38 72H46V82H38Z" fill="#1f2930" /><path d="M60 50H66V60H60ZM72 54H77V63H72ZM60 72H66V82H60Z" fill="#ff6a2b" /></g>;

function Feed() {
  const tile = (i) => ({ x: 98 + (i % 3) * 97, y: 88 + Math.floor(i / 3) * 104 });
  const fills = ['#ff6a2b', '#f4ecdf', '#1f2930', '#1f2930', '#8fc3cf', '#ff6a2b'];
  return (
    <>
      <path d="M84 290V38Q84 16 106 16H378Q400 16 400 38V290Z" fill="#fff" />
      <circle cx="118" cy="51" r="20" fill="#ff6a2b" /><T x={118} y={58} a="middle">C</T><T x={150} y={48} s={18}>tu.constructora</T><T x={150} y={68} s={15} w={400} c="#5b6069">Perfil de ejemplo</T>
      <g className="hub-tiles">{fills.map((c, i) => <rect key={i} {...tile(i)} width="92" height="99" rx="5" fill={c} />)}
        <T x={106} y={112} s={16}>3 cosas</T><T x={106} y={130} s={16}>antes de</T><T x={106} y={148} s={16}>firmar</T><Person x={193} y={89} />
        <T x={300} y={124} s={44} c="#ff6a2b">“</T><T x={300} y={156} s={16} c="#fff">Un plano</T><T x={300} y={174} s={16} c="#fff">claro</T>
        <T x={106} y={228} s={44} c="#ff6a2b">“</T><T x={106} y={260} s={16} c="#fff">Lo barato</T><T x={106} y={278} s={16} c="#fff">se paga</T><Building x={193} y={193} />
        <T x={300} y={216} s={16}>¿Qué es</T><T x={300} y={234} s={16}>obra</T><T x={300} y={252} s={16}>negra?</T></g>
    </>
  );
}

function Search() {
  return (
    <>
      <rect x="44" y="22" width="392" height="54" rx="27" fill="#fff" stroke="#bfcdea" strokeWidth="2" /><circle cx="74" cy="47" r="9" fill="none" stroke="#5b6069" strokeWidth="3" /><path d="M81 54L89 62" stroke="#5b6069" strokeWidth="3" />
      <T x={104} y={56} s={20} w={500}>puertas industriales</T><path className="hub-caret" d="M302 36V62" stroke="#1a4fc4" strokeWidth="2.5" />
      <path d="M44 290V262Q44 252 54 252H426Q436 252 436 262V290Z" fill="#fff" opacity="0.6" /><Bar x={64} y={266} w={190} c="#c4d0e8" />
      <g className="hub-ad"><rect x="44" y="92" width="392" height="146" rx="16" fill="#fff" /><T x={64} y={120} s={16}>Anuncio</T><circle cx="78" cy="146" r="14" fill="#14234f" /><T x={78} y={152} s={16} c="#fff" a="middle">T</T><T x={100} y={152} s={17} w={400}>Tu negocio</T>
        <T x={64} y={190} s={23} w={500} c="#1a4fc4">Puertas industriales | Tu negocio</T><T x={64} y={218} s={17} w={400} c="#5b6069">Mándanos una foto y te orientamos.</T></g>
    </>
  );
}

const scenes = { branding: Street, ecosistemas: Browser, contenido: Phone, autoridad: Feed, trafico: Search };

// Escena decorativa que adelanta la página de cada servicio.
export default function HubScene({ id }) {
  const Scene = scenes[id];
  return <svg className="hub-scene" viewBox="0 0 480 290" aria-hidden="true"><Scene /></svg>;
}

// Las pantallas del recorrido: la misma marca en las cinco.
export function JourneyScreen({ id }) {
  return (
    <svg viewBox="0 0 220 230" aria-hidden="true">
      <clipPath id={`hub-j-${id}`}><path d="M10 230V28Q10 8 30 8H190Q210 8 210 28V230Z" /></clipPath>
      <path d="M2 230V28Q2 0 30 0H190Q218 0 218 28V230Z" fill="#1b1d21" />
      <g clipPath={`url(#hub-j-${id})`}>
        <path d="M10 8H210V230H10Z" fill="#fff" />
        {id === 'video' && <g transform="translate(10 40)"><Door /></g>}
        <path d="M10 8H210V54H10Z" fill={look.main} /><Lockup look={look} name={NAME} x={24} y={17} w={172} h={28} />
        {id === 'video' && <><rect x="42" y="192" width="136" height="28" rx="5" fill="#0b0b0c" opacity="0.85" /><T x={110} y={212} s={17} c="#fff" a="middle">Solo empujas</T></>}
        {id === 'search' && <><rect x="22" y="66" width="176" height="34" rx="17" fill="#eef0f3" /><T x={38} y={89} s={16} w={500}>puertas bodega</T><T x={24} y={128} s={15}>Anuncio</T><T x={24} y={154} s={18} w={500} c="#1a4fc4">Puertas para tu</T><T x={24} y={176} s={18} w={500} c="#1a4fc4">bodega</T><Bar x={24} y={192} w={160} /><Bar x={24} y={208} w={120} /></>}
        {id === 'web' && <><path d="M10 54H210V166H10Z" fill={look.accent} /><T x={24} y={88} s={21}>Cambia tu</T><T x={24} y={112} s={21}>puerta.</T><rect x="24" y="126" width="84" height="28" rx="14" fill={look.main} /><T x={66} y={145} s={15} c="#fff" a="middle">Cotizar</T><path d="M130 166V92L164 72L198 92V166Z" fill="#fff" /><path d="M140 166V102H188V166Z" fill="#aab4bf" /><path d="M140 114H188M140 126H188M140 138H188M140 150H188" stroke="#8a95a1" strokeWidth="3" /><Bar x={24} y={182} w={172} /><Bar x={24} y={200} w={130} /></>}
        {id === 'feed' && <>{[[14, look.accent], [79, '#f4ecdf'], [144, look.main]].map(([x, c]) => <rect key={x} x={x} y="60" width="62" height="78" fill={c} />)}{[[14, '#8fc3cf'], [79, look.main], [144, look.accent]].map(([x, c]) => <rect key={x} x={x} y="142" width="62" height="90" fill={c} />)}<g transform="translate(77 72) scale(.68)"><Person x={0} y={0} /></g><g transform="translate(12 160) scale(.68)"><Building x={0} y={0} /></g><Symbol look={look} name={NAME} x={156} y={80} size={38} /><Symbol look={look} name={NAME} x={156} y={166} size={38} fill={look.main} ink={look.accent} /></>}
        {id === 'chat' && <><path d="M10 54H210V230H10Z" fill="#efeae2" /><path d="M46 70H186Q198 70 198 82V140Q198 152 186 152H46Q34 152 34 140V82Q34 70 46 70Z" fill="#d6f8c9" /><T x={48} y={96} s={17} w={500}>Hola, quiero</T><T x={48} y={117} s={17} w={500}>cambiar la puerta</T><T x={48} y={138} s={17} w={500}>de mi bodega.</T><rect x="22" y="168" width="126" height="38" rx="12" fill="#fff" /><T x={36} y={193} s={17} w={500}>¡Claro que sí!</T></>}
      </g>
    </svg>
  );
}
