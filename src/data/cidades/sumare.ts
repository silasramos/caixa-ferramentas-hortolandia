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

export const bairrosCoordenadas: BairroCoordenada[] = [
  { nome: 'Centro', slug: 'centro', lat: -22.822, lng: -47.267 },
  { nome: 'Matão', slug: 'matao', lat: -22.801, lng: -47.209 },
  { nome: 'Nova Veneza', slug: 'nova-veneza', lat: -22.827, lng: -47.218 },
  { nome: 'Maria Antônia', slug: 'maria-antonia', lat: -22.838, lng: -47.239 },
  { nome: 'Picerno', slug: 'picerno', lat: -22.809, lng: -47.283 },
  { nome: 'Bom Retiro', slug: 'bom-retiro', lat: -22.813, lng: -47.248 },
  { nome: "Jardim Dal'Orto", slug: 'jardim-dal-orto', lat: -22.842, lng: -47.23 },
  { nome: 'Jardim João Paulo II', slug: 'jardim-joao-paulo-ii', lat: -22.832, lng: -47.274 },
  { nome: 'Parque Florenço', slug: 'parque-florenco', lat: -22.816, lng: -47.261 },
  { nome: 'Jardim Carlos Botelho', slug: 'jardim-carlos-botelho', lat: -22.821, lng: -47.256 },
  { nome: 'Vila Santana', slug: 'vila-santana', lat: -22.826, lng: -47.273 },
  { nome: 'Jardim Alvorada', slug: 'jardim-alvorada', lat: -22.829, lng: -47.258 },
  { nome: 'Parque Bandeirantes', slug: 'parque-bandeirantes', lat: -22.834, lng: -47.216 },
  { nome: 'Jardim Residencial Bordon', slug: 'jardim-residencial-bordon', lat: -22.818, lng: -47.286 },
  { nome: 'Jardim Minesota', slug: 'jardim-minesota', lat: -22.796, lng: -47.204 },
  { nome: 'Jardim Primavera', slug: 'jardim-primavera', lat: -22.814, lng: -47.273 },
  { nome: 'Área Cura', slug: 'area-cura', lat: -22.839, lng: -47.208 },
];

export const bairros: string[] = bairrosCoordenadas.map((bairro) => bairro.nome);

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
