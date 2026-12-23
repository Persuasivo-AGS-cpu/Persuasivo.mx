import React from 'react';
import { searchFilter as f } from '../../data/searchPage';

// Los mensajes pasan por tres preguntas; al chat de ventas llega quien quiere comprar.
export default function SrFilter() {
  let ok = 0;
  return (
    <div className="sr-filter">
      <div className="sr-in" data-f="mensajes">
        <h3>{f.from}</h3>
        <ul>
          {f.messages.map((m, i) => (
            <li key={m.text} style={{ '--i': i }}><span className="sr-msg" data-ok={m.ok} data-to={m.ok ? `.sr-seat-${ok++}` : `.sr-gate-${m.stop}`}>{m.text}</span></li>
          ))}
        </ul>
      </div>
      <div className="sr-gates" data-f="preguntas">
        <h3>{f.ask}</h3>
        <ol>{f.asks.map((q, i) => <li key={q} className={`sr-gate sr-gate-${i}`}>{q}</li>)}</ol>
      </div>
      <div className="sr-chat" data-f="chat">
        <h3>{f.to}</h3>
        {f.messages.filter((m) => m.ok).map((m, i) => <p key={m.text} className={`sr-seat sr-seat-${i}`} aria-hidden="true">{m.text}</p>)}
        <small>{f.note}</small>
      </div>
    </div>
  );
}
