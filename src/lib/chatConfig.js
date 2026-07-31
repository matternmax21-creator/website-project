// AI intake chat assistant — per-client configuration.
//
// This is the one file you edit to "plug in" the assistant for a new client:
// swap the business info, services, and FAQs below, point CHAT_LEAD_WEBHOOK_URL
// (set as an env var on the hosting platform, not here) at that client's lead
// inbox, and flip `enabled` to true once they've signed off.
//
// No secrets live in this file — it's imported by both the browser bundle and
// the server function, so API keys stay in environment variables only
// (see .env.example).

export const CHAT_CONFIG = {
  // Master switch. Keep false until the client has agreed to the upsell —
  // the widget renders nothing on the site while this is false.
  enabled: false,

  apiEndpoint: '/api/chat',

  businessName: 'Golden Nails & Spa',
  phone: '(480) 730-0040',
  hours: 'Mon–Fri 9:30am–7:00pm, Sat 9:30am–6:00pm, Sun 10:00am–5:00pm',

  // Extra guidance folded into the system prompt — tune the voice per client.
  tone: 'Be warm, concise, and professional, like a friendly front-desk receptionist.',

  services: [
    { name: 'Classic Manicure', price: 'from $25', desc: 'Shape, cuticle care, and polish.' },
    { name: 'Gel Manicure', price: 'from $35', desc: 'Long-lasting, chip-resistant shine.' },
    { name: 'Dip Powder (SNS)', price: 'from $45', desc: 'Strong, natural-looking, no UV needed.' },
    { name: 'Gel-X / Acrylic Full Set', price: 'from $55', desc: 'Durable length and shape, any style.' },
    { name: 'Spa Pedicure', price: 'from $40', desc: 'Soak, scrub, massage, and polish.' },
    { name: 'Nail Art & Add-Ons', price: 'from $5', desc: 'Chrome, ombré, and hand-painted design.' }
  ],

  faqs: [
    { q: 'Do you take walk-ins?', a: 'Yes, walk-ins are welcome every day, though booking ahead guarantees your time slot.' },
    { q: 'Do you require a deposit?', a: 'No deposit is required for standard appointments.' },
    { q: 'Is parking available?', a: 'Yes, free parking is available directly in front of the salon.' }
  ],

  // UI copy, per language. Add more locale keys as needed.
  // Note: the panel header shows `businessName` above automatically — no
  // need to repeat it here. Use "{phone}" in `error` and it's swapped for
  // the `phone` value above at render time.
  labels: {
    en: {
      bubbleLabel: 'Chat with us',
      greeting: "Hi! I'm here to help with questions about services, pricing, or booking. What can I help you with?",
      placeholder: 'Type a message…',
      send: 'Send',
      leadConfirmation: "Thanks — we've got your info and will be in touch soon.",
      error: 'Something went wrong sending that. Please try again, or call us at {phone}.'
    },
    es: {
      bubbleLabel: 'Chatea con nosotros',
      greeting: '¡Hola! Estoy aquí para ayudarte con preguntas sobre servicios, precios o reservas. ¿En qué puedo ayudarte?',
      placeholder: 'Escribe un mensaje…',
      send: 'Enviar',
      leadConfirmation: 'Gracias — ya tenemos tu información y te contactaremos pronto.',
      error: 'Algo salió mal al enviar eso. Intenta de nuevo, o llámanos al {phone}.'
    }
  }
};
