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

const bannerGrupos: Record<ShopeeFallbackCategory, ShopeeResultBannerConfig> = {
  reforma_pintura: {
    url: 'https://shopee.com.br/search?keyword=materiais%20de%20reforma%20pintura%20construcao',
    title: 'Materiais de Reforma e Pintura na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'reforma_pintura',
  },
  churrasco: {
    url: 'https://shopee.com.br/search?keyword=churrasqueira%20carvao%20espetos%20acessorios',
    title: 'Churrasqueira, Carvão, Espetos e Acessórios na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'churrasco',
  },
  embalagens_mudanca: {
    url: 'https://shopee.com.br/search?keyword=caixas%20papelao%20fita%20adesiva%20plastico%20bolha%20etiquetas',
    title: 'Caixas, Fita Adesiva, Plástico Bolha e Etiquetas na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'embalagens_mudanca',
  },
  comercio_lojista: {
    url: 'https://shopee.com.br/search?keyword=maquininha%20balanca%20digital%20embalagens%20lojista',
    title: 'Maquininha, Embalagens, Balança e Apoio ao Lojista na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'comercio_lojista',
  },
  papelaria_escritorio: {
    url: 'https://shopee.com.br/search?keyword=papelaria%20escritorio%20impressora%20tinta%20sulfite',
    title: 'Papelaria, Impressora, Tinta e Escritório na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'papelaria_escritorio',
  },
  financas_organizacao: {
    url: 'https://shopee.com.br/search?keyword=livros%20financas%20pessoais%20planner%20organizacao',
    title: 'Livros de Finanças, Planners e Organização na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'financas_organizacao',
  },
  automotivo_energia: {
    url: 'https://shopee.com.br/search?keyword=acessorios%20automotivos%20carregadores%20organizacao%20carro',
    title: 'Acessórios Automotivos, Carregadores e Organização na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'automotivo_energia',
  },
  geral: {
    url: 'https://shopee.com.br/search?keyword=organizacao%20utilidades%20casa%20escritorio',
    title: 'Utilidades para Casa, Trabalho e Dia a Dia na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'geral',
  },
};

export const shopeeResultBannerFallback: ShopeeResultBannerConfig = bannerGrupos.geral;

/**
 * Mapeamento por rota (normalizada sem barra final) para URLs fixas/perenes de busca na Shopee.
 * Não utiliza links promocionais temporários.
 */
export const shopeeResultBannersPorRota: Record<string, ShopeeResultBannerConfig> = {
  // Reforma, pintura e construção
  '/tinta': {
    ...bannerGrupos.reforma_pintura,
    url: 'https://shopee.com.br/search?keyword=rolo%20pintura%20tinta%20fita%20crepe%20pincel',
    title: 'Rolos, Pincéis, Fita Crepe e Acessórios de Pintura na Shopee',
  },
  '/piso': {
    ...bannerGrupos.reforma_pintura,
    url: 'https://shopee.com.br/search?keyword=espacador%20nivelador%20piso%20desempenadeira%20rejunte',
    title: 'Niveladores, Espaçadores e Ferramentas para Piso na Shopee',
  },
  '/obra': bannerGrupos.reforma_pintura,
  '/medidas-obra': bannerGrupos.reforma_pintura,
  '/caixa-dagua': bannerGrupos.reforma_pintura,

  // Churrasco
  '/churrasco': bannerGrupos.churrasco,

  // Frete, cubagem e mudança
  '/frete': bannerGrupos.embalagens_mudanca,
  '/cubagem': bannerGrupos.embalagens_mudanca,
  '/mudanca': bannerGrupos.embalagens_mudanca,

  // MEI, vendas e loja
  '/mei': bannerGrupos.comercio_lojista,
  '/preco': bannerGrupos.comercio_lojista,
  '/atacado': bannerGrupos.comercio_lojista,
  '/taxas-marketplace': bannerGrupos.comercio_lojista,

  // Papelaria e documentos
  '/curriculo': bannerGrupos.papelaria_escritorio,
  '/recibo': bannerGrupos.papelaria_escritorio,
  '/contrato': bannerGrupos.papelaria_escritorio,
  '/orcamento': bannerGrupos.papelaria_escritorio,
  '/pdf': bannerGrupos.papelaria_escritorio,

  // Finanças, CLT e planejamento
  '/decimo-terceiro': bannerGrupos.financas_organizacao,
  '/ferias': bannerGrupos.financas_organizacao,
  '/rescisao': bannerGrupos.financas_organizacao,
  '/hora-extra': bannerGrupos.financas_organizacao,
  '/financiamento': bannerGrupos.financas_organizacao,
  '/juros-compostos': bannerGrupos.financas_organizacao,

  // Energia e automotivo
  '/energia': bannerGrupos.automotivo_energia,
  '/combustivel': bannerGrupos.automotivo_energia,
  '/custo-carro': bannerGrupos.automotivo_energia,
};

export function normalizarRotaShopee(pathname: string): string {
  const limpa = pathname.split('?')[0].split('#')[0].replace(/\/+$/, '');
  return limpa || '/';
}

export function getShopeeResultBanner(pathname: string): {
  config: ShopeeResultBannerConfig;
  usouFallback: boolean;
} {
  const rota = normalizarRotaShopee(pathname);
  const especifico = shopeeResultBannersPorRota[rota];
  if (especifico) {
    return { config: especifico, usouFallback: false };
  }
  return { config: shopeeResultBannerFallback, usouFallback: true };
}
