export interface NavItem {
  label: string;
  href: string;
}

export const site = {
  nome: 'Caixa de Ferramentas de Hortolândia',
  nomeCurto: 'Caixa de Ferramentas',
  cidade: 'Hortolândia-SP',
  descricao:
    'Portal de utilidades gratuitas no navegador para moradores de Hortolândia-SP: currículo PDF, frete por bairro, churrasco e obra.',
  url: '', /* TODO: dado real - domínio ainda não definido */
  contato: {
    whatsapp: '', /* TODO: dado real - preencher WhatsApp comercial */
    whatsappMensagem:
      'Olá, vi o portal Caixa de Ferramentas de Hortolândia e quero saber sobre planos de anúncio.',
    email: '', /* TODO: dado real - preencher e-mail comercial */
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
    { label: 'Anuncie', href: '/anuncie' },
  ] satisfies NavItem[],
} as const;

export function getWhatsAppUrl(customMessage?: string): string | null {
  const digits = site.contato.whatsapp.replace(/\D/g, '');
  if (!digits) return null;
  const text = encodeURIComponent(customMessage ?? site.contato.whatsappMensagem);
  return `https://wa.me/${digits}?text=${text}`;
}
