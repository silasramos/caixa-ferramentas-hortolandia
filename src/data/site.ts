export interface NavItem {
  label: string;
  href: string;
}

export const site = {
  nome: 'Base Útil',
  nomeCurto: 'Base Útil',
  cidade: 'Brasil',
  dominioPrevisto: 'baseutil.com.br',
  descricao:
    'Ferramentas, calculadoras, simuladores e utilidades gratuitas no navegador para o dia a dia em todo o Brasil: currículo PDF, frete, churrasco, obra, finanças e MEI.',
  url: 'https://caixa-ferramentas-hortolandia.somarsalis.workers.dev',
  contato: {
    whatsapp: '5519981933984',
    whatsappMensagem:
      'Olá, vi o portal Base Útil e gostaria de saber mais sobre parcerias digitais.',
    email: 'silasramos@gmail.com',
    endereco: 'Brasil',
    instagram: '',
  },
  parceiros: {
    guiaDosDescontos: {
      nome: 'Guia dos Descontos',
      url: 'https://guiadosdescontos.com.br/',
    },
    auroraPdvMei: {
      nome: 'Aurora PDV MEI',
      // TODO: inserir a URL externa oficial do Aurora PDV MEI quando publicada
      url: '/calculadoras?cat=comercio#catalogo',
    },
  },
  ctaPrincipal: {
    label: 'Ver ofertas no Guia dos Descontos',
    href: 'https://guiadosdescontos.com.br/',
  },
  navegacao: [
    { label: 'Início', href: '/' },
    { label: 'Currículo PDF', href: '/curriculo' },
    { label: 'Frete', href: '/frete' },
    { label: 'Churrasco', href: '/churrasco' },
    { label: 'Obra', href: '/obra' },
    { label: 'Calculadoras', href: '/calculadoras' },
  ] satisfies NavItem[],
} as const;

export function getWhatsAppUrl(customMessage?: string): string {
  const digits = site.contato.whatsapp.replace(/\D/g, '');
  const text = encodeURIComponent(customMessage ?? site.contato.whatsappMensagem);
  return `https://wa.me/${digits}?text=${text}`;
}
