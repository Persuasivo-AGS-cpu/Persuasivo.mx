import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { GA_ID, getConsent, saveConsent, startAnalytics, track } from '../data/analytics';

// Aviso de medición, visitas por página y clics a WhatsApp, correo y teléfono.
export default function Analytics() {
  const { pathname } = useLocation();
  const [consent, setConsent] = useState('pendiente'); // se lee ya en el navegador

  useEffect(() => { setConsent(getConsent()); }, []);

  useEffect(() => {
    if (!GA_ID || consent !== 'si') return undefined;
    startAnalytics();
    // Espera a que la página nueva ponga su título.
    const t = setTimeout(() => {
      track('page_view', { page_location: window.location.origin + pathname, page_title: document.title });
    }, 400);
    return () => clearTimeout(t);
  }, [pathname, consent]);

  useEffect(() => {
    const onClick = (e) => {
      const a = e.target.closest?.('a[href]');
      if (!a || a.getAttribute('aria-disabled') === 'true') return;
      const channel = a.href.includes('wa.me/528110802911') ? 'whatsapp' : a.href.startsWith('mailto:') ? 'correo' : null;
      if (channel) track('contact_click', { channel, page: window.location.pathname });
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  if (!GA_ID || consent) return null;
  const answer = (v) => () => { saveConsent(v); setConsent(v); };

  return (
    <aside className="consent" aria-label="Aviso de medición">
      <p>¿Nos permites medir tu visita para mejorar el sitio? <Link to="/legal/cookies">Qué medimos</Link></p>
      <div>
        <button type="button" onClick={answer('no')}>No</button>
        <button type="button" onClick={answer('si')}>Sí, acepto</button>
      </div>
    </aside>
  );
}
