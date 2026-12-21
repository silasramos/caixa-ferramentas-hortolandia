export interface CidadeFaq {
  pergunta: string;
  resposta: string;
}

export interface CidadeDestaque {
  titulo: string;
  categoria: string;
  descricao: string;
  status: 'Disponível';
}

export interface CidadeTelefone {
  servico: string;
  telefone: string;
}

export interface CidadeServicoUtil {
  nome: string;
  tipo: 'Emergência' | 'Segurança' | 'Saúde' | 'Cidadania e Emprego';
  telefone?: string;
  observacao: string;
}

export interface BairroCoordenada {
  nome: string;
  slug?: string;
  lat: number;
  lng: number;
}

export interface CidadeDados {
  nome: string;
  slug: string;
  descricaoCurta: string;
  bairros: string[];
  bairrosCoordenadas: BairroCoordenada[];
  referenciasLocais: string[];
  telefonesUteis?: CidadeTelefone[];
  servicosUteis: CidadeServicoUtil[];
  faq: CidadeFaq[];
  destaquesLocais: CidadeDestaque[];
}

export const nome = 'Hortolândia-SP';
export const slug = 'hortolandia';
export const descricaoCurta =
  'Utilidades gratuitas no navegador para moradores, trabalhadores e comércios de Hortolândia-SP.';

export const bairrosCoordenadas: BairroCoordenada[] = [
  { nome: 'Campos Verdes', slug: 'campos-verdes', lat: -22.889, lng: -47.212 },
  { nome: 'Centro', slug: 'centro', lat: -22.8583, lng: -47.22 },
  { nome: 'Chácaras Assay', slug: 'chacaras-assay', lat: -22.898, lng: -47.192 },
  { nome: 'Jardim Adelaide', slug: 'jardim-adelaide', lat: -22.874, lng: -47.239 },
  { nome: 'Jardim Aline', slug: 'jardim-aline', lat: -22.887, lng: -47.224 },
  { nome: 'Jardim Amanda I', slug: 'jardim-amanda-i', lat: -22.893, lng: -47.228 },
  { nome: 'Jardim Amanda II', slug: 'jardim-amanda-ii', lat: -22.899, lng: -47.218 },
  { nome: 'Jardim Aparecida', slug: 'jardim-aparecida', lat: -22.859, lng: -47.226 },
  { nome: 'Jardim Boa Esperança', slug: 'jardim-boa-esperanca', lat: -22.832, lng: -47.215 },
  { nome: 'Jardim Boa Vista', slug: 'jardim-boa-vista', lat: -22.839, lng: -47.221 },
  { nome: 'Jardim Brasil', slug: 'jardim-brasil', lat: -22.879, lng: -47.187 },
  { nome: 'Jardim Carmen Cristina', slug: 'jardim-carmen-cristina', lat: -22.846, lng: -47.189 },
  { nome: 'Jardim Conceição', slug: 'jardim-conceicao', lat: -22.844, lng: -47.229 },
  { nome: 'Jardim das Colinas', slug: 'jardim-das-colinas', lat: -22.874, lng: -47.189 },
  { nome: 'Jardim das Figueiras', slug: 'jardim-das-figueiras', lat: -22.891, lng: -47.219 },
  { nome: 'Jardim das Flores', slug: 'jardim-das-flores', lat: -22.867, lng: -47.208 },
  { nome: 'Jardim das Paineiras', slug: 'jardim-das-paineiras', lat: -22.853, lng: -47.213 },
  { nome: 'Jardim do Bosque', slug: 'jardim-do-bosque', lat: -22.856, lng: -47.216 },
  { nome: 'Jardim do Lago', slug: 'jardim-do-lago', lat: -22.881, lng: -47.231 },
  { nome: 'Jardim Everest', slug: 'jardim-everest', lat: -22.868, lng: -47.233 },
  { nome: 'Jardim Flórida', slug: 'jardim-florida', lat: -22.862, lng: -47.196 },
  { nome: 'Jardim Golden Park', slug: 'jardim-golden-park', lat: -22.853, lng: -47.241 },
  { nome: 'Jardim Green Park Residence', slug: 'jardim-green-park-residence', lat: -22.857, lng: -47.232 },
  { nome: 'Jardim Interlagos', slug: 'jardim-interlagos', lat: -22.876, lng: -47.214 },
  { nome: 'Jardim Ipê', slug: 'jardim-ipe', lat: -22.895, lng: -47.208 },
  { nome: 'Jardim Malta', slug: 'jardim-malta', lat: -22.854, lng: -47.229 },
  { nome: 'Jardim Metropolitan', slug: 'jardim-metropolitan', lat: -22.852, lng: -47.204 },
  { nome: 'Jardim Minda', slug: 'jardim-minda', lat: -22.861, lng: -47.235 },
  { nome: 'Jardim Mirante', slug: 'jardim-mirante', lat: -22.869, lng: -47.204 },
  { nome: 'Jardim Nossa Senhora Auxiliadora', slug: 'jardim-nossa-senhora-auxiliadora', lat: -22.851, lng: -47.197 },
  { nome: 'Jardim Nossa Senhora da Penha', slug: 'jardim-nossa-senhora-da-penha', lat: -22.848, lng: -47.202 },
  { nome: 'Jardim Nossa Senhora de Fátima', slug: 'jardim-nossa-senhora-de-fatima', lat: -22.854, lng: -47.194 },
  { nome: 'Jardim Nova Alvorada', slug: 'jardim-nova-alvorada', lat: -22.869, lng: -47.198 },
  { nome: 'Jardim Nova América', slug: 'jardim-nova-america', lat: -22.879, lng: -47.191 },
  { nome: 'Jardim Nova Boa Vista', slug: 'jardim-nova-boa-vista', lat: -22.835, lng: -47.223 },
  { nome: 'Jardim Nova Europa', slug: 'jardim-nova-europa', lat: -22.842, lng: -47.194 },
  { nome: 'Jardim Nova Hortolândia', slug: 'jardim-nova-hortolandia', lat: -22.876, lng: -47.222 },
  { nome: 'Jardim Novo Ângulo', slug: 'jardim-novo-angulo', lat: -22.864, lng: -47.191 },
  { nome: 'Jardim Novo Cambuí', slug: 'jardim-novo-cambui', lat: -22.872, lng: -47.186 },
  { nome: 'Jardim Primavera', slug: 'jardim-primavera', lat: -22.867, lng: -47.216 },
  { nome: 'Jardim Residencial Firenze', slug: 'jardim-residencial-firenze', lat: -22.885, lng: -47.235 },
  { nome: 'Jardim Ricardo', slug: 'jardim-ricardo', lat: -22.871, lng: -47.228 },
  { nome: 'Jardim Santa Amélia', slug: 'jardim-santa-amelia', lat: -22.884, lng: -47.206 },
  { nome: 'Jardim Santa Emília', slug: 'jardim-santa-emilia', lat: -22.877, lng: -47.197 },
  { nome: 'Jardim Santa Esmeralda', slug: 'jardim-santa-esmeralda', lat: -22.882, lng: -47.185 },
  { nome: 'Jardim Santa Fé', slug: 'jardim-santa-fe', lat: -22.859, lng: -47.184 },
  { nome: 'Jardim Santa Izabel', slug: 'jardim-santa-izabel', lat: -22.855, lng: -47.237 },
  { nome: 'Jardim Santa Luzia', slug: 'jardim-santa-luzia', lat: -22.896, lng: -47.213 },
  { nome: 'Jardim Santa Rita de Cássia', slug: 'jardim-santa-rita-de-cassia', lat: -22.852, lng: -47.227 },
  { nome: 'Jardim Santana', slug: 'jardim-santana', lat: -22.859, lng: -47.214 },
  { nome: 'Jardim Santiago', slug: 'jardim-santiago', lat: -22.872, lng: -47.194 },
  { nome: 'Jardim Santo André', slug: 'jardim-santo-andre', lat: -22.873, lng: -47.209 },
  { nome: 'Jardim Santo Antônio', slug: 'jardim-santo-antonio', lat: -22.882, lng: -47.193 },
  { nome: 'Jardim São Bento', slug: 'jardim-sao-bento', lat: -22.845, lng: -47.198 },
  { nome: 'Jardim São Camilo', slug: 'jardim-sao-camilo', lat: -22.865, lng: -47.201 },
  { nome: 'Jardim São Felipe', slug: 'jardim-sao-felipe', lat: -22.846, lng: -47.206 },
  { nome: 'Jardim São Jorge', slug: 'jardim-sao-jorge', lat: -22.887, lng: -47.204 },
  { nome: 'Jardim São Sebastião', slug: 'jardim-sao-sebastiao', lat: -22.843, lng: -47.212 },
  { nome: 'Jardim Sumarezinho', slug: 'jardim-sumarezinho', lat: -22.838, lng: -47.201 },
  { nome: 'Jardim Terras de Santo Antônio', slug: 'jardim-terras-de-santo-antonio', lat: -22.886, lng: -47.182 },
  { nome: 'Jardim Villagio Ghiraldelli', slug: 'jardim-villagio-ghiraldelli', lat: -22.864, lng: -47.232 },
  { nome: 'Loteamento Adventista Campineiro', slug: 'loteamento-adventista-campineiro', lat: -22.848, lng: -47.185 },
  { nome: 'Loteamento Recanto do Sol', slug: 'loteamento-recanto-do-sol', lat: -22.866, lng: -47.189 },
  { nome: 'Parque do Horto', slug: 'parque-do-horto', lat: -22.866, lng: -47.227 },
  { nome: 'Parque dos Pinheiros', slug: 'parque-dos-pinheiros', lat: -22.848, lng: -47.215 },
  { nome: 'Parque Gabriel', slug: 'parque-gabriel', lat: -22.851, lng: -47.235 },
  { nome: 'Parque Odimar', slug: 'parque-odimar', lat: -22.888, lng: -47.218 },
  { nome: 'Parque Olívio Franceschini', slug: 'parque-olivio-franceschini', lat: -22.861, lng: -47.201 },
  { nome: 'Parque Orestes Ôngaro', slug: 'parque-orestes-ongaro', lat: -22.868, lng: -47.185 },
  { nome: 'Parque Ortolândia', slug: 'parque-ortolandia', lat: -22.863, lng: -47.221 },
  { nome: 'Parque Peron', slug: 'parque-peron', lat: -22.863, lng: -47.241 },
  { nome: 'Parque Residencial João Luiz', slug: 'parque-residencial-joao-luiz', lat: -22.869, lng: -47.219 },
  { nome: 'Parque Residencial Maria de Lourdes', slug: 'parque-residencial-maria-de-lourdes', lat: -22.875, lng: -47.234 },
  { nome: 'Parque São Miguel', slug: 'parque-sao-miguel', lat: -22.841, lng: -47.226 },
  { nome: 'Parque Terras de Santa Maria', slug: 'parque-terras-de-santa-maria', lat: -22.849, lng: -47.239 },
  { nome: 'Remanso Campineiro', slug: 'remanso-campineiro', lat: -22.858, lng: -47.209 },
  { nome: 'Rosolem', slug: 'rosolem', lat: -22.878, lng: -47.202 },
  { nome: 'Santa Clara', slug: 'santa-clara', lat: -22.883, lng: -47.226 },
  { nome: 'Taquara Branca', slug: 'taquara-branca', lat: -22.892, lng: -47.239 },
  { nome: 'Vila Real', slug: 'vila-real', lat: -22.85, lng: -47.224 },
  { nome: 'Vila São Francisco', slug: 'vila-sao-francisco', lat: -22.854, lng: -47.222 },
];

export const bairros: string[] = bairrosCoordenadas.map((bairro) => bairro.nome);

export const referenciasLocais: string[] = [
  'SP-101',
  'Bandeirantes',
  'Polo EMS/IBM',
];

export const telefonesUteis: CidadeTelefone[] = [
  {
    servico: 'Prefeitura / Ouvidoria de Hortolândia',
    telefone: '(19) 3965-1400',
  },
  {
    servico: 'Defesa Civil / Ocorrências Locais',
    telefone: '199',
  },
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
    nome: 'Guarda Municipal de Hortolândia',
    tipo: 'Segurança',
    telefone: '153',
    observacao: 'Atendimento 24h (telefone fixo: (19) 3809-8000).',
  },
  {
    nome: 'Defesa Civil de Hortolândia',
    tipo: 'Emergência',
    telefone: '199',
    observacao: 'Atendimento 24h para riscos e alagamentos (fixo: (19) 3897-6050).',
  },
  {
    nome: 'Prefeitura / Ouvidoria de Hortolândia',
    tipo: 'Cidadania e Emprego',
    telefone: '(19) 3965-1400',
    observacao: 'Atendimento geral ao cidadão e ouvidoria municipal.',
  },
  {
    nome: 'Vigilância Sanitária de Hortolândia',
    tipo: 'Saúde',
    telefone: '(19) 3965-1444',
    observacao: 'Orientações e atendimento sanitário municipal.',
  },
  {
    nome: 'Sabesp Hortolândia (Água e Esgoto)',
    tipo: 'Saúde',
    telefone: '0800 055 0195',
    observacao: 'Falta de água e vazamentos (WhatsApp: (11) 3388-8000).',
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
    pergunta: 'As ferramentas funcionam para fretes e entregas entre Jardim Amanda, Rosolem e o Polo EMS/IBM?',
    resposta:
      'Sim. A calculadora estima distâncias entre bairros como Jardim Amanda, Jardim Novo Ângulo, Remanso Campineiro, Rosolem, Campos Verdes, Santa Clara e Parque Gabriel, além de trajetos pela SP-101 e Bandeirantes.',
  },
  {
    pergunta: 'O gerador de currículo em PDF serve para vagas industriais e comerciais de Hortolândia?',
    resposta:
      'Sim. Os modelos em PDF são limpos e prontos para processos seletivos no comércio local e nas indústrias da região do Polo EMS/IBM e arredores.',
  },
  {
    pergunta: 'Preciso pagar ou criar conta para usar as calculadoras de obra e churrasco?',
    resposta:
      'Não. Todas as ferramentas rodam gratuitamente no seu próprio aparelho, sem cadastro e sem salvar dados pessoais em servidor.',
  },
];

export const destaquesLocais: CidadeDestaque[] = [
  {
    titulo: 'Churrasco e Bebidas em Hortolândia',
    categoria: 'Churrasco',
    descricao: 'Espaço reservado para açougues, adegas e entregas no Jardim Amanda, Rosolem e região.',
    status: 'Disponível',
  },
  {
    titulo: 'Obra e Materiais em Hortolândia',
    categoria: 'Obra',
    descricao: 'Espaço reservado para depósitos, ferragens e equipes de reforma na cidade.',
    status: 'Disponível',
  },
  {
    titulo: 'Frete e Mudanças em Hortolândia',
    categoria: 'Frete',
    descricao: 'Espaço reservado para carretos, vans e utilitários com acesso rápido à SP-101 e Bandeirantes.',
    status: 'Disponível',
  },
];

export const hortolandia: CidadeDados = {
  nome,
  slug,
  descricaoCurta,
  bairros,
  bairrosCoordenadas,
  referenciasLocais,
  telefonesUteis,
  servicosUteis,
  faq,
  destaquesLocais,
};
