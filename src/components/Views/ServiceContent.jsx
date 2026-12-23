import React from 'react';
import { m as motion } from 'framer-motion';
import Seo, { JsonLd } from '../Seo';
import Footer from '../Navigation/Footer';
import VsHero from '../VideoStudio/VsHero';
import VsReel from '../VideoStudio/VsReel';
import VsTimeline from '../VideoStudio/VsTimeline';
import VsProcess from '../VideoStudio/VsProcess';
import VsPlans from '../VideoStudio/VsPlans';
import VsFaq from '../VideoStudio/VsFaq';
import VsCta from '../VideoStudio/VsCta';
import '../VideoStudio/videoStudio.css';

export default function ServiceContent() {
  React.useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}
      style={{ width: '100%', minHeight: '100vh', background: '#0b0b0c' }}>
      <Seo
        title="Videos para empresas en Monterrey: campañas B2B | Persuasivo"
        description="Campañas de video para empresas B2B en Monterrey: explican tu producto, muestran cómo trabajas y dan a conocer a tus líderes."
        path="/contenido"
        crumbs={[['Servicios', '/servicios'], ['Contenido en video', '/contenido']]}
      >
        <JsonLd data={{ '@context': 'https://schema.org', '@type': 'Service', name: 'Contenido en video', description: 'Campañas de video para empresas B2B en Monterrey: explican tu producto, muestran cómo trabajas y dan a conocer a tus líderes.', url: 'https://www.persuasivo.mx/contenido', areaServed: 'México', provider: { '@id': 'https://www.persuasivo.mx/#organization' } }} />
      </Seo>
      <div className="vs-page">
        <div className="vs-wrap">
          <VsHero />
          <VsReel />
          <VsTimeline />
          <VsProcess />
          <VsPlans />
          <VsFaq />
          <VsCta />
        </div>
      </div>
      <Footer />
    </motion.div>
  );
}
