import React from 'react';
import { hubJourney } from '../../data/hub';
import { JourneyScreen } from './HubScenes';

export default function HubJourney() {
  return (
    <section className="hub-journey">
      <h2 className="hub-h2">{hubJourney.title}</h2>
      <p className="hub-lead">{hubJourney.sub}</p>
      <ol>
        {hubJourney.steps.map((s, i) => (
          <li key={s.id}><div><JourneyScreen id={s.id} /></div><h3>{i + 1}. {s.title}</h3><p>{s.text}</p></li>
        ))}
      </ol>
      <p className="hub-end">{hubJourney.end}</p>
    </section>
  );
}
