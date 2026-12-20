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

export const bairros: string[] = [
  'Jardim Amanda',
  'Jardim Novo Ângulo',
  'Remanso Campineiro',
  'Rosolem',
  'Campos Verdes',
  'Santa Clara',
  'Parque Gabriel',
];

export const bairrosCoordenadas: BairroCoordenada[] = [
  { nome: 'Jardim Amanda', lat: -22.893, lng: -47.228 },
  { nome: 'Jardim Novo Ângulo', lat: -22.864, lng: -47.191 },
  { nome: 'Remanso Campineiro', lat: -22.858, lng: -47.209 },
  { nome: 'Rosolem', lat: -22.878, lng: -47.202 },
  { nome: 'Campos Verdes', lat: -22.889, lng: -47.212 },
  { nome: 'Santa Clara', lat: -22.883, lng: -47.226 },
  { nome: 'Parque Gabriel', lat: -22.851, lng: -47.235 },
];

export const referenciasLocais: string[] = [
  'SP-101',
  'Bandeirantes',
  'Polo EMS/IBM',
];

export const telefonesUteis: CidadeTelefone[] = [
  {
    servico: 'Atendimento Municipal de Hortolândia',
    telefone: 'TODO: confirmar telefone local oficial',
  },
  {
    servico: 'Defesa Civil / Ocorrências Locais',
    telefone: 'TODO: confirmar telefone local oficial',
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
    observacao: 'TODO: confirmar telefone local oficial da Guarda Municipal de Hortolândia.',
  },
  {
    nome: 'Defesa Civil de Hortolândia',
    tipo: 'Emergência',
    observacao: 'TODO: confirmar telefone local oficial da Defesa Civil de Hortolândia.',
  },
  {
    nome: 'UPA / Pronto-Socorro de Hortolândia',
    tipo: 'Saúde',
    observacao: 'TODO: confirmar endereço e telefone oficial da UPA/Pronto-Socorro de referência.',
  },
  {
    nome: 'PAT / Poupatempo Hortolândia',
    tipo: 'Cidadania e Emprego',
    observacao: 'TODO: confirmar endereço, agendamento e telefone oficial do PAT/Poupatempo.',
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
