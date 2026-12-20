import type { CidadeDados, CidadeDestaque, CidadeFaq, CidadeServicoUtil } from './hortolandia';

export const nome = 'Campinas-SP';
export const slug = 'campinas';
export const descricaoCurta =
  'Utilidades gratuitas no navegador para moradores, motoristas e comércios das regiões de Campinas-SP.';

export const bairros: string[] = [
  'Ouro Verde',
  'Campo Grande',
  'Barão Geraldo',
  'Taquaral',
  'Cambuí',
  'Sousas',
  'Viracopos',
  'Centro',
];

export const referenciasLocais: string[] = [
  'Anhanguera',
  'D. Pedro I',
  'Santos Dumont',
  'Viracopos',
];

export const servicosUteis: CidadeServicoUtil[] = [
  {
    nome: 'SAMU — Urgência Médica',
    tipo: 'Emergência',
    telefone: '192',
    observacao: 'Atendimento médico de urgência 24h (ligação gratuita).',
  },
  {
    nome: 'Corpo de Bombeiros',
    tipo: 'Emergência',
    telefone: '193',
    observacao: 'Incêndios, resgates e salvamentos 24h (ligação gratuita).',
  },
  {
    nome: 'Polícia Militar',
    tipo: 'Segurança',
    telefone: '190',
    observacao: 'Emergências policiais 24h (ligação gratuita).',
  },
  {
    nome: 'Guarda Municipal de Campinas',
    tipo: 'Segurança',
    observacao: 'TODO: confirmar telefone local oficial da Guarda Municipal de Campinas.',
  },
  {
    nome: 'Defesa Civil de Campinas',
    tipo: 'Emergência',
    observacao: 'TODO: confirmar telefone local oficial da Defesa Civil de Campinas.',
  },
  {
    nome: 'UPA / Pronto-Socorro em Campinas',
    tipo: 'Saúde',
    observacao: 'TODO: confirmar telefones e endereços oficiais das UPAs/Prontos-Socorros regionais (Ouro Verde, Campo Grande, Centro).',
  },
  {
    nome: 'PAT / Poupatempo Campinas',
    tipo: 'Cidadania e Emprego',
    observacao: 'TODO: confirmar endereço e canal oficial de agendamento do PAT/Poupatempo em Campinas.',
  },
];

export const faq: CidadeFaq[] = [
  {
    pergunta: 'A calculadora de frete atende trajetos entre Ouro Verde, Campo Grande, Centro e Hortolândia?',
    resposta:
      'Sim. Você pode simular distâncias entre regiões como Ouro Verde, Campo Grande, Barão Geraldo e Centro e cidades vizinhas ligadas pelas rodovias Anhanguera, D. Pedro I e Santos Dumont.',
  },
  {
    pergunta: 'Posso usar a planilha de obra e orçamento para reformas em Campinas?',
    resposta:
      'Sim. Todas as etapas de construção, reforma e pintura permitem editar quantidades e inserir os preços cotados em lojas de Campinas (do Taquaral e Cambuí até Sousas e região de Viracopos).',
  },
  {
    pergunta: 'O gerador de currículo em PDF funciona para portais de RH de Campinas?',
    resposta:
      'Sim. O modelo Minimalista ATS foi pensado para leitura automática em processos seletivos de empresas, comércios e centros logísticos da região de Viracopos e D. Pedro I.',
  },
];

export const destaquesLocais: CidadeDestaque[] = [
  {
    titulo: 'Churrasco e Eventos em Campinas',
    categoria: 'Churrasco',
    descricao: 'Espaço reservado para casas de carne, bebidas e buffets em Campinas e região.',
    status: 'Disponível',
  },
  {
    titulo: 'Obra e Materiais em Campinas',
    categoria: 'Obra',
    descricao: 'Espaço reservado para lojas de construção, elétrica e serviços de reforma na cidade.',
    status: 'Disponível',
  },
  {
    titulo: 'Frete e Carretos em Campinas',
    categoria: 'Frete',
    descricao: 'Espaço reservado para mudanças e fretes pela Anhanguera, D. Pedro I e Santos Dumont.',
    status: 'Disponível',
  },
];

export const campinas: CidadeDados = {
  nome,
  slug,
  descricaoCurta,
  bairros,
  referenciasLocais,
  servicosUteis,
  faq,
  destaquesLocais,
};
