import React from 'react';
import { m as motion } from 'framer-motion';
import Seo, { JsonLd } from '../Seo';
import Footer from '../Navigation/Footer';
import WfHeader from '../WebSketch/WfHeader';
import WfHero from '../WebSketch/WfHero';
import WfProof from '../WebSketch/WfProof';
import WfBenefits from '../WebSketch/WfBenefits';
import WfProcess from '../WebSketch/WfProcess';
import WfPricing from '../WebSketch/WfPricing';
import WfFaq from '../WebSketch/WfFaq';
import WfFinalCta from '../WebSketch/WfFinalCta';
import { webKicker } from '../../data/webSketch';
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
      <div className="sk-page">
        <p className="sk-kicker">{webKicker}</p>
        <div className="sk-canvas">
          <WfHeader />
          <WfHero />
          <WfProof />
          <WfBenefits />
          <WfProcess />
          <WfPricing />
          <WfFaq />
          <WfFinalCta />
        </div>
      </div>
      <Footer />
    </motion.div>
  );
}
