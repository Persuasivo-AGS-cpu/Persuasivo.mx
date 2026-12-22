import React from 'react';
import ArcadeCabinet from '../ArcadeCabinet';
import Seo from '../Seo';

export default function Arcade() {
  return (
    <div style={{ width: '100%', height: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'radial-gradient(circle at center, #111 0%, #050505 80%)', position: 'relative' }}>
      <Seo title="Arcade | Persuasivo" description="Un juego escondido de Persuasivo." noindex />
      <ArcadeCabinet />
    </div>
  );
}
