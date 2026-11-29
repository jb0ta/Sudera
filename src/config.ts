export const site = {
  name: 'Sudera',
  descriptor: 'Centro de Formação',
  tagline: 'Formação certificada em Tecnologia e IA · Algarve',
  email: 'geral@sudera.pt', // placeholder until the domain exists
  phone: '',
  address: 'Algarve, Portugal',
  // n8n webhook that receives the contact form. Empty = form shows as inactive.
  formEndpoint: '',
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
