import { LEAD_ENDPOINT } from '../../data/contact';
import { comandaServices } from '../../data/comanda';
import { track } from '../../data/analytics';

// Envía el pedido por correo (formsubmit), único destino de los leads. `via` = 'WhatsApp' | 'Correo'.
// Devuelve true solo si el servicio confirma la entrega; quien llama decide qué mostrar si falla.
// Si el servicio no contesta en este tiempo, se avisa a la persona en vez de dejarla esperando.
const TIMEOUT_MS = 12000;

export async function postLead(fields) {
  const abort = new AbortController();
  const timer = setTimeout(() => abort.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(LEAD_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(fields),
      signal: abort.signal,
    });
    const data = await res.json().catch(() => ({}));
    return res.ok && String(data.success) === 'true';
  } catch (error) {
    console.error('Error al enviar el pedido por correo:', error);
    return false;
  } finally {
    clearTimeout(timer);
  }
}

export async function submitLead(form, via) {
  const labels = form.services.map((id) => (comandaServices.find((s) => s.id === id) || {}).label || id);

  const ok = await postLead({
    Nombre: form.name,
    Empresa: form.company,
    Whatsapp: form.phone,
    Email: form.email,
    Servicios: labels.join(', '),
    Para_Cuando: form.timing,
    Presupuesto: form.budget,
    Notas: form.notes,
    Enviado_Por: via,
    _subject: 'NUEVO LEAD - Comanda Persuasivo',
  });
  if (ok) track('generate_lead', { form: 'comanda', via });
  return ok;
}
