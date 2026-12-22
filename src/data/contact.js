export const WA_NUMBER = '528110802911';

export const waLink = (text = 'Hola, quiero una cotización') =>
  `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;

// Destino de los pedidos por correo (formsubmit). Mismo valor que el formulario anterior.
export const LEAD_ENDPOINT = 'https://formsubmit.co/ajax/hola@persuasivo.mx';

// Calendario público (Cal.com o Calendly). Vacío = /consulta-gratis pide la llamada por formulario.
// Ejemplo: 'https://cal.com/persuasivo/diagnostico'
export const BOOKING_URL = '';
