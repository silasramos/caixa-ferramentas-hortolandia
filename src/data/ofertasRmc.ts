export type CategoriaOferta =
  | 'comercio_mei'
  | 'frete_rotas'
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
    selo: 'Comércio e MEI',
    titulo: 'Organize vendas, preços e recibos do seu negócio em um só lugar',
    descricao:
      'Acesse gratuitamente as calculadoras de preço de venda, ponto de equilíbrio, MEI e geradores de Pix e recibo.',
    botao: 'Ver ferramentas MEI',
    // TODO: substituir pela URL real de produto próprio ou afiliado quando definida
    url: '/calculadoras?cat=comercio#catalogo',
    tipo: 'produto_proprio',
  },
  frete_rotas: {
    id: 'oferta-frete-rotas',
    categoria: 'frete_rotas',
    selo: 'Fretes e Rotas',
    titulo: 'Planeje distância, cubagem e combustível antes de fechar a viagem',
    descricao:
      'Compare álcool ou gasolina, calcule peso cubado e monte o resumo de frete pronto para copiar no WhatsApp.',
    botao: 'Abrir calculadora de frete',
    // TODO: substituir pela URL real de produto próprio ou afiliado quando definida
    url: '/frete',
    tipo: 'produto_proprio',
  },
  casa_reforma: {
    id: 'oferta-casa-reforma',
    categoria: 'casa_reforma',
    selo: 'Casa e Reforma',
    titulo: 'Feche a lista de materiais da obra antes de ir ao depósito',
    descricao:
      'Calcule piso, tinta, caixa d’água, consumo de energia e o orçamento completo da reforma direto no navegador.',
    botao: 'Ver calculadoras de obra',
    // TODO: substituir pela URL real de produto próprio ou afiliado quando definida
    url: '/calculadoras?cat=obra#catalogo',
    tipo: 'produto_proprio',
  },
  financas_pessoais: {
    id: 'oferta-financas-pessoais',
    categoria: 'financas_pessoais',
    selo: 'Finanças Pessoais',
    titulo: 'Compare parcelas, juros e custos fixos antes de fechar negócio',
    descricao:
      'Simule à vista vs. parcelado, quitação de dívidas, financiamento e custo mensal do carro sem cadastro.',
    botao: 'Ver simuladores financeiros',
    // TODO: substituir pela URL real de produto próprio ou afiliado quando definida
    url: '/calculadoras?cat=financas#catalogo',
    tipo: 'produto_proprio',
  },
  geral: {
    id: 'oferta-geral',
    categoria: 'geral',
    selo: 'Utilidades da RMC',
    titulo: 'Resolva contas, documentos e tarefas do dia a dia grátis no celular',
    descricao:
      'Explore todas as calculadoras e geradores de currículo, recibo, churrasco e orçamento no navegador.',
    botao: 'Explorar ferramentas',
    // TODO: substituir pela URL real de produto próprio ou afiliado quando definida
    url: '/calculadoras',
    tipo: 'produto_proprio',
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
  '/pix': 'comercio_mei',
  '/preco': 'comercio_mei',
  '/promocao': 'comercio_mei',
  '/recibo': 'comercio_mei',

  // Frete e Rotas
  '/combustivel': 'frete_rotas',
  '/cubagem': 'frete_rotas',
  '/frete': 'frete_rotas',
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

  // Finanças Pessoais
  '/avista': 'financas_pessoais',
  '/custo-carro': 'financas_pessoais',
  '/dividas': 'financas_pessoais',
  '/ferias': 'financas_pessoais',
  '/financiamento': 'financas_pessoais',
  '/hora-extra': 'financas_pessoais',
  '/juros-compostos': 'financas_pessoais',
  '/moradia': 'financas_pessoais',
  '/rescisao': 'financas_pessoais',

  // Geral
  '/': 'geral',
  '/calculadoras': 'geral',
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

export function getOfertasDestaques(
  categoriaPrincipal?: CategoriaOferta,
  pathname?: string,
  limite = 3,
): OfertaRmc[] {
  const principal =
    categoriaPrincipal ?? (pathname ? inferirCategoriaPorRota(pathname) : 'geral');

  const ordenadas: CategoriaOferta[] = [
    principal,
    ...ordemCategoriasDestaques.filter((cat) => cat !== principal && cat !== 'geral'),
    ...(principal === 'geral' ? [] : (['geral'] as CategoriaOferta[])),
  ];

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
