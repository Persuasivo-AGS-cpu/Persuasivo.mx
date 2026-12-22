import React from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import Footer from '../Navigation/Footer';

const legalDocs = {
  privacy: {
    title: "Aviso de Privacidad",
    path: "privacidad",
    description: "Qué datos recibe Persuasivo en sus formularios, para qué los usa y cómo pedir acceso, corrección o eliminación.",
    lastUpdated: "Última actualización: Diciembre 2026",
    content: (
      <>
        <h3>1. Recopilación de Datos</h3>
        <p>En Persuasivo, valoramos y respetamos tu privacidad industrial. Recopilamos información corporativa (nombres, correos, datos de facturación) exclusivamente a través de nuestros formularios con encriptación activa, con el único fin de proveer nuestras arquitecturas digitales y diseñar ecosistemas a medida.</p>
        
        <h3>2. Uso de la Información</h3>
        <p>Tus datos son armas estratégicas y los tratamos como tal. Jamás comercializaremos tu información con terceros, brokers de datos, ni agencias competidoras. Los datos se emplean estrictamente para ejecución de campaña, auditorías UX, y comunicación operativa.</p>
        
        <h3>3. Seguridad Estructural</h3>
        <p>El sitio está alojado en Vercel y viaja cifrado (HTTPS). Los formularios nos llegan por correo a través del servicio FormSubmit. Si nos escribes por WhatsApp, aplican también las condiciones de WhatsApp.</p>
        
        <h3>4. Derechos ARCO</h3>
        <p>Tienes en todo momento el control absoluto. Puedes solicitar el acceso, rectificación, cancelación u oposición al tratamiento de tus datos escribiendo directamente a nuestro enlace de seguridad: hola@persuasivo.mx.</p>
      </>
    )
  },
  terms: {
    title: "Términos de Servicio",
    path: "terminos",
    description: "Condiciones generales de los servicios de Persuasivo.",
    lastUpdated: "Última actualización: Diciembre 2026",
    content: (
      <>
        <h3>1. Naturaleza del Servicio</h3>
        <p>Persuasivo no es una agencia de "entregables sueltos". Somos arquitectos corporativos. Al contratar nuestros ecosistemas, adquieres una infraestructura completa. No garantizamos resultados mágicos; garantizamos ingeniería de precisión que multiplica exponencialmente tus probabilidades de cierre de venta.</p>
        
        <h3>2. Propiedad Intelectual</h3>
        <p>Todo el código fuente, los diseños estructurales de React, los hooks de conversión y arquitecturas de campaña desarrollados durante la fase de prueba pertenecen a Persuasivo, y el licenciamiento total al cliente ocurre de manera automatizada tras la liquidación final del contrato.</p>
        
        <h3>3. Responsabilidades Bilaterales</h3>
        <p>Nos encargamos del aspecto técnico, estético y persuasivo. Sin embargo, la calidad del producto final (servicio de la clínica, el despacho, o software SaaS) y el seguimiento manual a los prospectos filtrados recae enteramente en la operación interna del cliente corporativo.</p>
      </>
    )
  },
  cookies: {
    title: "Política de Cookies",
    path: "cookies",
    description: "Qué cookies usa persuasivo.mx, cuándo se activan y cómo cambiar tu decisión.",
    lastUpdated: "Última actualización: Diciembre 2026",
    content: (
      <>
        <h3>1. Qué usamos</h3>
        <p>El sitio funciona sin cookies de publicidad. Si aceptas la medición, usamos Google Analytics para saber qué páginas se visitan y qué botones se usan. Sin tu permiso, no se carga.</p>

        <h3>2. Para qué</h3>
        <p>Para mejorar el sitio y entender de dónde llegan los contactos. No enviamos a Google Analytics tu nombre, correo, teléfono ni lo que escribes en los formularios.</p>

        <h3>3. Cómo cambiar tu decisión</h3>
        <p>Guardamos tu respuesta en este navegador. Para volver a elegir, borra los datos de persuasivo.mx en la configuración de tu navegador.</p>
      </>
    )
  }
};

export default function LegalView({ setView, docType }) {
  const doc = legalDocs[docType];

  return (
    <motion.div 
      key={`legal-${docType}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, filter: 'blur(10px)' }}
      transition={{ duration: 0.6 }}
      style={{
        width: '100vw',
        height: '100vh',
        overflowY: 'auto',
        overflowX: 'hidden',
        background: 'var(--bg-void)',
        display: 'flex',
        flexDirection: 'column'
      }}
    >
      <Helmet>
        <title>{`${doc.title} | Persuasivo`}</title>
        <meta name="description" content={doc.description} />
        <link rel="canonical" href={`https://www.persuasivo.mx/legal/${doc.path}`} />
      </Helmet>

      <style>{`
        ::-webkit-scrollbar { width: 0px; } 
        .legal-content h3 {
          color: var(--text-primary);
          font-size: 1.4rem;
          font-weight: 800;
          margin: 3rem 0 1rem 0;
          letter-spacing: -0.02em;
        }
        .legal-content p {
          color: var(--text-secondary);
          font-size: 1.1rem;
          line-height: 1.8;
          margin-bottom: 1.5rem;
        }
      `}</style>
      
      <div style={{ flex: 1, padding: '15vh 5vw 10vh 5vw', display: 'flex', justifyContent: 'center' }}>
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          style={{ width: '100%', maxWidth: '800px' }}
        >
          {/* Header del Documento */}
          <div style={{ borderBottom: '1px solid var(--border-subtle)', paddingBottom: '2rem', marginBottom: '3rem' }}>
            <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 900, color: 'var(--text-primary)', letterSpacing: '-0.04em', margin: 0 }}>
              {doc.title}
            </h1>
            <p style={{ color: 'var(--neon-text)', marginTop: '1rem', fontWeight: 600, fontSize: '0.9rem', letterSpacing: '1px', textTransform: 'uppercase' }}>
              {doc.lastUpdated}
            </p>
          </div>

          {/* Cuerpo Legal Typográfico */}
          <div className="legal-content">
            {doc.content}
          </div>
        </motion.div>
      </div>

      <Footer setView={setView} />
    </motion.div>
  );
}
