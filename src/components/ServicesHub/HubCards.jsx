import React from 'react';
import { Link } from 'react-router-dom';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import HubScene from './HubScenes';
import { hubServices, hubGoals, hubGoalsCopy, hubGoalWa } from '../../data/hub';

const byId = (id) => hubServices.find((s) => s.id === id);

// `before` guarda dónde estaba cada pieza justo antes de cambiar de necesidad.
export default function HubCards({ goalId, before, gridRef }) {
  const reduce = useReducedMotion();
  const goal = hubGoals.find((g) => g.id === goalId);
  const recs = (goal?.ids || []).map(byId);
  const list = [...recs, ...hubServices.filter((s) => !recs.includes(s))];

  // Cada pieza viaja de su lugar anterior al nuevo (solo transform).
  React.useLayoutEffect(() => {
    const from = before.current;
    before.current = null;
    if (!from || !gridRef.current) return;
    for (const el of gridRef.current.children) {
      el.getAnimations().forEach((a) => a.cancel());
      const a = from[el.id];
      if (reduce || !a) continue;
      const b = el.getBoundingClientRect();
      const [dx, dy, k] = [a.left - b.left, a.top - b.top, a.width / b.width];
      if (Math.abs(dx) + Math.abs(dy) < 2 && Math.abs(k - 1) < 0.01) continue;
      el.animate([{ transform: `translate(${dx}px, ${dy}px) scale(${k})`, transformOrigin: '0 0' }, { transform: 'none', transformOrigin: '0 0' }], { duration: 620, easing: 'cubic-bezier(.2,.8,.2,1)' });
    }
  }, [goalId, reduce, before, gridRef]);

  return (
    <section aria-label="Los cinco servicios">
      <div aria-live="polite">
        {goal && (
          <div className="hub-reco">
            <div><h2>{goal.head || recs.map((s) => s.title).join(' + ')}</h2><p>{goal.note}</p></div>
            <a className="hub-btn" href={hubGoalWa(goal.label)} target="_blank" rel="noopener noreferrer">{hubGoalsCopy.button}</a>
          </div>
        )}
      </div>
      <div className="hub-grid" ref={gridRef}>
        {list.map((s) => (
          <article key={s.id} id={s.slug} className={`hub-card hub-card--${s.id}`}>
            <div className="hub-text">
              <h2>{s.title}{recs.includes(s) && <span className="hub-badge">{hubGoalsCopy.badge}</span>}</h2>
              <p>{s.desc}</p>
              <p className="hub-price">{s.price}</p>
              <Link to={s.to}>Ver {s.title}</Link>
            </div>
            <HubScene id={s.id} />
          </article>
        ))}
      </div>
    </section>
  );
}
