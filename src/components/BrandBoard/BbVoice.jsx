import React, { useState } from 'react';
import { brandVoice as v } from '../../data/brandBoard';

export default function BbVoice({ look, name }) {
  const [i, setI] = useState(0);
  const it = v.items[i];
  return (
    <section className="bb-voice">
      <h2 className="bb-h2">{v.title}</h2>
      <p className="bb-lead">{v.text}</p>
      <div className="bb-tabs" role="group" aria-label="Situación">{v.items.map((x, n) => <button key={x.id} type="button" aria-pressed={n === i} onClick={() => setI(n)}>{x.name}</button>)}</div>
      <div className="bb-say" aria-live="polite">
        <div><p className="bb-who">{v.plain}</p><p className="bb-plain">{it.plain}</p></div>
        <div><p className="bb-who">{v.own} {name}</p><p className="bb-own" key={it.id + look.id} style={{ fontFamily: look.font, fontWeight: look.weight, letterSpacing: look.upper ? '-0.03em' : 0 }}>{it[look.id]}</p></div>
      </div>
    </section>
  );
}
