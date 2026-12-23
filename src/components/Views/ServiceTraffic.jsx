import React from 'react';
import { m as motion } from 'framer-motion';
import Seo, { JsonLd } from '../Seo';
import Footer from '../Navigation/Footer';
import SrHero from '../SearchPage/SrHero';
import SrFilter from '../SearchPage/SrFilter';
import { SrCompare, SrTimeline, SrCases, SrFaq, SrCta } from '../SearchPage/SrInfo';
import { adPresets, buildAd } from '../../data/searchPage';
import '../SearchPage/searchPage.css';

export default function ServiceTraffic() {
  // Lo que escribe el visitante arma los anuncios, el mensaje de ejemplo y el WhatsApp. No se envía a ningún lado.
  const [biz, setBiz] = React.useState({ what: adPresets[0].what, where: adPresets[0].where });
  const ad = buildAd(biz.what, biz.where);
  React.useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}
      style={{ width: '100%', minHeight: '100vh', background: '#fff' }}>
      <Seo
        title="Agencia de Google Ads y Meta Ads en Monterrey | Persuasivo"
        description="Campañas en Google, Facebook e Instagram para empresas en Monterrey: aparece cuando te buscan y llega antes a quien aún no te conoce."
        path="/servicios/google-ads-meta-ads"
        crumbs={[['Servicios', '/servicios'], ['Google Ads y Meta Ads', '/servicios/google-ads-meta-ads']]}
      >
        <JsonLd data={{ '@context': 'https://schema.org', '@type': 'Service', name: 'Google Ads y Meta Ads', description: 'Campañas en Google, Facebook e Instagram para empresas en Monterrey: aparece cuando te buscan y llega antes a quien aún no te conoce.', url: 'https://www.persuasivo.mx/servicios/google-ads-meta-ads', areaServed: 'México', provider: { '@id': 'https://www.persuasivo.mx/#organization' } }} />
      </Seo>
      <div className="sr-page">
        <div className="sr-wrap">
          <SrHero what={biz.what} where={biz.where} ad={ad} onChange={(what, where) => setBiz({ what, where })} />
          <SrFilter ad={ad} />
          <SrCompare />
          <SrTimeline />
          <SrCases />
          <SrFaq />
          <SrCta ad={ad} />
        </div>
      </div>
      <Footer />
    </motion.div>
  );
}
