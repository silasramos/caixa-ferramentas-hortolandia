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

export interface CidadeDados {
  nome: string;
  slug: string;
  descricaoCurta: string;
  bairros: string[];
  referenciasLocais: string[];
  telefonesUteis?: CidadeTelefone[];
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
  referenciasLocais,
  telefonesUteis,
  faq,
  destaquesLocais,
};
