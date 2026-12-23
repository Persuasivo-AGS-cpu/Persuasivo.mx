import React from 'react';
import { m as motion } from 'framer-motion';
import Seo, { JsonLd } from '../Seo';
import Footer from '../Navigation/Footer';
import BbHero from '../BrandBoard/BbHero';
import BbVoice from '../BrandBoard/BbVoice';
import BbSteps from '../BrandBoard/BbSteps';
import { BbManual, BbCases, BbFaq, BbCta } from '../BrandBoard/BbInfo';
import { brandLooks, DEFAULT_NAME } from '../../data/brandBoard';
import '../BrandBoard/brandBoard.css';

export default function ServiceBranding() {
  // El nombre y el carácter que elige el visitante visten toda la página. No se envían a ningún lado.
  const [raw, setRaw] = React.useState('');
  const [look, setLook] = React.useState(brandLooks[0]);
  const name = raw.trim() || DEFAULT_NAME;
  React.useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}
      style={{ width: '100%', minHeight: '100vh', background: '#fff' }}>
      <Seo
        title="Agencia de branding en Monterrey: marca e identidad | Persuasivo"
        description="Logotipo, mensaje, voz y manual de identidad para empresas en Monterrey. Una marca clara, lista para usarse. Pide tu diagnóstico gratis."
        path="/servicios/branding"
        crumbs={[['Servicios', '/servicios'], ['Branding', '/servicios/branding']]}
      >
        <JsonLd data={{ '@context': 'https://schema.org', '@type': 'Service', name: 'Branding', description: 'Logotipo, mensaje, voz y manual de identidad para empresas en Monterrey. Una marca clara, lista para usarse. Pide tu diagnóstico gratis.', url: 'https://www.persuasivo.mx/servicios/branding', areaServed: 'México', provider: { '@id': 'https://www.persuasivo.mx/#organization' } }} />
      </Seo>
      <div className="bb-page" style={{ '--main': look.main, '--accent': look.accent, '--soft': look.soft }}>
        <BbHero raw={raw} name={name} look={look} onName={setRaw} onLook={setLook} />
        <div className="bb-wrap">
          <BbVoice name={name} look={look} />
          <BbSteps name={name} look={look} />
          <BbManual name={name} look={look} />
          <BbCases />
          <BbFaq />
          <BbCta name={name} look={look} />
        </div>
      </div>
      <Footer />
    </motion.div>
  );
}
