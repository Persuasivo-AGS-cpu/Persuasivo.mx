import React from 'react';
import { paperMethod as t } from '../../data/aboutPaper';

export default function PpMethod() {
  return (
    <section>
      <h2 className="pp-section">{t.title}</h2>
      <ol className="pp-inside">
        {t.items.map(([n, title, d]) => (
          <li key={n}><h3 className="pp-h3"><span className="pp-num">{n}</span>{title}</h3><p className="pp-p">{d}</p></li>
        ))}
      </ol>
    </section>
  );
}
