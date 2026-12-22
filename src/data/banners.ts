export interface BannerTopoConfig {
  label: string;
  titulo: string;
  descricao: string;
  cta: string;
  href: string;
  ativo: boolean;
  imagemUrl?: string;
  imagemAlt?: string;
  adsenseSlot?: string;
  htmlCode?: string;
}

export const bannerTopoPadrao: BannerTopoConfig = {
  label: 'Publicidade',
  titulo: 'Espaço disponível no topo do Guia da RMC',
  descricao: 'Divulgue sua empresa para moradores de Campinas, Hortolândia e Sumaré.',
  cta: 'Anuncie aqui',
  href: '/anuncie',
  ativo: true,
};

function criarBannerPadrao(nomePagina: string, contexto = 'para moradores de Campinas, Hortolândia e Sumaré'): BannerTopoConfig {
  return {
    label: 'Publicidade',
    titulo: `Espaço disponível em ${nomePagina}`,
    descricao: `Divulgue sua marca no topo desta página ${contexto}.`,
    cta: 'Anuncie aqui',
    href: '/anuncie',
    ativo: true,
  };
}

export const bannersPorRota: Record<string, BannerTopoConfig> = {
  // Portal e catálogo
  '/': criarBannerPadrao('Guia da RMC (Início)', 'com visibilidade na página principal'),
  '/calculadoras': criarBannerPadrao('Todas as Ferramentas e Calculadoras', 'no catálogo completo do portal'),

  // Páginas de cidades e guias regionais
  '/campinas': criarBannerPadrao('Guia de Campinas', 'para moradores e serviços de Campinas'),
  '/hortolandia': criarBannerPadrao('Guia de Hortolândia', 'para moradores e serviços de Hortolândia'),
  '/sumare': criarBannerPadrao('Guia de Sumaré', 'para moradores e serviços de Sumaré'),
  '/campinas/frete': criarBannerPadrao('Calculadora de Frete de Campinas', 'para quem busca carretos e entregas em Campinas'),
  '/hortolandia/frete': criarBannerPadrao('Calculadora de Frete de Hortolândia', 'para quem busca carretos e entregas em Hortolândia'),
  '/sumare/frete': criarBannerPadrao('Calculadora de Frete de Sumaré', 'para quem busca carretos e entregas em Sumaré'),
  '/servicos': criarBannerPadrao('Telefones e Serviços Úteis da RMC'),
  '/rodovias': criarBannerPadrao('Guia de Rodovias da RMC'),

  // Trabalho e Documentos
  '/curriculo': criarBannerPadrao('Gerador de Currículo PDF'),
  '/recibo': criarBannerPadrao('Gerador de Recibo PDF'),
  '/orcamento': criarBannerPadrao('Gerador de Orçamento PDF'),
  '/contrato': criarBannerPadrao('Gerador de Contrato Simples'),
  '/rescisao': criarBannerPadrao('Calculadora de Rescisão CLT'),
  '/ferias': criarBannerPadrao('Calculadora de Férias e Abono'),
  '/hora-extra': criarBannerPadrao('Calculadora de Hora Extra e 13º'),

  // Obra, Casa e Transporte
  '/frete': criarBannerPadrao('Calculadora de Frete RMC'),
  '/obra': criarBannerPadrao('Calculadora de Obra Completa'),
  '/piso': criarBannerPadrao('Calculadora de Piso e Argamassa'),
  '/caixa-dagua': criarBannerPadrao("Calculadora de Caixa d'Água"),
  '/medidas-obra': criarBannerPadrao('Estimador de Tinta e Rodapé'),
  '/energia': criarBannerPadrao('Calculadora de Conta de Luz (kWh)'),
  '/mudanca': criarBannerPadrao('Checklist de Mudança'),
  '/cubagem': criarBannerPadrao('Calculadora de Cubagem (m³)'),

  // Comércio e Finanças
  '/mei': criarBannerPadrao('Calculadora MEI e Limite Anual'),
  '/preco': criarBannerPadrao('Calculadora de Preço de Venda'),
  '/promocao': criarBannerPadrao('Simulador de Promoção e Leve X Pague Y'),
  '/equilibrio': criarBannerPadrao('Calculadora de Ponto de Equilíbrio'),
  '/atacado': criarBannerPadrao('Comparador de Embalagens e Atacado'),
  '/pix': criarBannerPadrao('Gerador de Pix Copia e Cola'),
  '/avista': criarBannerPadrao('À Vista com Desconto vs. Parcelado'),
  '/dividas': criarBannerPadrao('Planejador de Quitação de Dívidas'),
  '/moradia': criarBannerPadrao('Simulador Aluguel vs. Financiamento'),
  '/financiamento': criarBannerPadrao('Simulador de Financiamento (Price)'),
  '/juros-compostos': criarBannerPadrao('Calculadora de Juros Compostos'),
  '/custo-carro': criarBannerPadrao('Calculadora de Custo do Carro por Km'),

  // Dia a Dia e Utilidades
  '/churrasco': criarBannerPadrao('Calculadora de Churrasco'),
  '/divisor': criarBannerPadrao('Divisor de Conta com Gorjeta'),
  '/lista-mercado': criarBannerPadrao('Lista de Compras de Mercado'),
  '/dias': criarBannerPadrao('Contador de Dias e Prazos'),
  '/combustivel': criarBannerPadrao('Calculadora Álcool ou Gasolina'),
  '/porcentagem': criarBannerPadrao('Calculadora de Porcentagem'),
  '/imc': criarBannerPadrao('Calculadora de IMC e Água Diária'),
};

export function normalizarRotaBanner(pathname: string): string {
  const limpa = pathname.split('?')[0].split('#')[0].replace(/\/+$/, '');
  return limpa || '/';
}

export function getBannerTopo(pathname: string): BannerTopoConfig {
  const rota = normalizarRotaBanner(pathname);
  return bannersPorRota[rota] ?? bannerTopoPadrao;
}
