export const site = {
  name: 'Sudera',
  descriptor: 'Centro de Formação',
  tagline: 'Formação em Tecnologia e IA · Algarve',
  email: 'geral@sudera.pt', // placeholder until the domain exists
  phone: '966 232 280',
  address: 'Algarve, Portugal',
  // n8n webhook that receives the contact form, e.g. 'https://n8n.itwithus.com/webhook/sudera-contact'.
  // Cloudflare Turnstile SITE key (public; the secret lives only in n8n).
  // The form goes live only when BOTH are set.
  formEndpoint: 'https://n8n.itwithus.com/webhook/sudera-contact',
  turnstileSiteKey: '0x4AAAAAAGbsVXWZuW5f2KoG',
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
