import React from 'react';
import { m as motion } from 'framer-motion';
import Seo from '../Seo';
import Footer from '../Navigation/Footer';
import PpMasthead from '../Paper/PpMasthead';
import PpTicker from '../Paper/PpTicker';
import PpHeadline from '../Paper/PpHeadline';
import PpIndex from '../Paper/PpIndex';
import PpWhy from '../Paper/PpWhy';
import PpInside from '../Paper/PpInside';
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
        description="Persuasivo es una agencia de marketing digital en Monterrey. Conoce a Abraham Garza, quién hace el trabajo y cómo trabajamos."
        path="/nosotros"
        crumbs={[['Nosotros', '/nosotros']]}
      />

      <div className="pp-page">
        <div className="pp-sheet">
          <PpMasthead />
          <PpTicker />
          <div className="pp-front">
            <PpHeadline />
            <PpIndex />
            <PpWhy />
          </div>
          <PpInside />
          <PpClassified />
        </div>
      </div>

      <Footer />
    </motion.div>
  );
}
