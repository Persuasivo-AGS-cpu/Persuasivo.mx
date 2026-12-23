import React from 'react';
import { m as motion } from 'framer-motion';
import Seo, { JsonLd } from '../Seo';
import Footer from '../Navigation/Footer';
import PpMasthead from '../Paper/PpMasthead';
import PpTicker from '../Paper/PpTicker';
import PpHeadline from '../Paper/PpHeadline';
import PpIndex from '../Paper/PpIndex';
import PpInterview from '../Paper/PpInterview';
import PpNews from '../Paper/PpNews';
import PpMethod from '../Paper/PpMethod';
import PpClassified from '../Paper/PpClassified';
import '../Paper/paper.css';

export default function AboutPage() {
  React.useEffect(() => { window.scrollTo({ top: 0 }); }, []);

  return (
    <motion.div
      key="about"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      style={{ width: '100%', minHeight: '100vh', background: '#f4efe4' }}
    >
      <Seo
        title="Quiénes somos: Abraham Garza y Persuasivo, Monterrey"
        description="Conoce a Abraham Garza, fundador de Persuasivo en Monterrey: por qué empezó la agencia, cómo trabaja y los proyectos que ha hecho."
        path="/nosotros"
        crumbs={[['Nosotros', '/nosotros']]}
      >
        <JsonLd data={{
          '@context': 'https://schema.org',
          '@type': 'AboutPage',
          url: 'https://www.persuasivo.mx/nosotros',
          mainEntity: {
            '@type': 'Person',
            name: 'Abraham Garza',
            jobTitle: 'Fundador de Persuasivo',
            image: 'https://www.persuasivo.mx/nosotros/abraham-garza.webp',
            worksFor: { '@id': 'https://www.persuasivo.mx/#organization' },
          },
        }} />
      </Seo>

      <div className="pp-page">
        <div className="pp-sheet">
          <PpMasthead />
          <PpTicker />
          <div className="pp-front">
            <PpHeadline />
            <PpInterview />
            <PpIndex />
          </div>
          <PpNews />
          <PpMethod />
          <PpClassified />
        </div>
      </div>

      <Footer />
    </motion.div>
  );
}
