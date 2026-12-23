import React from 'react';
import { searchDetail } from '../../data/searchPage';

export default function SrDetail() {
  return (
    <section>
      <h2 className="sr-h2">{searchDetail.title[0]}<em>{searchDetail.title[1]}</em></h2>
      <ul className="sr-detail">{searchDetail.items.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ul>
    </section>
  );
}
