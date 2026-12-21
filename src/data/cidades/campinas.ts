import type {
  BairroCoordenada,
  CidadeDados,
  CidadeDestaque,
  CidadeFaq,
  CidadeServicoUtil,
} from './hortolandia';

export const nome = 'Campinas-SP';
export const slug = 'campinas';
export const descricaoCurta =
  'Utilidades gratuitas no navegador para moradores, motoristas e comércios das regiões de Campinas-SP.';

export const bairrosCoordenadas: BairroCoordenada[] = [
  { nome: 'Alphaville Campinas', slug: 'alphaville-campinas', lat: -22.828, lng: -47.034 },
  { nome: 'Bairro das Palmeiras', slug: 'bairro-das-palmeiras', lat: -22.907, lng: -47.001 },
  { nome: 'Barão Geraldo', slug: 'barao-geraldo', lat: -22.821, lng: -47.081 },
  { nome: 'Bonfim', slug: 'bonfim', lat: -22.899, lng: -47.081 },
  { nome: 'Bosque', slug: 'bosque', lat: -22.909, lng: -47.053 },
  { nome: 'Bosque de Barão Geraldo', slug: 'bosque-de-barao-geraldo', lat: -22.829, lng: -47.076 },
  { nome: 'Botafogo', slug: 'botafogo', lat: -22.899, lng: -47.071 },
  { nome: 'Cambuí', slug: 'cambui', lat: -22.896, lng: -47.051 },
  { nome: 'Campo Grande', slug: 'campo-grande', lat: -22.948, lng: -47.202 },
  { nome: 'Castelo', slug: 'castelo', lat: -22.889, lng: -47.077 },
  { nome: 'Centro', slug: 'centro', lat: -22.906, lng: -47.061 },
  { nome: 'Chácara Primavera', slug: 'chacara-primavera', lat: -22.857, lng: -47.045 },
  { nome: 'Cidade Universitária', slug: 'cidade-universitaria', lat: -22.818, lng: -47.069 },
  { nome: 'DIC I', slug: 'dic-i', lat: -22.967, lng: -47.145 },
  { nome: 'DIC II', slug: 'dic-ii', lat: -22.971, lng: -47.148 },
  { nome: 'DIC III', slug: 'dic-iii', lat: -22.974, lng: -47.152 },
  { nome: 'DIC IV', slug: 'dic-iv', lat: -22.978, lng: -47.149 },
  { nome: 'DIC V', slug: 'dic-v', lat: -22.981, lng: -47.155 },
  { nome: 'DIC VI', slug: 'dic-vi', lat: -22.984, lng: -47.159 },
  { nome: 'Fazenda Santa Cândida', slug: 'fazenda-santa-candida', lat: -22.855, lng: -47.054 },
  { nome: 'Gramado', slug: 'gramado', lat: -22.886, lng: -47.018 },
  { nome: 'Guanabara', slug: 'guanabara', lat: -22.892, lng: -47.065 },
  { nome: 'Jardim Aeronave de Viracopos', slug: 'jardim-aeronave-de-viracopos', lat: -22.981, lng: -47.141 },
  { nome: 'Jardim Aurélia', slug: 'jardim-aurelia', lat: -22.911, lng: -47.101 },
  { nome: 'Jardim Campo Belo', slug: 'jardim-campo-belo', lat: -23.025, lng: -47.114 },
  { nome: 'Jardim Campos Elíseos', slug: 'jardim-campos-eliseos', lat: -22.942, lng: -47.105 },
  { nome: 'Jardim Chapadão', slug: 'jardim-chapadao', lat: -22.883, lng: -47.084 },
  { nome: 'Jardim das Bandeiras', slug: 'jardim-das-bandeiras', lat: -22.936, lng: -47.091 },
  { nome: 'Jardim do Lago', slug: 'jardim-do-lago', lat: -22.941, lng: -47.074 },
  { nome: 'Jardim do Lago II', slug: 'jardim-do-lago-ii', lat: -22.952, lng: -47.079 },
  { nome: 'Jardim do Trevo', slug: 'jardim-do-trevo', lat: -22.927, lng: -47.075 },
  { nome: 'Jardim Eulina', slug: 'jardim-eulina', lat: -22.885, lng: -47.093 },
  { nome: 'Jardim Fernanda', slug: 'jardim-fernanda', lat: -22.996, lng: -47.109 },
  { nome: 'Jardim Flamboyant', slug: 'jardim-flamboyant', lat: -22.889, lng: -47.032 },
  { nome: 'Jardim Florence', slug: 'jardim-florence', lat: -22.927, lng: -47.163 },
  { nome: 'Jardim Garcia', slug: 'jardim-garcia', lat: -22.904, lng: -47.104 },
  { nome: 'Jardim Guarani', slug: 'jardim-guarani', lat: -22.903, lng: -47.041 },
  { nome: 'Jardim Ipaussurama', slug: 'jardim-ipaussurama', lat: -22.919, lng: -47.119 },
  { nome: 'Jardim Itatinga', slug: 'jardim-itatinga', lat: -22.957, lng: -47.116 },
  { nome: 'Jardim Leonor', slug: 'jardim-leonor', lat: -22.921, lng: -47.062 },
  { nome: 'Jardim Londres', slug: 'jardim-londres', lat: -22.922, lng: -47.111 },
  { nome: 'Jardim Morumbi', slug: 'jardim-morumbi', lat: -22.961, lng: -47.136 },
  { nome: 'Jardim Nova Aparecida', slug: 'jardim-nova-aparecida', lat: -22.864, lng: -47.136 },
  { nome: 'Jardim Nova Europa', slug: 'jardim-nova-europa', lat: -22.936, lng: -47.059 },
  { nome: 'Jardim Novos Campos Elíseos', slug: 'jardim-novos-campos-eliseos', lat: -22.949, lng: -47.102 },
  { nome: 'Jardim Proença', slug: 'jardim-proenca', lat: -22.911, lng: -47.049 },
  { nome: 'Jardim Santa Genebra', slug: 'jardim-santa-genebra', lat: -22.851, lng: -47.074 },
  { nome: 'Jardim Santa Genebra II', slug: 'jardim-santa-genebra-ii', lat: -22.845, lng: -47.061 },
  { nome: 'Jardim Santa Lúcia', slug: 'jardim-santa-lucia', lat: -22.936, lng: -47.118 },
  { nome: 'Jardim Santa Mônica', slug: 'jardim-santa-monica', lat: -22.868, lng: -47.096 },
  { nome: 'Jardim São Gabriel', slug: 'jardim-sao-gabriel', lat: -22.932, lng: -47.037 },
  { nome: 'Jardim São José', slug: 'jardim-sao-jose', lat: -22.955, lng: -47.131 },
  { nome: 'Jardim São Marcos', slug: 'jardim-sao-marcos', lat: -22.866, lng: -47.106 },
  { nome: 'Jardim São Vicente', slug: 'jardim-sao-vicente', lat: -22.927, lng: -47.044 },
  { nome: 'Jardim Satélite Íris', slug: 'jardim-satelite-iris', lat: -22.925, lng: -47.141 },
  { nome: 'Joaquim Egídio', slug: 'joaquim-egidio', lat: -22.889, lng: -46.935 },
  { nome: 'Mansões Santo Antônio', slug: 'mansoes-santo-antonio', lat: -22.852, lng: -47.043 },
  { nome: 'Nova Campinas', slug: 'nova-campinas', lat: -22.904, lng: -47.033 },
  { nome: 'Ouro Verde', slug: 'ouro-verde', lat: -22.956, lng: -47.152 },
  { nome: 'Padre Anchieta', slug: 'padre-anchieta', lat: -22.866, lng: -47.152 },
  { nome: 'Parque Brasil 500', slug: 'parque-brasil-500', lat: -22.796, lng: -47.093 },
  { nome: 'Parque das Universidades', slug: 'parque-das-universidades', lat: -22.838, lng: -47.057 },
  { nome: 'Parque Imperador', slug: 'parque-imperador', lat: -22.842, lng: -47.022 },
  { nome: 'Parque Industrial', slug: 'parque-industrial', lat: -22.929, lng: -47.081 },
  { nome: 'Parque Itajaí', slug: 'parque-itajai', lat: -22.961, lng: -47.185 },
  { nome: 'Parque Itália', slug: 'parque-italia', lat: -22.915, lng: -47.064 },
  { nome: 'Parque Jambeiro', slug: 'parque-jambeiro', lat: -22.948, lng: -47.048 },
  { nome: 'Parque Prado', slug: 'parque-prado', lat: -22.939, lng: -47.042 },
  { nome: 'Parque Shalom', slug: 'parque-shalom', lat: -22.861, lng: -47.116 },
  { nome: 'Parque Taquaral', slug: 'parque-taquaral', lat: -22.874, lng: -47.054 },
  { nome: 'Parque Universitário', slug: 'parque-universitario', lat: -22.987, lng: -47.149 },
  { nome: 'Parque Valença', slug: 'parque-valenca', lat: -22.929, lng: -47.148 },
  { nome: 'Parque Via Norte', slug: 'parque-via-norte', lat: -22.874, lng: -47.127 },
  { nome: 'Ponte Preta', slug: 'ponte-preta', lat: -22.917, lng: -47.053 },
  { nome: 'São Bernardo', slug: 'sao-bernardo', lat: -22.924, lng: -47.068 },
  { nome: 'Sousas', slug: 'sousas', lat: -22.883, lng: -46.968 },
  { nome: 'Swift', slug: 'swift', lat: -22.927, lng: -47.028 },
  { nome: 'Swiss Park', slug: 'swiss-park', lat: -22.961, lng: -47.073 },
  { nome: 'Taquaral', slug: 'taquaral', lat: -22.875, lng: -47.049 },
  { nome: 'Vida Nova', slug: 'vida-nova', lat: -22.977, lng: -47.158 },
  { nome: 'Vila Aeroporto', slug: 'vila-aeroporto', lat: -22.969, lng: -47.119 },
  { nome: 'Vila Brandina', slug: 'vila-brandina', lat: -22.899, lng: -47.03 },
  { nome: 'Vila Campos Sales', slug: 'vila-campos-sales', lat: -22.952, lng: -47.108 },
  { nome: 'Vila Georgina', slug: 'vila-georgina', lat: -22.938, lng: -47.05 },
  { nome: 'Vila Industrial', slug: 'vila-industrial', lat: -22.912, lng: -47.074 },
  { nome: 'Vila Itapura', slug: 'vila-itapura', lat: -22.898, lng: -47.058 },
  { nome: 'Vila João Jorge', slug: 'vila-joao-jorge', lat: -22.918, lng: -47.066 },
  { nome: 'Vila Marieta', slug: 'vila-marieta', lat: -22.921, lng: -47.054 },
  { nome: 'Vila Nogueira', slug: 'vila-nogueira', lat: -22.866, lng: -47.043 },
  { nome: 'Vila San Martin', slug: 'vila-san-martin', lat: -22.852, lng: -47.145 },
  { nome: 'Vila Teixeira', slug: 'vila-teixeira', lat: -22.893, lng: -47.087 },
  { nome: 'Vila União', slug: 'vila-uniao', lat: -22.946, lng: -47.121 },
  { nome: 'Viracopos', slug: 'viracopos', lat: -23.007, lng: -47.134 },
];

export const bairros: string[] = bairrosCoordenadas.map((bairro) => bairro.nome);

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
    telefone: '153',
    observacao: 'Atendimento 24h para segurança e próprios municipais em Campinas.',
  },
  {
    nome: 'Defesa Civil de Campinas',
    tipo: 'Emergência',
    telefone: '199',
    observacao: 'Atendimento 24h para chuvas fortes, alagamentos e riscos estruturais.',
  },
  {
    nome: 'Central Prefeitura / Cata-Treco',
    tipo: 'Cidadania e Emprego',
    telefone: '156',
    observacao: 'Serviços urbanos, poda e Cata-Treco (WhatsApp: (19) 2116-0156).',
  },
  {
    nome: 'Sanasa Campinas (Água e Esgoto)',
    tipo: 'Saúde',
    telefone: '0800 7721 195',
    observacao: 'Falta de água, vazamentos e esgoto 24h em Campinas.',
  },
  {
    nome: 'EMDEC — Trânsito e Ônibus',
    tipo: 'Cidadania e Emprego',
    telefone: '118',
    observacao: 'Linhas de ônibus e trânsito (telefone fixo: (19) 3731-2910).',
  },
  {
    nome: 'Poupatempo SP',
    tipo: 'Cidadania e Emprego',
    telefone: '0800 773 4340',
    observacao: 'Documentos e serviços estaduais (WhatsApp: (11) 95220-2974).',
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
  bairrosCoordenadas,
  referenciasLocais,
  servicosUteis,
  faq,
  destaquesLocais,
};
