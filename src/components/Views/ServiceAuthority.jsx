import React from 'react';
import { m as motion } from 'framer-motion';
import Seo, { JsonLd } from '../Seo';
import Footer from '../Navigation/Footer';
import FpProfile from '../FeedPage/FpProfile';
import FpRewrite from '../FeedPage/FpRewrite';
import FpCalendar from '../FeedPage/FpCalendar';
import FpIncluded from '../FeedPage/FpIncluded';
import FpCases from '../FeedPage/FpCases';
import FpComments from '../FeedPage/FpComments';
import FpCta from '../FeedPage/FpCta';
import { feedSectors } from '../../data/feedPage';
import '../FeedPage/feedPage.css';

export default function ServiceAuthority() {
  const [id, setId] = React.useState(feedSectors[0].id);
  const sector = feedSectors.find((s) => s.id === id);
  React.useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}
      style={{ width: '100%', minHeight: '100vh', background: 'var(--bg-void)' }}>
      <Seo
        title="Manejo de redes sociales en Monterrey | Persuasivo"
        description="Estrategia, textos, diseño y publicación de redes sociales para empresas en Monterrey. Desde $12,000 MXN al mes. Pide tu diagnóstico gratis."
        path="/servicios/redes-sociales"
        crumbs={[['Servicios', '/servicios'], ['Redes sociales y copywriting', '/servicios/redes-sociales']]}
      >
        <JsonLd data={{ '@context': 'https://schema.org', '@type': 'Service', name: 'Redes sociales y copywriting', description: 'Estrategia, textos, diseño y publicación de redes sociales para empresas en Monterrey. Desde $12,000 MXN al mes. Pide tu diagnóstico gratis.', url: 'https://www.persuasivo.mx/servicios/redes-sociales', areaServed: 'México', provider: { '@id': 'https://www.persuasivo.mx/#organization' } }} />
      </Seo>
      <div className="fp-page">
        <div className="fp-wrap">
          <FpProfile sector={sector} onSector={setId} />
          <FpRewrite sector={sector} onSector={setId} />
          <FpCalendar sector={sector} />
          <FpIncluded />
          <FpCases />
          <FpComments />
          <FpCta />
        </div>
      </div>
      <Footer />
    </motion.div>
  );
}
