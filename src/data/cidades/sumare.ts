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
  { nome: 'Vila Flora', slug: 'vila-flora', lat: -22.811, lng: -47.228 },
  { nome: 'Jardim Macarenko', slug: 'jardim-macarenko', lat: -22.815, lng: -47.255 },
  { nome: 'Jardim Calegari', slug: 'jardim-calegari', lat: -22.833, lng: -47.205 },
  { nome: 'Jardim Denadai', slug: 'jardim-denadai', lat: -22.835, lng: -47.211 },
  { nome: 'Jardim Basilicata', slug: 'jardim-basilicata', lat: -22.804, lng: -47.274 },
  { nome: 'Jardim Viel', slug: 'jardim-viel', lat: -22.818, lng: -47.279 },
  { nome: 'Parque Virgílio Viel', slug: 'parque-virgilio-viel', lat: -22.815, lng: -47.283 },
  { nome: 'Parque Salerno', slug: 'parque-salerno', lat: -22.823, lng: -47.228 },
  { nome: 'Jardim Paraíso I', slug: 'jardim-paraiso-i', lat: -22.805, lng: -47.218 },
  { nome: 'Jardim Lucélia', slug: 'jardim-lucelia', lat: -22.804, lng: -47.201 },
  { nome: 'Jardim São Judas Tadeu', slug: 'jardim-sao-judas-tadeu', lat: -22.831, lng: -47.224 },
  { nome: 'Jardim Manchester', slug: 'jardim-manchester', lat: -22.839, lng: -47.221 },
  { nome: 'Jardim Paulistano', slug: 'jardim-paulistano', lat: -22.824, lng: -47.254 },
  { nome: 'Jardim Bela Vista', slug: 'jardim-bela-vista', lat: -22.818, lng: -47.265 },
  { nome: 'Jardim São Domingos', slug: 'jardim-sao-domingos', lat: -22.819, lng: -47.272 },
  { nome: 'Jardim Santa Carolina', slug: 'jardim-santa-carolina', lat: -22.809, lng: -47.214 },
  { nome: 'Parque Yolanda', slug: 'parque-yolanda', lat: -22.828, lng: -47.234 },
  { nome: 'Altos de Sumaré', slug: 'altos-de-sumare', lat: -22.826, lng: -47.278 },
  { nome: 'Vila Miranda', slug: 'vila-miranda', lat: -22.825, lng: -47.263 },
  { nome: 'Vila Menuzzo', slug: 'vila-menuzzo', lat: -22.821, lng: -47.261 },
  { nome: 'Vila Carlota', slug: 'vila-carlota', lat: -22.827, lng: -47.269 },
  { nome: 'Jardim Luiz Cia', slug: 'jardim-luiz-cia', lat: -22.819, lng: -47.251 },
  { nome: 'Jardim Danúbio Azul', slug: 'jardim-danubio-azul', lat: -22.835, lng: -47.222 },
  { nome: 'Jardim Picerno II', slug: 'jardim-picerno-ii', lat: -22.805, lng: -47.287 },
  { nome: 'Parque Franceschini', slug: 'parque-franceschini', lat: -22.824, lng: -47.271 },
  { nome: 'Parque Eurclides Miranda', slug: 'parque-eurclides-miranda', lat: -22.829, lng: -47.266 },
  { nome: 'Jardim São Carlos', slug: 'jardim-sao-carlos', lat: -22.817, lng: -47.259 },
  { nome: 'Jardim São Francisco', slug: 'jardim-sao-francisco', lat: -22.823, lng: -47.246 },
  { nome: 'Jardim Nova Veneza', slug: 'jardim-nova-veneza', lat: -22.829, lng: -47.213 },
  { nome: 'Jardim Santa Eliza', slug: 'jardim-santa-eliza', lat: -22.831, lng: -47.229 },
  { nome: 'Jardim Santa Julia', slug: 'jardim-santa-julia', lat: -22.799, lng: -47.214 },
  { nome: 'Parque Residencial Laura', slug: 'parque-residencial-laura', lat: -22.795, lng: -47.218 },
  { nome: 'Parque Residencial Regina', slug: 'parque-residencial-regina', lat: -22.836, lng: -47.214 },
  { nome: 'Parque Residencial Virgílio Basso', slug: 'parque-residencial-virgilio-basso', lat: -22.826, lng: -47.225 },
  { nome: 'Chácaras San Martin', slug: 'chacaras-san-martin', lat: -22.804, lng: -47.232 },
  { nome: 'Chácaras Reunidas Anhanguera', slug: 'chacaras-reunidas-anhanguera', lat: -22.841, lng: -47.215 },
  { nome: 'Chácara Monte Alegre', slug: 'chacara-monte-alegre', lat: -22.807, lng: -47.278 },
  { nome: 'Jardim das Orquídeas', slug: 'jardim-das-orquideas', lat: -22.811, lng: -47.289 },
  { nome: 'Conjunto Habitacional Ângelo Tomazin', slug: 'conjunto-habitacional-angelo-tomazin', lat: -22.837, lng: -47.247 },
  { nome: 'Jardim Campo Belo', slug: 'jardim-campo-belo', lat: -22.844, lng: -47.225 },
  { nome: 'Parque Florely', slug: 'parque-florely', lat: -22.841, lng: -47.236 },
  { nome: 'Parque da Amizade', slug: 'parque-da-amizade', lat: -22.832, lng: -47.241 },
  { nome: 'Residencial Portal do Lago', slug: 'residencial-portal-do-lago', lat: -22.813, lng: -47.239 },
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
