import type { CidadeDados, CidadeDestaque, CidadeFaq } from './hortolandia';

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

export const referenciasLocais: string[] = [
  'Anhanguera',
  'Bandeirantes',
  'Divisa com Hortolândia e Nova Odessa',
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
  referenciasLocais,
  faq,
  destaquesLocais,
};
