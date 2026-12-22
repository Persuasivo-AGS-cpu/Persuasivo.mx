import React, { useEffect, useState } from 'react';
import Seo from '../Seo';
import Footer from '../Navigation/Footer';
import { postLead } from '../Comanda/submitLead';
import { track } from '../../data/analytics';
import { BOOKING_URL, waLink } from '../../data/contact';
import '../Comanda/comanda.css';

const slots = ['Entre semana, en la mañana', 'Entre semana, en la tarde', 'Me adapto'];
const empty = { name: '', contact: '', need: '', slot: '' };

const messageFor = (f) => [
  `Hola, soy ${f.name.trim() || '(sin nombre)'}. Quiero pedir el diagnóstico gratuito de 30 minutos.`,
  f.need.trim() && `Quiero resolver: ${f.need.trim()}`,
  f.slot && `Me queda bien: ${f.slot}`,
].filter(Boolean).join('\n');

export default function BookConsultation() {
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  useEffect(() => { window.scrollTo(0, 0); }, []);

  const onSubmit = async (e) => {
    e.preventDefault();
    if (status === 'sending') return;
    setStatus('sending');
    const ok = await postLead({
      Nombre: form.name,
      Contacto: form.contact,
      Que_Necesita: form.need,
      Horario: form.slot,
      _subject: 'NUEVO LEAD - Diagnóstico de 30 minutos',
    });
    if (ok) track('generate_lead', { form: 'diagnostico', via: 'Correo' });
    setStatus(ok ? 'sent' : 'error');
  };

  return (
    <div style={{ width: '100%', minHeight: '100vh', background: '#e6e2d9' }}>
      <Seo
        title="Diagnóstico gratis de 30 minutos | Persuasivo"
        description="Pide una llamada de 30 minutos sin costo. Revisamos cómo consigues clientes hoy y te decimos por dónde empezar."
        path="/consulta-gratis"
      />

      <div className="cm-page">
        <div className="cm-wrap cm-single">
          <header className="cm-head">
            <h1 className="cm-h1">Pide tu diagnóstico de 30 minutos.</h1>
            <p className="cm-lead">Revisamos cómo consigues clientes hoy y te decimos por dónde empezar. Sin costo y sin compromiso.</p>
          </header>

          {status === 'sent' ? (
            <div className="cm-form" role="status">
              <h2 style={{ fontWeight: 400, fontSize: '2.2rem' }}>Recibimos tu solicitud.</h2>
              <p>Te escribimos en menos de 24 horas a <strong>{form.contact}</strong> para acordar la hora.</p>
            </div>
          ) : (
            <form className="cm-form" onSubmit={onSubmit}>
              {BOOKING_URL && (
                <a className="cm-btn cm-btn--wa" href={BOOKING_URL} target="_blank" rel="noopener noreferrer">Elegir día y hora</a>
              )}
              <label className="cm-field"><span>Tu nombre *</span>
                <input type="text" name="name" autoComplete="name" required value={form.name} onChange={set('name')} />
              </label>
              <label className="cm-field"><span>WhatsApp o correo *</span>
                <input type="text" name="contact" required value={form.contact} onChange={set('contact')} />
              </label>
              <label className="cm-field"><span>¿Qué quieres resolver?</span>
                <textarea name="need" rows={3} maxLength={400} value={form.need} onChange={set('need')} />
              </label>
              <label className="cm-field"><span>¿Cuándo te queda bien?</span>
                <select name="slot" value={form.slot} onChange={set('slot')}>
                  <option value="">Lo acordamos después</option>
                  {slots.map((s) => <option key={s}>{s}</option>)}
                </select>
              </label>
              {status === 'error' && (
                <p className="cm-sent cm-sent--error" role="alert">No pudimos confirmar el envío. Tus datos siguen aquí: mándalos por WhatsApp con el botón de abajo o intenta de nuevo.</p>
              )}
              {status === 'sending' && (
                <p className="cm-sent" role="status">Puede tardar hasta 45 segundos. Si tienes prisa, mándalo por WhatsApp.</p>
              )}
              <button type="submit" className="cm-btn cm-btn--wa" disabled={status === 'sending'}>
                {status === 'sending' ? 'Enviando…' : 'Pedir mi diagnóstico'}
              </button>
              <a className="cm-btn cm-btn--ghost" href={waLink(messageFor(form))} target="_blank" rel="noopener noreferrer">Prefiero WhatsApp</a>
            </form>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
}
