export interface NavItem {
  label: string;
  href: string;
}

export const site = {
  nome: 'Guia da RMC',
  nomeCurto: 'Guia da RMC',
  cidade: 'Região Metropolitana de Campinas (SP)',
  descricao:
    'Portal de utilidades gratuitas no navegador para Campinas, Hortolândia, Sumaré e Região Metropolitana de Campinas: currículo PDF, frete, churrasco, obra e calculadoras.',
  url: 'https://caixa-ferramentas-hortolandia.somarsalis.workers.dev',
  contato: {
    whatsapp: '5519981933984',
    whatsappMensagem:
      'Olá, vi o portal Guia da RMC e quero saber sobre planos de anúncio.',
    email: 'silasramos@gmail.com',
    endereco: 'Hortolândia-SP',
    instagram: '',
  },
  ctaPrincipal: {
    label: 'Anunciar no portal',
    href: '/anuncie',
  },
  navegacao: [
    { label: 'Início', href: '/' },
    { label: 'Currículo PDF', href: '/curriculo' },
    { label: 'Frete', href: '/frete' },
    { label: 'Churrasco', href: '/churrasco' },
    { label: 'Obra', href: '/obra' },
    { label: 'Calculadoras', href: '/calculadoras' },
    { label: 'Anuncie', href: '/anuncie' },
  ] satisfies NavItem[],
} as const;

export function getWhatsAppUrl(customMessage?: string): string {
  const digits = site.contato.whatsapp.replace(/\D/g, '');
  const text = encodeURIComponent(customMessage ?? site.contato.whatsappMensagem);
  return `https://wa.me/${digits}?text=${text}`;
}
