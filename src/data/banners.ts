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
  titulo: 'Ofertas e utilidades recomendadas pelo Base Útil',
  descricao: 'Ferramentas gratuitas para o dia a dia em todo o Brasil.',
  cta: 'Ver ofertas',
  href: '/anuncie',
  ativo: true,
};

function criarBannerPadrao(nomePagina: string, contexto = 'para todo o Brasil'): BannerTopoConfig {
  return {
    label: 'Publicidade',
    titulo: `${nomePagina} — Base Útil`,
    descricao: `Utilidades gratuitas no navegador ${contexto}.`,
    cta: 'Ver ofertas',
    href: '/anuncie',
    ativo: true,
  };
}

export const bannersPorRota: Record<string, BannerTopoConfig> = {
  // Portal e catálogo
  '/': criarBannerPadrao('Base Útil (Início)', 'em todo o Brasil'),
  '/calculadoras': criarBannerPadrao('Todas as Ferramentas e Calculadoras'),
  '/guias': criarBannerPadrao('Guias Práticos'),
  '/sobre-metodologia': criarBannerPadrao('Metodologia e Fontes'),

  // Páginas regionais preservadas por compatibilidade
  '/campinas': criarBannerPadrao('Guia de Campinas', 'em Campinas (SP)'),
  '/hortolandia': criarBannerPadrao('Guia de Hortolândia', 'em Hortolândia (SP)'),
  '/sumare': criarBannerPadrao('Guia de Sumaré', 'em Sumaré (SP)'),
  '/campinas/frete': criarBannerPadrao('Calculadora de Frete de Campinas', 'em Campinas (SP)'),
  '/hortolandia/frete': criarBannerPadrao('Calculadora de Frete de Hortolândia', 'em Hortolândia (SP)'),
  '/sumare/frete': criarBannerPadrao('Calculadora de Frete de Sumaré', 'em Sumaré (SP)'),
  '/servicos': criarBannerPadrao('Telefones e Serviços Úteis'),
  '/rodovias': criarBannerPadrao('Guia de Rodovias (SP)'),

  // Trabalho e Documentos
  '/curriculo': criarBannerPadrao('Gerador de Currículo PDF'),
  '/pdf': criarBannerPadrao('Gerador de PDF Universal'),
  '/qrcode': criarBannerPadrao('Gerador de QR Code Universal'),
  '/recibo': criarBannerPadrao('Gerador de Recibo PDF'),
  '/orcamento': criarBannerPadrao('Gerador de Orçamento PDF'),
  '/contrato': criarBannerPadrao('Gerador de Contrato Simples'),
  '/rescisao': criarBannerPadrao('Calculadora de Rescisão CLT'),
  '/ferias': criarBannerPadrao('Calculadora de Férias e Abono'),
  '/decimo-terceiro': criarBannerPadrao('Calculadora de 13º Salário'),
  '/hora-extra': criarBannerPadrao('Calculadora de Hora Extra e 13º'),

  // Obra, Casa e Transporte
  '/frete': criarBannerPadrao('Calculadora de Frete e Distância'),
  '/obra': criarBannerPadrao('Calculadora de Obra Completa'),
  '/piso': criarBannerPadrao('Calculadora de Piso e Argamassa'),
  '/tinta': criarBannerPadrao('Calculadora de Tinta por m² e Demãos'),
  '/caixa-dagua': criarBannerPadrao("Calculadora de Caixa d'Água"),
  '/medidas-obra': criarBannerPadrao('Estimador de Tinta e Rodapé'),
  '/energia': criarBannerPadrao('Calculadora de Conta de Luz (kWh)'),
  '/mudanca': criarBannerPadrao('Checklist de Mudança'),
  '/cubagem': criarBannerPadrao('Calculadora de Cubagem (m³)'),

  // Comércio e Finanças
  '/mei': criarBannerPadrao('Calculadora MEI e Limite Anual'),
  '/preco': criarBannerPadrao('Calculadora de Preço de Venda'),
  '/taxas-marketplace': criarBannerPadrao('Calculadora de Taxas de Marketplace e Maquininha'),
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
