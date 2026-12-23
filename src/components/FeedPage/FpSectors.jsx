import React from 'react';
import { feedSectors } from '../../data/feedPage';

export default function FpSectors({ value, onChange }) {
  return (
    <div className="fp-chips" role="group" aria-label="Giro del ejemplo">
      {feedSectors.map((s) => (
        <button key={s.id} type="button" className="fp-chip" aria-pressed={s.id === value} onClick={() => onChange(s.id)}>{s.name}</button>
      ))}
    </div>
  );
}
