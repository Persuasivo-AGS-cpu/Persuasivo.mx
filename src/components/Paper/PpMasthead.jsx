import React, { useEffect, useState } from 'react';
import { paperMasthead, formatEdition } from '../../data/aboutPaper';

export default function PpMasthead() {
  // La fecha se escribe en el navegador: el HTML se genera una sola vez al publicar.
  const [edition, setEdition] = useState('');
  useEffect(() => { setEdition(formatEdition()); }, []);

  return (
    <header>
      <div className="pp-strip">
        <span>{paperMasthead.place} <span className="pp-edition">{edition && `· ${edition}`}</span></span>
        <span>{paperMasthead.founded}</span>
        <span>{paperMasthead.price}</span>
      </div>
      <p className="pp-name">{paperMasthead.name}</p>
      <p className="pp-tagline">{paperMasthead.tagline}</p>
      <hr className="pp-rule2" />
    </header>
  );
}
