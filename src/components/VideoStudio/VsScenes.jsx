import React from 'react';

// Tres escenas dibujadas (9:16, 360×640). `shot` elige el encuadre y la acción; el movimiento vive en videoStudio.css.
// `uid` evita que dos escenas en la misma página compartan degradados.

function Producto({ uid }) {
  const g = (n) => `url(#${uid}-${n})`;
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-wall`} x1="0" y1="0" x2="0.4" y2="1"><stop offset="0" stopColor="#4a5b70" /><stop offset="1" stopColor="#1c242e" /></linearGradient>
        <linearGradient id={`${uid}-day`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8ec5ff" /><stop offset="0.6" stopColor="#ffe9b8" /><stop offset="1" stopColor="#fff8e6" /></linearGradient>
        <linearGradient id={`${uid}-leaf`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#6f87a1" /><stop offset="0.55" stopColor="#a9bccf" /><stop offset="1" stopColor="#7c93ab" /></linearGradient>
        <linearGradient id={`${uid}-spill`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe9b8" stopOpacity="0.85" /><stop offset="1" stopColor="#ffe9b8" stopOpacity="0" /></linearGradient>
      </defs>
      <rect y="-60" width="360" height="700" fill={g('wall')} />
      <path d="M0 70H360M0 240H78M282 240H360M0 410H78M282 410H360" stroke="#ffffff" strokeOpacity="0.07" strokeWidth="2" fill="none" />
      <rect y="504" width="360" height="136" fill="#12171d" />
      <path d="M0 504H360" stroke="#ffffff" strokeOpacity="0.18" strokeWidth="2" />
      <rect x="112" y="58" width="136" height="42" rx="5" fill="#13935a" />
      <text x="180" y="87" textAnchor="middle" fill="#ffffff" fontSize="23" fontWeight="800" letterSpacing="3" className="ink">SALIDA</text>
      <rect x="84" y="114" width="192" height="392" rx="3" fill="#0d1117" />
      <rect x="96" y="126" width="168" height="378" fill={g('day')} />
      <g className="fx">
        <circle cx="222" cy="228" r="26" fill="#fff8e6" />
        <path d="M96 400L140 366L176 392L214 350L264 396V504H96Z" fill="#7fa58c" />
        <path d="M96 504V446C150 432 210 436 264 424V504Z" fill="#cfc6a4" />
      </g>
      <polygon className="fx sc-spill" points="96,504 264,504 340,640 20,640" fill={g('spill')} />
      <g className="sc-leaf">
        <rect x="96" y="126" width="168" height="378" fill={g('leaf')} />
        <rect x="108" y="140" width="144" height="350" rx="2" fill="none" stroke="#3e5064" strokeOpacity="0.55" strokeWidth="2" />
        <rect x="146" y="162" width="68" height="104" rx="4" fill="#1d2a38" stroke="#dfe8f0" strokeWidth="4" />
        <path className="fx" d="M152 236L190 168H206L152 262Z" fill="#ffffff" fillOpacity="0.2" />
        <rect x="108" y="452" width="144" height="38" fill="#cfd9e2" />
        <rect x="104" y="304" width="24" height="40" rx="4" fill="#e6ecf1" />
        <rect x="232" y="304" width="24" height="40" rx="4" fill="#e6ecf1" />
        <g className="sc-bar">
          <rect x="112" y="310" width="136" height="26" rx="8" fill="#e4432b" />
          <rect className="fx" x="118" y="314" width="124" height="6" rx="3" fill="#ffffff" fillOpacity="0.45" />
        </g>
      </g>
      <g className="sc-hand">
        <path d="M206 372L262 372L330 560L236 560Z" fill="#e8772e" />
        <path d="M212 392H266L272 410H216Z" fill="#fff1a8" />
        <rect x="196" y="330" width="66" height="54" rx="18" fill="#20262d" />
        {[198, 214, 230, 246].map((x, i) => <rect key={x} x={x} y={i === 0 || i === 3 ? 304 : 298} width="15" height="50" rx="7.5" fill="#343d47" stroke="#161b20" strokeWidth="1.5" />)}
        <rect x="182" y="342" width="34" height="17" rx="8.5" fill="#343d47" stroke="#161b20" strokeWidth="1.5" transform="rotate(-24 199 350)" />
      </g>
      <g className="sc-dims" fill="none" stroke="#E0FF31" strokeWidth="3">
        <path d="M60 126V504M50 126H70M50 504H70" />
        <path d="M96 530H264M96 520V540M264 520V540" />
      </g>
    </>
  );
}

function Lider({ uid }) {
  const g = (n) => `url(#${uid}-${n})`;
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-room`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#59613a" /><stop offset="1" stopColor="#181a12" /></linearGradient>
        <radialGradient id={`${uid}-lamp`}><stop offset="0" stopColor="#ffe3a1" stopOpacity="0.9" /><stop offset="1" stopColor="#ffe3a1" stopOpacity="0" /></radialGradient>
        <linearGradient id={`${uid}-skin`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#dca37a" /><stop offset="0.6" stopColor="#c98a61" /><stop offset="1" stopColor="#98603f" /></linearGradient>
      </defs>
      <rect width="360" height="640" fill={g('room')} />
      <g className="fx" fill="#fff3cf" fillOpacity="0.1">{[90, 118, 146, 174, 202, 230].map((y) => <path key={y} d={`M0 ${y}L120 ${y - 34}V${y - 22}L0 ${y + 13}Z`} />)}</g>
      <rect x="236" y="250" width="124" height="7" fill="#11130c" />
      <rect x="250" y="176" width="24" height="74" fill="#8ba0b5" /><rect x="280" y="190" width="24" height="60" fill="#b8553a" /><rect x="310" y="168" width="24" height="82" fill="#d9d2bd" />
      <circle className="fx" cx="312" cy="96" r="110" fill={g('lamp')} />
      <path d="M22 640C24 520 74 470 140 452H220C286 470 336 520 338 640Z" fill="#2c3947" />
      <path d="M142 450L180 520L218 450L204 424H156Z" fill="#f1efe6" />
      <path d="M140 452L122 474L166 560L180 520ZM220 452L238 474L194 560L180 520Z" fill="#22303d" />
      <rect x="192" y="536" width="8" height="15" rx="4" fill="#0b0b0c" />
      <g className="sc-head">
        <path d="M154 380H206V438C196 458 164 458 154 438Z" fill="#a9704c" />
        <ellipse cx="124" cy="332" rx="9" ry="16" fill="#c98a61" /><ellipse cx="236" cy="332" rx="9" ry="16" fill="#98603f" />
        <path d="M126 310C126 262 150 244 180 244S234 262 234 310V348C234 388 208 412 180 412S126 388 126 348Z" fill={g('skin')} />
        <path d="M126 346C132 360 146 358 156 356C170 350 190 350 204 356C214 358 228 360 234 346V356C234 394 208 418 180 418S126 394 126 356Z" fill="#3b2a21" />
        <path d="M120 322C112 254 140 222 184 222C230 222 250 256 240 322L232 300C226 282 214 276 196 278C170 282 146 276 134 290Z" fill="#2c1f19" />
        <path d="M143 310H168M192 310H217" stroke="#2c1f19" strokeWidth="5" strokeLinecap="round" fill="none" />
        <g className="sc-blink"><circle cx="156" cy="326" r="4.5" fill="#1c1411" /><circle cx="204" cy="326" r="4.5" fill="#1c1411" /></g>
        <path d="M180 326L174 350H184" stroke="#8a5537" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <ellipse className="sc-mouth" cx="180" cy="374" rx="14" ry="5" fill="#7a2f28" />
      </g>
    </>
  );
}

function Marca({ uid }) {
  const g = (n) => `url(#${uid}-${n})`;
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-shop`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6b4433" /><stop offset="1" stopColor="#22140f" /></linearGradient>
        <linearGradient id={`${uid}-cone`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd9a0" stopOpacity="0.55" /><stop offset="1" stopColor="#ffd9a0" stopOpacity="0" /></linearGradient>
        <radialGradient id={`${uid}-arc`}><stop offset="0" stopColor="#fff6d8" /><stop offset="0.25" stopColor="#ffc46b" stopOpacity="0.8" /><stop offset="1" stopColor="#ff8a3c" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width="360" height="640" fill={g('shop')} />
      <path d="M0 120H360M90 0V430M270 0V430" stroke="#ffffff" strokeOpacity="0.06" strokeWidth="3" fill="none" />
      <g><rect x="14" y="196" width="46" height="236" fill="#8ba0b5" /><rect x="30" y="184" width="46" height="248" fill="#6f87a1" /><rect x="46" y="172" width="46" height="260" fill="#a0b4c8" /><rect x="58" y="194" width="22" height="42" fill="#2a3947" /></g>
      <g fill="#1a0f0b"><rect x="290" y="168" width="7" height="62" rx="3" /><path d="M276 152H304L314 160L304 168H276Z" /><path d="M326 150H336V220H352V230H326Z" /></g>
      <polygon className="fx" points="150,86 232,86 330,440 52,440" fill={g('cone')} />
      <path d="M191 0V54" stroke="#0f0906" strokeWidth="4" /><path d="M148 86C152 62 170 52 191 52S230 62 234 86Z" fill="#e8772e" />
      <path d="M118 440C116 356 146 318 200 312C262 316 292 360 290 440Z" fill="#33506b" />
      <path d="M160 324L172 440H190L180 316ZM238 324L230 440H248L258 336Z" fill="#fff1a8" />
      <g className="sc-worker">
        <path d="M178 290H222V322C210 334 190 334 178 322Z" fill="#a9704c" />
        <path d="M156 232H244V276C244 304 222 318 200 318S156 304 156 276Z" fill="#1d2329" />
        <rect x="164" y="248" width="60" height="26" rx="4" fill="#77e0b5" /><path className="fx" d="M168 270L182 250H192L178 272Z" fill="#ffffff" fillOpacity="0.5" />
        <path d="M150 236C148 194 170 176 200 176S254 194 250 236Z" fill="#f3c232" /><rect x="140" y="230" width="120" height="10" rx="5" fill="#d9a71d" />
      </g>
      <path d="M130 366C112 382 116 404 142 408L188 398L184 376L156 378L170 344Z" fill="#3d5f7e" />
      <path d="M276 364C290 390 270 410 238 408L186 402L190 380L238 380L246 348Z" fill="#33506b" />
      <rect x="162" y="374" width="44" height="32" rx="12" fill="#d3a067" />
      <path d="M170 384L122 414L128 424L178 402Z" fill="#14181c" />
      <rect x="40" y="424" width="286" height="20" fill="#a9bccf" /><rect x="40" y="424" width="286" height="5" fill="#dfe8f0" />
      <rect x="0" y="444" width="360" height="22" fill="#8a5a3c" /><rect y="466" width="360" height="174" fill="#1a100c" />
      <g className="sc-sparks fx">
        <circle cx="122" cy="422" r="58" fill={g('arc')} />
        <g stroke="#ffe08a" strokeWidth="3" strokeLinecap="round">{[[-58, -20], [-46, -46], [-20, -62], [10, -56], [-66, 6], [30, -34], [-34, -30], [-12, -36]].map(([x, y], i) => <path key={i} style={{ animationDelay: `${i * -0.09}s` }} d={`M${122 + x * 0.55} ${422 + y * 0.55}L${122 + x} ${422 + y}`} />)}</g>
      </g>
      <g className="sc-tag" transform="translate(0 28)">
        <rect x="206" y="336" width="112" height="60" rx="6" fill="#f6efdf" />
        <text x="262" y="362" textAnchor="middle" fill="#33211a" fontSize="15" fontWeight="800">REVISADO</text>
        <path d="M250 378L259 386L275 371" stroke="#13935a" strokeWidth="4" fill="none" strokeLinecap="round" />
      </g>
    </>
  );
}

const scenes = { producto: Producto, lider: Lider, marca: Marca };

export default function VsScene({ scene, shot, uid, variant = 'final' }) {
  const Art = scenes[scene];
  return (
    <svg className={`vs-scene vs-scene--${variant}`} data-shot={shot} viewBox="0 0 360 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <g className="sc-cam"><Art uid={uid} /></g>
    </svg>
  );
}
