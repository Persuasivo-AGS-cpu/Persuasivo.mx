import React from 'react';
import { feedRewrite, feedGeneric } from '../../data/feedPage';
import FpSectors from './FpSectors';

export default function FpRewrite({ sector, onSector }) {
  return (
    <section>
      <h2 className="fp-h2">{feedRewrite.title}</h2>
      <FpSectors value={sector.id} onChange={onSector} />
      <div className="fp-rw">
        <div className="fp-rw-head" aria-hidden="true"><span>Como todos</span><span>Con voz propia</span></div>
        <ol>
          {feedRewrite.notes.map((n, i) => (
            <li key={n}>
              <p className="fp-rw-old"><span className="fp-vh">Antes: </span><s>{feedGeneric.post[i]}</s></p>
              <div>
                <p className="fp-rw-new"><span className="fp-vh">Después: </span><span key={sector.id}>{sector.long[i]}</span></p>
                <p className="fp-rw-why">{n}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
