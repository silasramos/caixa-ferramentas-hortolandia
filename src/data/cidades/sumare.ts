import type {
  BairroCoordenada,
  CidadeDados,
  CidadeDestaque,
  CidadeFaq,
  CidadeServicoUtil,
} from './hortolandia';

export const nome = 'Sumaré-SP';
export const slug = 'sumare';
export const descricaoCurta =
  'Utilidades gratuitas no navegador para moradores, trabalhadores e comércios de Sumaré-SP.';

export const bairros: string[] = [
  'Matão',
  'Nova Veneza',
  'Maria Antônia',
  'Picerno',
  'Centro',
  'Bom Retiro',
  "Jardim Dal'Orto",
];

export const bairrosCoordenadas: BairroCoordenada[] = [
  { nome: 'Matão', lat: -22.801, lng: -47.209 },
  { nome: 'Nova Veneza', lat: -22.827, lng: -47.218 },
  { nome: 'Maria Antônia', lat: -22.838, lng: -47.239 },
  { nome: 'Picerno', lat: -22.809, lng: -47.283 },
  { nome: 'Centro', lat: -22.822, lng: -47.267 },
  { nome: 'Bom Retiro', lat: -22.813, lng: -47.248 },
  { nome: "Jardim Dal'Orto", lat: -22.842, lng: -47.23 },
];

export const referenciasLocais: string[] = [
  'Anhanguera',
  'Bandeirantes',
  'Divisa com Hortolândia e Nova Odessa',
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
    nome: 'Guarda Municipal de Sumaré',
    tipo: 'Segurança',
    observacao: 'TODO: confirmar telefone local oficial da Guarda Municipal de Sumaré.',
  },
  {
    nome: 'Defesa Civil de Sumaré',
    tipo: 'Emergência',
    observacao: 'TODO: confirmar telefone local oficial da Defesa Civil de Sumaré.',
  },
  {
    nome: 'UPA / Pronto-Socorro de Sumaré',
    tipo: 'Saúde',
    observacao: 'TODO: confirmar endereço e telefone oficial da UPA/Pronto-Socorro (Centro / Nova Veneza).',
  },
  {
    nome: 'PAT / Poupatempo Sumaré',
    tipo: 'Cidadania e Emprego',
    observacao: 'TODO: confirmar endereço e horário oficial de atendimento do PAT/Poupatempo.',
  },
];

export const faq: CidadeFaq[] = [
  {
    pergunta: 'A calculadora atende fretes saindo do Matão, Nova Veneza ou Maria Antônia para cidades vizinhas?',
    resposta:
      'Sim. A ferramenta cobre deslocamentos em Sumaré (incluindo Picerno, Centro, Bom Retiro e Jardim Dal\'Orto) e ligações rápidas com Hortolândia e Nova Odessa pela Anhanguera e Bandeirantes.',
  },
  {
    pergunta: 'Consigo montar meu currículo em PDF para vagas na região de Nova Veneza e Matão?',
    resposta:
      'Sim. O gerador cria currículo e carta de apresentação opcional direto no celular, pronto para enviar por WhatsApp ou e-mail para empresas da região.',
  },
  {
    pergunta: 'As calculadoras de obra, churrasco e finanças funcionam sem internet rápida?',
    resposta:
      'Sim. As páginas são leves e todos os cálculos acontecem no próprio navegador, sem cadastro e sem enviar seus dados para fora do aparelho.',
  },
];

export const destaquesLocais: CidadeDestaque[] = [
  {
    titulo: 'Churrasco e Conveniência em Sumaré',
    categoria: 'Churrasco',
    descricao: 'Espaço reservado para açougues, bebidas e entregas no Matão, Nova Veneza e Centro.',
    status: 'Disponível',
  },
  {
    titulo: 'Obra e Depósitos em Sumaré',
    categoria: 'Obra',
    descricao: 'Espaço reservado para materiais de construção e profissionais de reforma na cidade.',
    status: 'Disponível',
  },
  {
    titulo: 'Frete e Mudanças em Sumaré',
    categoria: 'Frete',
    descricao: 'Espaço reservado para fretes entre Sumaré, Hortolândia e Nova Odessa.',
    status: 'Disponível',
  },
];

export const sumare: CidadeDados = {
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
