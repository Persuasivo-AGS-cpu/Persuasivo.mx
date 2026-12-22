import React, { Suspense } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, LazyMotion } from 'framer-motion';

import GlassNavbar from './components/Navigation/GlassNavbar';
import Analytics from './components/Analytics';
import WhatsAppButton from './components/WhatsAppButton';
import { JsonLd } from './components/Seo';
import { siteSchema } from './data/site';
import { pages } from './pages';

// El motor de animación llega después del contenido: nada espera por él para poder leerse.
const motionFeatures = () => import('./motionFeatures').then((m) => m.default);

const RouteFallback = () => <div style={{ minHeight: '100vh' }} />;

export default function App() {
  const location = useLocation();

  return (
    <LazyMotion features={motionFeatures} strict>
      <main style={{ width: '100%', minHeight: '100vh', overflowX: 'clip', background: 'var(--bg-void)', color: 'var(--text-primary)' }}>
        <JsonLd data={siteSchema} />
        <GlassNavbar />
        <WhatsAppButton />
        <Analytics />

        {/* initial={false}: la primera página aparece ya visible; las entradas animan al navegar. */}
        <AnimatePresence mode="wait" initial={false}>
          <Suspense fallback={<RouteFallback />} key={location.pathname}>
            <Routes location={location}>
              {pages.map(({ path, View, props }) => <Route key={path} path={path} element={<View {...props} />} />)}
            </Routes>
          </Suspense>
        </AnimatePresence>
      </main>
    </LazyMotion>
  );
}
