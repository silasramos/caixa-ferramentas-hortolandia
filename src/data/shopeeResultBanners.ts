// ARQUIVO GERADO AUTOMATICAMENTE PELO PAINEL LOCAL:
// ferramentas_banners/painel_banners.py
// Fonte de verdade editável: src/data/banners_baseutil.json

export type ShopeeFallbackCategory =
  | 'reforma_pintura'
  | 'churrasco'
  | 'embalagens_mudanca'
  | 'comercio_lojista'
  | 'papelaria_escritorio'
  | 'financas_organizacao'
  | 'automotivo_energia'
  | 'geral';

export interface ShopeeResultBannerConfig {
  url: string;
  title: string;
  badge: string;
  cta: string;
  fallbackCategory: ShopeeFallbackCategory;
}

export const shopeeResultBannerFallback: ShopeeResultBannerConfig = {
  url: 'https://s.shopee.com.br/6L7Fv6uqRi',
  title: 'Utilidades para Casa, Trabalho e Dia a Dia na Shopee',
  badge: 'Seleção fixa • Shopee',
  cta: 'Ver categoria na Shopee',
  fallbackCategory: 'geral',
};

export const shopeeResultBannersPorRota: Record<string, ShopeeResultBannerConfig> = {
  '/atacado': {
    url: 'https://s.shopee.com.br/3g6UjdWjpT',
    title: 'Maquininha, Embalagens, Balança e Apoio ao Lojista na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'comercio_lojista',
  },
  '/avista': {
    url: 'https://s.shopee.com.br/7fcdVAHKTc',
    title: 'Livros de Finanças, Planners e Organização na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'financas_organizacao',
  },
  '/caixa-dagua': {
    url: 'https://s.shopee.com.br/BWcZfcGYI',
    title: 'Materiais de Reforma e Pintura na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'reforma_pintura',
  },
  '/campinas/frete': {
    url: 'https://s.shopee.com.br/6L7Fv6uqRi',
    title: 'Utilidades recomendadas na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'geral',
  },
  '/churrasco': {
    url: 'https://s.shopee.com.br/gStApUIrm',
    title: 'Churrasqueira, Carvão, Espetos e Acessórios na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'churrasco',
  },
  '/combustivel': {
    url: 'https://s.shopee.com.br/8VBkVHUPfr',
    title: 'Acessórios Automotivos, Carregadores e Organização na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'automotivo_energia',
  },
  '/contrato': {
    url: 'https://s.shopee.com.br/6L7FvPIN8F',
    title: 'Papelaria, Impressora, Tinta e Escritório na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'papelaria_escritorio',
  },
  '/cubagem': {
    url: 'https://s.shopee.com.br/40jL9GNYAa',
    title: 'Caixas, Fita Adesiva, Plástico Bolha e Etiquetas na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'embalagens_mudanca',
  },
  '/curriculo': {
    url: 'https://s.shopee.com.br/6L7FvPIN8F',
    title: 'Papelaria, Impressora, Tinta e Escritório na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'papelaria_escritorio',
  },
  '/custo-carro': {
    url: 'https://s.shopee.com.br/8VBkVHUPfr',
    title: 'Acessórios Automotivos, Carregadores e Organização na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'automotivo_energia',
  },
  '/decimo-terceiro': {
    url: 'https://s.shopee.com.br/7fcdVAHKTc',
    title: 'Livros de Finanças, Planners e Organização na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'financas_organizacao',
  },
  '/dias': {
    url: 'https://s.shopee.com.br/30qnxWxicO',
    title: 'Agendas, Calendários e Organização de Mesa na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'geral',
  },
  '/dividas': {
    url: 'https://s.shopee.com.br/7fcdVAHKTc',
    title: 'Livros de Finanças, Planners e Organização na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'financas_organizacao',
  },
  '/divisor': {
    url: 'https://s.shopee.com.br/6L7Fv6uqRi',
    title: 'Utilidades para Casa, Trabalho e Dia a Dia na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'geral',
  },
  '/energia': {
    url: 'https://s.shopee.com.br/8VBkVHUPfr',
    title: 'Acessórios Automotivos, Carregadores e Organização na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'automotivo_energia',
  },
  '/equilibrio': {
    url: 'https://s.shopee.com.br/3g6UjdWjpT',
    title: 'Maquininha, Embalagens, Balança e Apoio ao Lojista na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'comercio_lojista',
  },
  '/ferias': {
    url: 'https://s.shopee.com.br/7fcdVAHKTc',
    title: 'Livros de Finanças, Planners e Organização na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'financas_organizacao',
  },
  '/financiamento': {
    url: 'https://s.shopee.com.br/7fcdVAHKTc',
    title: 'Livros de Finanças, Planners e Organização na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'financas_organizacao',
  },
  '/frete': {
    url: 'https://s.shopee.com.br/40jL9GNYAa',
    title: 'Caixas, Fita Adesiva, Plástico Bolha e Etiquetas na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'embalagens_mudanca',
  },
  '/hora-extra': {
    url: 'https://s.shopee.com.br/7fcdVAHKTc',
    title: 'Livros de Finanças, Planners e Organização na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'financas_organizacao',
  },
  '/hortolandia/frete': {
    url: 'https://s.shopee.com.br/6L7Fv6uqRi',
    title: 'Utilidades recomendadas na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'geral',
  },
  '/imc': {
    url: 'https://s.shopee.com.br/40jL9TV5Me',
    title: 'Garrafas de Água, Balança Digital e Bem-Estar na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'geral',
  },
  '/juros-compostos': {
    url: 'https://s.shopee.com.br/7fcdVAHKTc',
    title: 'Livros de Finanças, Planners e Organização na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'financas_organizacao',
  },
  '/lista-mercado': {
    url: 'https://s.shopee.com.br/3qPuxFC6Ms',
    title: 'Organizadores de Despensa e Sacolas Retornáveis na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'geral',
  },
  '/medidas-obra': {
    url: 'https://s.shopee.com.br/BWcZfcGYI',
    title: 'Materiais de Reforma e Pintura na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'reforma_pintura',
  },
  '/mei': {
    url: 'https://s.shopee.com.br/3g6UjdWjpT',
    title: 'Maquininha, Embalagens, Balança e Apoio ao Lojista na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'comercio_lojista',
  },
  '/moradia': {
    url: 'https://s.shopee.com.br/7fcdVAHKTc',
    title: 'Livros de Finanças, Planners e Organização na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'financas_organizacao',
  },
  '/mudanca': {
    url: 'https://s.shopee.com.br/40jL9GNYAa',
    title: 'Caixas, Fita Adesiva, Plástico Bolha e Etiquetas na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'embalagens_mudanca',
  },
  '/obra': {
    url: 'https://s.shopee.com.br/BWcZfcGYI',
    title: 'Materiais de Reforma e Pintura na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'reforma_pintura',
  },
  '/orcamento': {
    url: 'https://s.shopee.com.br/6L7FvPIN8F',
    title: 'Papelaria, Impressora, Tinta e Escritório na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'papelaria_escritorio',
  },
  '/pdf': {
    url: 'https://s.shopee.com.br/6L7FvPIN8F',
    title: 'Papelaria, Impressora, Tinta e Escritório na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'papelaria_escritorio',
  },
  '/piso': {
    url: 'https://s.shopee.com.br/20yGlxD8tg',
    title: 'Niveladores, Espaçadores e Ferramentas para Piso na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'reforma_pintura',
  },
  '/pix': {
    url: 'https://s.shopee.com.br/2gDxZFUqky',
    title: 'Suporte de Pix, Display de Balcão e Maquininha na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'comercio_lojista',
  },
  '/porcentagem': {
    url: 'https://s.shopee.com.br/4LMBYN5I5Y',
    title: 'Calculadoras de Mesa e Escritório na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'geral',
  },
  '/preco': {
    url: 'https://s.shopee.com.br/3g6UjdWjpT',
    title: 'Maquininha, Embalagens, Balança e Apoio ao Lojista na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'comercio_lojista',
  },
  '/promocao': {
    url: 'https://s.shopee.com.br/Lq2n5IyHg',
    title: 'Etiquetas de Preço, Placas e Apoio ao Lojista na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'comercio_lojista',
  },
  '/qrcode': {
    url: 'https://s.shopee.com.br/3BAEALXIpU',
    title: 'Etiquetas Térmicas e Display de Acrílico na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'papelaria_escritorio',
  },
  '/recibo': {
    url: 'https://s.shopee.com.br/6L7FvPIN8F',
    title: 'Papelaria, Impressora, Tinta e Escritório na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'papelaria_escritorio',
  },
  '/rescisao': {
    url: 'https://s.shopee.com.br/7fcdVAHKTc',
    title: 'Livros de Finanças, Planners e Organização na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'financas_organizacao',
  },
  '/rodovias': {
    url: 'https://s.shopee.com.br/3Vn4Z0ZI3l',
    title: 'Suporte Celular, Carregador Veicular e Viagem na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'automotivo_energia',
  },
  '/servicos': {
    url: 'https://s.shopee.com.br/6L7Fv6uqRi',
    title: 'Utilidades recomendadas na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'geral',
  },
  '/sumare/frete': {
    url: 'https://s.shopee.com.br/6L7Fv6uqRi',
    title: 'Utilidades recomendadas na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'geral',
  },
  '/tabelas/checklist-mudanca': {
    url: 'https://s.shopee.com.br/6L7Fv6uqRi',
    title: 'Utilidades recomendadas na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'geral',
  },
  '/tabelas/formulas-porcentagem': {
    url: 'https://s.shopee.com.br/6L7Fv6uqRi',
    title: 'Utilidades recomendadas na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'geral',
  },
  '/tabelas/regras-mei': {
    url: 'https://s.shopee.com.br/6L7Fv6uqRi',
    title: 'Utilidades recomendadas na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'geral',
  },
  '/taxas-marketplace': {
    url: 'https://s.shopee.com.br/3g6UjdWjpT',
    title: 'Maquininha, Embalagens, Balança e Apoio ao Lojista na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'comercio_lojista',
  },
  '/tinta': {
    url: 'https://shopee.com.br/search?keyword=rolo%20pintura%20tinta%20fita%20crepe%20pincel',
    title: 'Rolos, Pincéis, Fita Crepe e Acessórios de Pintura na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'reforma_pintura',
  },
};

export function normalizarRotaShopee(pathname: string): string {
  const limpa = pathname.split('?')[0].split('#')[0].replace(/\/+$/, '');
  return limpa || '/';
}

export function getShopeeResultBanner(pathname: string): {
  config: ShopeeResultBannerConfig;
  usouFallback: boolean;
} | null {
  const rota = normalizarRotaShopee(pathname);
  if (Object.prototype.hasOwnProperty.call(shopeeResultBannersPorRota, rota)) {
    const especifico = shopeeResultBannersPorRota[rota];
    if (!especifico.url.trim()) return null;
    return { config: especifico, usouFallback: false };
  }
  if (!shopeeResultBannerFallback.url.trim()) return null;
  return { config: shopeeResultBannerFallback, usouFallback: true };
}
