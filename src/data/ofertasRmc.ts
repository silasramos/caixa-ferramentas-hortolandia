// NOTA DE COMPATIBILIDADE:
// O nome do arquivo `src/data/ofertasRmc.ts` foi mantido propositalmente
// para preservar todos os imports existentes após o rebranding para Base Útil.

export type CategoriaOferta =
  | 'comercio_mei'
  | 'frete_rotas'
  | 'frete_logistica'
  | 'casa_reforma'
  | 'financas_pessoais'
  | 'geral';

export type TipoOferta = 'produto_proprio' | 'afiliado';

export interface OfertaRmc {
  id: string;
  categoria: CategoriaOferta;
  selo: string;
  titulo: string;
  descricao: string;
  botao: string;
  /** URL de destino (interna do portal ou link externo real de produto próprio/afiliado). */
  url: string;
  tipo: TipoOferta;
  /** Opcional: preencha com o ID do bloco AdSense para ativar anúncio automático nessa categoria. */
  adsenseSlot?: string;
  imagemUrl?: string;
  imagemAlt?: string;
}

export const ofertasPorCategoria: Record<CategoriaOferta, OfertaRmc> = {
  comercio_mei: {
    id: 'oferta-comercio-mei',
    categoria: 'comercio_mei',
    selo: 'Guia dos Descontos • Comércio e MEI',
    titulo: 'Embalagens, escritório e itens para vender mais com desconto',
    descricao:
      'Confira achados e ofertas da Shopee e Mercado Livre selecionados no Guia dos Descontos para quem empreende.',
    botao: 'Ver ofertas no Guia dos Descontos',
    url: 'https://guiadosdescontos.com.br/',
    tipo: 'afiliado',
  },
  frete_rotas: {
    id: 'oferta-frete-rotas',
    categoria: 'frete_rotas',
    selo: 'Guia dos Descontos • Afiliados',
    titulo: 'Economize em acessórios para carro, moto e entregas na Shopee e Mercado Livre',
    descricao:
      'Confira ofertas selecionadas diariamente no Guia dos Descontos para quem roda, faz frete ou viaja pelo Brasil.',
    botao: 'Ver ofertas no Guia dos Descontos',
    url: 'https://guiadosdescontos.com.br/',
    tipo: 'afiliado',
  },
  frete_logistica: {
    id: 'oferta-frete-logistica',
    categoria: 'frete_logistica',
    selo: 'ECONOMIZE NO ENVIO',
    titulo: 'Envie encomendas para todo o Brasil com desconto no Melhor Envio',
    descricao:
      'Compare Correios e transportadoras em segundos e emita etiquetas mais baratas, sem mensalidade.',
    botao: 'Ver preço real e emitir etiqueta no Melhor Envio',
    url: 'https://melhorenvio.com.br/p/loFKDcXpiI',
    tipo: 'afiliado',
  },
  casa_reforma: {
    id: 'oferta-casa-reforma',
    categoria: 'casa_reforma',
    selo: 'Guia dos Descontos • Afiliados',
    titulo: 'Ferramentas e itens para casa e reforma com curadoria de ofertas',
    descricao:
      'Antes de comprar, pesquise achados e ofertas da Shopee e Mercado Livre reunidos no Guia dos Descontos.',
    botao: 'Ver achados para casa e obra',
    url: 'https://guiadosdescontos.com.br/',
    tipo: 'afiliado',
  },
  financas_pessoais: {
    id: 'oferta-financas-pessoais',
    categoria: 'financas_pessoais',
    selo: 'Guia dos Descontos • Afiliados',
    titulo: 'Compare preços e aproveite ofertas antes de fechar suas compras do mês',
    descricao:
      'Veja promoções ativas de Shopee e Mercado Livre organizadas pelo Guia dos Descontos para ajudar no seu orçamento.',
    botao: 'Explorar ofertas e achados',
    url: 'https://guiadosdescontos.com.br/',
    tipo: 'afiliado',
  },
  geral: {
    id: 'oferta-geral',
    categoria: 'geral',
    selo: 'Ofertas do dia • Base Útil',
    titulo: 'Achados do dia na Shopee e Mercado Livre',
    descricao: 'Ofertas e promoções selecionadas no Guia dos Descontos para economizar hoje.',
    botao: 'Ver ofertas agora',
    url: 'https://guiadosdescontos.com.br/',
    tipo: 'afiliado',
  },
};

export const ordemCategoriasDestaques: CategoriaOferta[] = [
  'comercio_mei',
  'frete_rotas',
  'casa_reforma',
  'financas_pessoais',
  'geral',
];

export const categoriasPorRota: Record<string, CategoriaOferta> = {
  // Comércio e MEI
  '/atacado': 'comercio_mei',
  '/contrato': 'comercio_mei',
  '/equilibrio': 'comercio_mei',
  '/mei': 'comercio_mei',
  '/orcamento': 'comercio_mei',
  '/pdf': 'comercio_mei',
  '/pix': 'comercio_mei',
  '/preco': 'comercio_mei',
  '/taxas-marketplace': 'comercio_mei',
  '/promocao': 'comercio_mei',
  '/qrcode': 'comercio_mei',
  '/recibo': 'comercio_mei',

  // Frete e Rotas
  '/combustivel': 'frete_rotas',
  '/cubagem': 'frete_rotas',
  '/frete': 'frete_logistica',
  '/mudanca': 'frete_rotas',
  '/rodovias': 'frete_rotas',
  '/campinas/frete': 'frete_rotas',
  '/hortolandia/frete': 'frete_rotas',
  '/sumare/frete': 'frete_rotas',

  // Casa e Reforma
  '/caixa-dagua': 'casa_reforma',
  '/energia': 'casa_reforma',
  '/medidas-obra': 'casa_reforma',
  '/obra': 'casa_reforma',
  '/piso': 'casa_reforma',
  '/tinta': 'casa_reforma',

  // Finanças Pessoais
  '/avista': 'financas_pessoais',
  '/custo-carro': 'financas_pessoais',
  '/dividas': 'financas_pessoais',
  '/decimo-terceiro': 'financas_pessoais',
  '/ferias': 'financas_pessoais',
  '/financiamento': 'financas_pessoais',
  '/hora-extra': 'financas_pessoais',
  '/juros-compostos': 'financas_pessoais',
  '/moradia': 'financas_pessoais',
  '/rescisao': 'financas_pessoais',

  // Geral
  '/': 'geral',
  '/calculadoras': 'geral',
  '/guias': 'geral',
  '/sobre-metodologia': 'geral',
  '/churrasco': 'geral',
  '/curriculo': 'geral',
  '/dias': 'geral',
  '/divisor': 'geral',
  '/imc': 'geral',
  '/lista-mercado': 'geral',
  '/porcentagem': 'geral',
  '/servicos': 'geral',
  '/campinas': 'geral',
  '/hortolandia': 'geral',
  '/sumare': 'geral',
};

function normalizarRota(pathname: string): string {
  const limpa = pathname.split('?')[0].split('#')[0].replace(/\/+$/, '');
  return limpa || '/';
}

export function inferirCategoriaPorRota(pathname: string): CategoriaOferta {
  const rota = normalizarRota(pathname);
  if (categoriasPorRota[rota]) return categoriasPorRota[rota];
  if (rota.endsWith('/frete')) return 'frete_rotas';
  return 'geral';
}

export function getOfertaRmc(categoria?: CategoriaOferta, pathname?: string): OfertaRmc {
  const chave = categoria ?? (pathname ? inferirCategoriaPorRota(pathname) : 'geral');
  return ofertasPorCategoria[chave] ?? ofertasPorCategoria.geral;
}

export function getOfertaTopo(categoria?: CategoriaOferta, pathname?: string): OfertaRmc {
  const principal = categoria ?? (pathname ? inferirCategoriaPorRota(pathname) : 'geral');
  // Evita repetir a mesma oferta do banner pós-resultado ou do InboundBanner da página
  const alternativa: CategoriaOferta =
    principal === 'comercio_mei' ? 'financas_pessoais' : 'comercio_mei';
  return ofertasPorCategoria[alternativa];
}

export function getOfertasDestaques(
  categoriaPrincipal?: CategoriaOferta,
  pathname?: string,
  limite = 3,
): OfertaRmc[] {
  const principal =
    categoriaPrincipal ?? (pathname ? inferirCategoriaPorRota(pathname) : 'geral');
  const topo = getOfertaTopo(principal, pathname).categoria;

  // Exclui tanto a categoria do banner da página quanto a do banner de topo (5 categorias = 1 topo + 1 corpo + 3 cards distintos)
  const distintas = ordemCategoriasDestaques.filter(
    (cat) => cat !== principal && cat !== topo,
  );
  const ordenadas: CategoriaOferta[] =
    distintas.includes('geral')
      ? [...distintas.filter((cat) => cat !== 'geral'), 'geral']
      : distintas;

  return ordenadas.slice(0, limite).map((cat) => ofertasPorCategoria[cat]);
}

export function isUrlExterna(url: string, tipo?: TipoOferta): boolean {
  return tipo === 'afiliado' || /^https?:\/\//i.test(url);
}

export function getRelOferta(url: string, tipo?: TipoOferta): string | undefined {
  if (tipo === 'afiliado') {
    return 'noopener noreferrer sponsored nofollow';
  }
  if (/^https?:\/\//i.test(url)) {
    return 'noopener noreferrer';
  }
  return undefined;
}
