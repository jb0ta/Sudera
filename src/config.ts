export const site = {
  name: 'Sudera',
  descriptor: 'Centro de Formação',
  tagline: 'Formação em Tecnologia e Inteligência Artificial',
  email: 'geral@sudera.pt', // placeholder until the domain exists
  phone: '966 232 280',
  address: 'Portugal',
  // Shown on course pages and in the footer. The official co-financing bar (PESSOAS 2030 + Portugal 2030 + EU emblem)
  // must come from the Managing Authority; drop it in public/img/barra-cofinanciamento.png and set the flag.
  // Certified partner that holds the approved PESSOAS 2030 operation. Fill in the name when confirmed.
  entidadePromotora: '',
  cofinanciamento: 'Formação cofinanciada pelo PESSOAS 2030, Portugal 2030 e União Europeia.',
  barraCofinanciamento: false,
  // n8n webhook that receives the contact form, e.g. 'https://n8n.itwithus.com/webhook/sudera-contact'.
  // Cloudflare Turnstile SITE key (public; the secret lives only in n8n).
  // The form goes live only when BOTH are set.
  formEndpoint: 'https://n8n.itwithus.com/webhook/sudera-contact',
  turnstileSiteKey: '0x4AAAAAAGbsVXWZuW5f2KoG',
  // n8n Chat Trigger (embedded mode). Empty string hides the chat button.
  chatEndpoint: 'https://n8n.itwithus.com/webhook/84987940-0e00-457e-b18c-e4faefdefc78/chat',
};

export const nav = [
  { href: '', label: 'Início' },
  { href: 'cursos/', label: 'Cursos' },
  { href: 'empresas/', label: 'Empresas' },
  { href: 'sobre/', label: 'Sobre' },
  { href: 'contacto/', label: 'Contacto' },
];

// Prefixes a path with the deploy base ('/Sudera/' now, '/' on sudera.pt).
export const url = (path = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path}`;
