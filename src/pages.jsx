import React, { lazy, useState } from 'react';
import { matchPath } from 'react-router-dom';

// Cada página se descarga aparte. `preload` permite mostrarla completa desde el primer momento:
// se usa al generar el HTML y antes de que React tome la página en el navegador.
function page(name, load) {
  let Loaded = null;
  const Lazy = lazy(load);
  const Page = (props) => {
    const [View] = useState(() => Loaded || Lazy);
    return <View {...props} />;
  };
  Page.file = `src/components/Views/${name}.jsx`;
  Page.preload = async () => { Loaded = (await load()).default; };
  return Page;
}

const Home = page('AgencyHome', () => import('./components/Views/AgencyHome.jsx'));
const Legal = page('LegalView', () => import('./components/Views/LegalView.jsx'));

export const pages = [
  { path: '/', View: Home },
  { path: '/servicios', View: page('ExpertiseHub', () => import('./components/Views/ExpertiseHub.jsx')) },
  { path: '/servicios/branding', View: page('ServiceBranding', () => import('./components/Views/ServiceBranding.jsx')) },
  { path: '/servicios/desarrollo-web', View: page('ServiceEcosystems', () => import('./components/Views/ServiceEcosystems.jsx')) },
  { path: '/servicios/google-ads-meta-ads', View: page('ServiceTraffic', () => import('./components/Views/ServiceTraffic.jsx')) },
  { path: '/servicios/redes-sociales', View: page('ServiceAuthority', () => import('./components/Views/ServiceAuthority.jsx')) },
  { path: '/contenido', View: page('ServiceContent', () => import('./components/Views/ServiceContent.jsx')) },
  { path: '/proyectos', View: page('Projects', () => import('./components/Views/Projects.jsx')) },
  { path: '/nosotros', View: page('AboutPage', () => import('./components/Views/AboutPage.jsx')) },
  { path: '/contacto', View: page('ContactFlow', () => import('./components/Views/ContactFlow.jsx')) },
  { path: '/consulta-gratis', View: page('BookConsultation', () => import('./components/Views/BookConsultation.jsx')) },
  { path: '/blog', View: page('BlogIndex', () => import('./components/Views/BlogIndex.jsx')) },
  { path: '/blog/:slug', View: page('BlogPost', () => import('./components/Views/BlogPost.jsx')) },
  { path: '/work/:slug', View: page('CaseStudy', () => import('./components/Views/CaseStudy.jsx')) },
  { path: '/soluciones/:id', View: page('VerticalLanding', () => import('./components/Views/VerticalLanding.jsx')) },
  { path: '/legal/privacidad', View: Legal, props: { docType: 'privacy' } },
  { path: '/legal/terminos', View: Legal, props: { docType: 'terms' } },
  { path: '/legal/cookies', View: Legal, props: { docType: 'cookies' } },
  { path: '/onboarding', View: page('ClientOnboarding', () => import('./components/Views/ClientOnboarding.jsx')) },
  { path: '/arcade', View: page('Arcade', () => import('./components/Views/Arcade.jsx')) },
  { path: '*', View: page('NotFound', () => import('./components/Views/NotFound.jsx')) },
];

export const findPage = (pathname) => pages.find((p) => p.path === '*' || matchPath(p.path, pathname));
