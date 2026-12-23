import React, { useState } from 'react';
import { adFilter as f } from '../../data/searchPage';

function Question({ name, data, value, onPick }) {
  return (
    <fieldset>
      <legend>{data.q}</legend>
      {data.options.map(([label], i) => (
        <label key={label}><input type="radio" name={name} checked={value === i} onChange={() => onPick(i)} /><span>{label}</span></label>
      ))}
    </fieldset>
  );
}

export default function SrFilter({ ad }) {
  const [when, setWhen] = useState(0);
  const [budget, setBudget] = useState(0);
  const kind = when === 2 ? 'viendo' : budget ? 'casi' : 'listo';
  const [head, text] = f.results[kind];
  return (
    <section className="sr-filter">
      <div>
        <h2 className="sr-h2">{f.title}</h2>
        <p className="sr-lead">{f.text}</p>
        <Question name="sr-when" data={f.when} value={when} onPick={setWhen} />
        <Question name="sr-budget" data={f.budget} value={budget} onPick={setBudget} />
      </div>
      <div className="sr-inbox">
        <p className="sr-inbox-top">Así te llega <span>Ejemplo</span></p>
        <p className="sr-bubble">Hola, vi su anuncio de {ad.what} en {ad.where}. {f.when.options[when][1]} y {f.budget.options[budget][1]}.</p>
        <div className={`sr-verdict sr-verdict--${kind}`} role="status"><strong key={kind}>{head}</strong><p>{text}</p></div>
      </div>
    </section>
  );
}
