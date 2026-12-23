import React from 'react';
import { hubGoals, hubGoalsCopy } from '../../data/hub';

export default function HubGoals({ goalId, onChange }) {
  return (
    <div className="hub-goals">
      <p id="hub-goals-label">{hubGoalsCopy.title}</p>
      <div role="group" aria-labelledby="hub-goals-label">
        {hubGoals.map((g) => (
          <button key={g.id} type="button" aria-pressed={goalId === g.id} onClick={() => onChange(goalId === g.id ? null : g.id)}>{g.label}</button>
        ))}
      </div>
    </div>
  );
}
