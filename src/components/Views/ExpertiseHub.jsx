import React, { useState } from 'react';
import { m as motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Seo, { JsonLd } from '../Seo';
import Footer from '../Navigation/Footer';
import { services } from '../../data/servicesData';
import { hubIntro, hubCta } from '../../data/hub';
import HubCards from '../ServicesHub/HubCards';
import HubGoals from '../ServicesHub/HubGoals';
import HubJourney from '../ServicesHub/HubJourney';
import '../ServicesHub/hub.css';

export default function ExpertiseHub() {
  const [goalId, setGoalId] = useState(null);
  React.useEffect(() => { window.scrollTo({ top: 0 }); }, []);

  const schemaMarkup = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": "Servicios de Persuasivo",
    "itemListElement": services.map((s, i) => ({
      "@type": "ListItem",
      "position": i + 1,
      "item": {
        "@type": "Service",
        "name": s.title,
        "description": s.longDesc,
        "provider": { "@type": "Organization", "name": "Persuasivo" },
        "url": `https://www.persuasivo.mx${s.routePath}`
      }
    }))
  };

  return (
    <motion.div key="expertise" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }}
      style={{ width: '100%', minHeight: '100vh', background: 'var(--bg-void)' }}>
      <Seo
        title="Servicios de marketing digital en Monterrey | Persuasivo"
        description="Branding, páginas web desde $35,000 MXN, contenido en video, redes sociales, Google Ads y Meta Ads. Elige lo que tu negocio necesita."
        path="/servicios"
        crumbs={[['Servicios', '/servicios']]}
      >
        <JsonLd data={schemaMarkup} />
      </Seo>

      <div className="hub-page">
        <div className="hub-wrap">
          <header>
            <span className="hub-kicker">{hubIntro.kicker}</span>
            <h1 className="hub-h1">{hubIntro.title}</h1>
            <p className="hub-lead">{hubIntro.sub}</p>
            <HubGoals goalId={goalId} onChange={setGoalId} />
          </header>
          <HubCards goalId={goalId} />
          <HubJourney />
          <section className="hub-cta">
            <h2 className="hub-h2">{hubCta.title}</h2>
            <p className="hub-lead">{hubCta.text}</p>
            <Link to="/contacto" className="hub-btn hub-btn--dark">{hubCta.button}</Link>
          </section>
        </div>
      </div>

      <Footer />
    </motion.div>
  );
}
