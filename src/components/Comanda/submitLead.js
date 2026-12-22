import { LEAD_ENDPOINT } from '../../data/contact';
import { comandaServices } from '../../data/comanda';

// Envía el pedido por correo (formsubmit), único destino de los leads. `via` = 'WhatsApp' | 'Correo'.
// Si algo falla no se interrumpe la experiencia del visitante.
export async function submitLead(form, via) {
  const labels = form.services.map((id) => (comandaServices.find((s) => s.id === id) || {}).label || id);

  try {
    await fetch(LEAD_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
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
      }),
    });
  } catch (error) {
    console.error('Error al enviar el pedido por correo:', error);
  }
}
