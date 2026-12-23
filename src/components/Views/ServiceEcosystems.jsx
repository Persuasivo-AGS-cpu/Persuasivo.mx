import React from 'react';
import { m as motion } from 'framer-motion';
import Seo, { JsonLd } from '../Seo';
import Footer from '../Navigation/Footer';
import { Graphite } from '../WebSketch/stage';
import WsHero from '../WebSketch/WsHero';
import WsBenefits from '../WebSketch/WsBenefits';
import WsProof from '../WebSketch/WsProof';
import WsPricing from '../WebSketch/WsPricing';
import WsFaq from '../WebSketch/WsFaq';
import WsReveal from '../WebSketch/WsReveal';
import WsClose from '../WebSketch/WsClose';
import WsGuide from '../WebSketch/WsGuide';
import '../WebSketch/webSketch.css';

export default function ServiceEcosystems() {
  React.useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}
      style={{ width: '100%', minHeight: '100vh', background: '#fff' }}>
      <Seo
        title="Diseño de páginas web en Monterrey desde $35,000 | Persuasivo"
        description="Sitios y landing pages rápidos, hechos a la medida, que convierten visitas en cotizaciones. Precios y tiempos claros. Cotiza por WhatsApp."
        path="/servicios/desarrollo-web"
        crumbs={[['Servicios', '/servicios'], ['Desarrollo web', '/servicios/desarrollo-web']]}
      >
        <JsonLd data={{ '@context': 'https://schema.org', '@type': 'Service', name: 'Desarrollo web', description: 'Sitios y landing pages rápidos, hechos a la medida, que convierten visitas en cotizaciones. Precios y tiempos claros. Cotiza por WhatsApp.', url: 'https://www.persuasivo.mx/servicios/desarrollo-web', areaServed: 'México', provider: { '@id': 'https://www.persuasivo.mx/#organization' } }} />
      </Seo>
      <div className="ws-page">
        <Graphite />
        <div className="ws-show">
          <WsGuide />
          <WsHero />
          <WsBenefits />
          <WsProof />
          <WsPricing />
        </div>
        <WsFaq />
        <WsReveal />
        <WsClose />
      </div>
      <Footer />
    </motion.div>
  );
}
