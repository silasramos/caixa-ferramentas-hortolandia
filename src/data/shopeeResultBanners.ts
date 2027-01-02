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
  url: 'https://shopee.com.br/search?keyword=organizacao%20utilidades%20casa%20escritorio',
  title: 'Utilidades para Casa, Trabalho e Dia a Dia na Shopee',
  badge: 'Seleção fixa • Shopee',
  cta: 'Ver categoria na Shopee',
  fallbackCategory: 'geral',
};

export const shopeeResultBannersPorRota: Record<string, ShopeeResultBannerConfig> = {
  '/atacado': {
    url: 'https://shopee.com.br/search?keyword=maquininha%20balanca%20digital%20embalagens%20lojista',
    title: 'Maquininha, Embalagens, Balança e Apoio ao Lojista na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'comercio_lojista',
  },
  '/avista': {
    url: '',
    title: 'Livros de Finanças, Planners e Organização na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'financas_organizacao',
  },
  '/caixa-dagua': {
    url: 'https://shopee.com.br/search?keyword=materiais%20de%20reforma%20pintura%20construcao',
    title: 'Materiais de Reforma e Pintura na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'reforma_pintura',
  },
  '/campinas/frete': {
    url: '',
    title: 'Utilidades recomendadas na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'geral',
  },
  '/churrasco': {
    url: 'https://shopee.com.br/search?keyword=churrasqueira%20carvao%20espetos%20acessorios',
    title: 'Churrasqueira, Carvão, Espetos e Acessórios na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'churrasco',
  },
  '/combustivel': {
    url: 'https://shopee.com.br/search?keyword=acessorios%20automotivos%20carregadores%20organizacao%20carro',
    title: 'Acessórios Automotivos, Carregadores e Organização na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'automotivo_energia',
  },
  '/contrato': {
    url: 'https://shopee.com.br/search?keyword=papelaria%20escritorio%20impressora%20tinta%20sulfite',
    title: 'Papelaria, Impressora, Tinta e Escritório na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'papelaria_escritorio',
  },
  '/cubagem': {
    url: 'https://shopee.com.br/search?keyword=caixas%20papelao%20fita%20adesiva%20plastico%20bolha%20etiquetas',
    title: 'Caixas, Fita Adesiva, Plástico Bolha e Etiquetas na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'embalagens_mudanca',
  },
  '/curriculo': {
    url: 'https://shopee.com.br/search?keyword=papelaria%20escritorio%20impressora%20tinta%20sulfite',
    title: 'Papelaria, Impressora, Tinta e Escritório na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'papelaria_escritorio',
  },
  '/custo-carro': {
    url: 'https://shopee.com.br/search?keyword=acessorios%20automotivos%20carregadores%20organizacao%20carro',
    title: 'Acessórios Automotivos, Carregadores e Organização na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'automotivo_energia',
  },
  '/decimo-terceiro': {
    url: 'https://shopee.com.br/search?keyword=livros%20financas%20pessoais%20planner%20organizacao',
    title: 'Livros de Finanças, Planners e Organização na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'financas_organizacao',
  },
  '/dias': {
    url: '',
    title: 'Agendas, Calendários e Organização de Mesa na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'geral',
  },
  '/dividas': {
    url: '',
    title: 'Livros de Finanças, Planners e Organização na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'financas_organizacao',
  },
  '/divisor': {
    url: '',
    title: 'Utilidades para Casa, Trabalho e Dia a Dia na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'geral',
  },
  '/energia': {
    url: 'https://shopee.com.br/search?keyword=acessorios%20automotivos%20carregadores%20organizacao%20carro',
    title: 'Acessórios Automotivos, Carregadores e Organização na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'automotivo_energia',
  },
  '/equilibrio': {
    url: '',
    title: 'Maquininha, Embalagens, Balança e Apoio ao Lojista na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'comercio_lojista',
  },
  '/ferias': {
    url: 'https://shopee.com.br/search?keyword=livros%20financas%20pessoais%20planner%20organizacao',
    title: 'Livros de Finanças, Planners e Organização na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'financas_organizacao',
  },
  '/financiamento': {
    url: 'https://shopee.com.br/search?keyword=livros%20financas%20pessoais%20planner%20organizacao',
    title: 'Livros de Finanças, Planners e Organização na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'financas_organizacao',
  },
  '/frete': {
    url: 'https://shopee.com.br/search?keyword=caixas%20papelao%20fita%20adesiva%20plastico%20bolha%20etiquetas',
    title: 'Caixas, Fita Adesiva, Plástico Bolha e Etiquetas na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'embalagens_mudanca',
  },
  '/hora-extra': {
    url: 'https://shopee.com.br/search?keyword=livros%20financas%20pessoais%20planner%20organizacao',
    title: 'Livros de Finanças, Planners e Organização na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'financas_organizacao',
  },
  '/hortolandia/frete': {
    url: '',
    title: 'Utilidades recomendadas na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'geral',
  },
  '/imc': {
    url: '',
    title: 'Garrafas de Água, Balança Digital e Bem-Estar na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'geral',
  },
  '/juros-compostos': {
    url: 'https://shopee.com.br/search?keyword=livros%20financas%20pessoais%20planner%20organizacao',
    title: 'Livros de Finanças, Planners e Organização na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'financas_organizacao',
  },
  '/lista-mercado': {
    url: '',
    title: 'Organizadores de Despensa e Sacolas Retornáveis na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'geral',
  },
  '/medidas-obra': {
    url: 'https://shopee.com.br/search?keyword=materiais%20de%20reforma%20pintura%20construcao',
    title: 'Materiais de Reforma e Pintura na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'reforma_pintura',
  },
  '/mei': {
    url: 'https://shopee.com.br/search?keyword=maquininha%20balanca%20digital%20embalagens%20lojista',
    title: 'Maquininha, Embalagens, Balança e Apoio ao Lojista na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'comercio_lojista',
  },
  '/moradia': {
    url: '',
    title: 'Livros de Finanças, Planners e Organização na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'financas_organizacao',
  },
  '/mudanca': {
    url: 'https://shopee.com.br/search?keyword=caixas%20papelao%20fita%20adesiva%20plastico%20bolha%20etiquetas',
    title: 'Caixas, Fita Adesiva, Plástico Bolha e Etiquetas na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'embalagens_mudanca',
  },
  '/obra': {
    url: 'https://shopee.com.br/search?keyword=materiais%20de%20reforma%20pintura%20construcao',
    title: 'Materiais de Reforma e Pintura na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'reforma_pintura',
  },
  '/orcamento': {
    url: 'https://shopee.com.br/search?keyword=papelaria%20escritorio%20impressora%20tinta%20sulfite',
    title: 'Papelaria, Impressora, Tinta e Escritório na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'papelaria_escritorio',
  },
  '/pdf': {
    url: 'https://shopee.com.br/search?keyword=papelaria%20escritorio%20impressora%20tinta%20sulfite',
    title: 'Papelaria, Impressora, Tinta e Escritório na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'papelaria_escritorio',
  },
  '/piso': {
    url: 'https://shopee.com.br/search?keyword=espacador%20nivelador%20piso%20desempenadeira%20rejunte',
    title: 'Niveladores, Espaçadores e Ferramentas para Piso na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'reforma_pintura',
  },
  '/pix': {
    url: '',
    title: 'Suporte de Pix, Display de Balcão e Maquininha na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'comercio_lojista',
  },
  '/porcentagem': {
    url: '',
    title: 'Calculadoras de Mesa e Escritório na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'geral',
  },
  '/preco': {
    url: 'https://shopee.com.br/search?keyword=maquininha%20balanca%20digital%20embalagens%20lojista',
    title: 'Maquininha, Embalagens, Balança e Apoio ao Lojista na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'comercio_lojista',
  },
  '/promocao': {
    url: '',
    title: 'Etiquetas de Preço, Placas e Apoio ao Lojista na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'comercio_lojista',
  },
  '/qrcode': {
    url: '',
    title: 'Etiquetas Térmicas e Display de Acrílico na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'papelaria_escritorio',
  },
  '/recibo': {
    url: 'https://shopee.com.br/search?keyword=papelaria%20escritorio%20impressora%20tinta%20sulfite',
    title: 'Papelaria, Impressora, Tinta e Escritório na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'papelaria_escritorio',
  },
  '/rescisao': {
    url: 'https://shopee.com.br/search?keyword=livros%20financas%20pessoais%20planner%20organizacao',
    title: 'Livros de Finanças, Planners e Organização na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'financas_organizacao',
  },
  '/rodovias': {
    url: '',
    title: 'Suporte Celular, Carregador Veicular e Viagem na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'automotivo_energia',
  },
  '/servicos': {
    url: '',
    title: 'Utilidades recomendadas na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'geral',
  },
  '/sumare/frete': {
    url: '',
    title: 'Utilidades recomendadas na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'geral',
  },
  '/tabelas/checklist-mudanca': {
    url: '',
    title: 'Utilidades recomendadas na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'geral',
  },
  '/tabelas/formulas-porcentagem': {
    url: '',
    title: 'Utilidades recomendadas na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'geral',
  },
  '/tabelas/regras-mei': {
    url: '',
    title: 'Utilidades recomendadas na Shopee',
    badge: 'Seleção fixa • Shopee',
    cta: 'Ver categoria na Shopee',
    fallbackCategory: 'geral',
  },
  '/taxas-marketplace': {
    url: 'https://shopee.com.br/search?keyword=maquininha%20balanca%20digital%20embalagens%20lojista',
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
