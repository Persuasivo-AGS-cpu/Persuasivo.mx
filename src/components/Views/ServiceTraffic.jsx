import React from 'react';
import { m as motion } from 'framer-motion';
import Seo, { JsonLd } from '../Seo';
import Footer from '../Navigation/Footer';
import SrWindow from '../SearchPage/SrWindow';
import SrAd from '../SearchPage/SrAd';
import SrOrganic from '../SearchPage/SrOrganic';
import SrCases from '../SearchPage/SrCases';
import SrPaa from '../SearchPage/SrPaa';
import SrMore from '../SearchPage/SrMore';
import SrPanel from '../SearchPage/SrPanel';
import '../SearchPage/searchPage.css';

export default function ServiceTraffic() {
  React.useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}
      style={{ width: '100%', minHeight: '100vh', background: 'var(--bg-void)' }}>
      <Seo
        title="Agencia de Google Ads y Meta Ads en Monterrey | Persuasivo"
        description="Campañas en Google, Facebook e Instagram para empresas en Monterrey: aparece cuando te buscan y llega antes a quien aún no te conoce."
        path="/servicios/google-ads-meta-ads"
        crumbs={[['Servicios', '/servicios'], ['Google Ads y Meta Ads', '/servicios/google-ads-meta-ads']]}
      >
        <JsonLd data={{ '@context': 'https://schema.org', '@type': 'Service', name: 'Google Ads y Meta Ads', description: 'Campañas en Google, Facebook e Instagram para empresas en Monterrey: aparece cuando te buscan y llega antes a quien aún no te conoce.', url: 'https://www.persuasivo.mx/servicios/google-ads-meta-ads', areaServed: 'México', provider: { '@id': 'https://www.persuasivo.mx/#organization' } }} />
      </Seo>
      <div className="sr-page">
        <SrWindow>
          <div className="sr-body">
            <div className="sr-main">
              <SrAd />
              <SrOrganic />
              <SrCases />
              <SrPaa />
              <SrMore />
            </div>
            <SrPanel />
          </div>
        </SrWindow>
      </div>
      <Footer />
    </motion.div>
  );
}
