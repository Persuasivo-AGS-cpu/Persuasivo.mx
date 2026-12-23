import React from 'react';
import { m as motion } from 'framer-motion';
import Seo, { JsonLd } from '../Seo';
import Footer from '../Navigation/Footer';
import BbHero from '../BrandBoard/BbHero';
import BbIncluded from '../BrandBoard/BbIncluded';
import BbProcess from '../BrandBoard/BbProcess';
import BbCases from '../BrandBoard/BbCases';
import BbFaq from '../BrandBoard/BbFaq';
import BbCta from '../BrandBoard/BbCta';
import '../BrandBoard/brandBoard.css';

export default function ServiceBranding() {
  React.useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}
      style={{ width: '100%', minHeight: '100vh', background: '#f6efe3' }}>
      <Seo
        title="Agencia de branding en Monterrey: marca e identidad | Persuasivo"
        description="Logotipo, mensaje, voz y manual de identidad para empresas en Monterrey. Una marca clara, lista para usarse. Pide tu diagnóstico gratis."
        path="/servicios/branding"
        crumbs={[['Servicios', '/servicios'], ['Branding', '/servicios/branding']]}
      >
        <JsonLd data={{ '@context': 'https://schema.org', '@type': 'Service', name: 'Branding', description: 'Logotipo, mensaje, voz y manual de identidad para empresas en Monterrey. Una marca clara, lista para usarse. Pide tu diagnóstico gratis.', url: 'https://www.persuasivo.mx/servicios/branding', areaServed: 'México', provider: { '@id': 'https://www.persuasivo.mx/#organization' } }} />
      </Seo>
      <div className="bb-page">
        <div className="bb-wrap">
          <BbHero />
          <BbIncluded />
          <BbProcess />
          <BbCases />
          <BbFaq />
          <BbCta />
        </div>
      </div>
      <Footer />
    </motion.div>
  );
}
