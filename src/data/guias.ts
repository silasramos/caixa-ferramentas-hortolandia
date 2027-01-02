export type CategoriaGuia =
  | 'trabalho'
  | 'comercio'
  | 'obra'
  | 'financas'
  | 'logistica'
  | 'dia-a-dia';

export interface GuiaTabela {
  titulo: string;
  colunas: string[];
  linhas: string[][];
}

export interface GuiaSumarioItem {
  id: string;
  label: string;
}

export interface GuiaFaq {
  pergunta: string;
  resposta: string;
}

export interface GuiaFerramentaLink {
  label: string;
  href: string;
  descricao: string;
}

export interface GuiaPratico {
  slug: string;
  categoria: CategoriaGuia;
  categoriaNome: string;
  selo: string;
  titulo: string;
  metaTitle: string;
  metaDescription: string;
  resumo: string;
  tempoLeitura: string;
  dataAtualizacao: string;
  destaqueHome?: boolean;
  /** Rotas de ferramentas que exibem este guia automaticamente em "Entenda o cálculo / Guias relacionados". */
  rotasFerramentas: string[];
  sumario: GuiaSumarioItem[];
  tabela?: GuiaTabela;
  faq: GuiaFaq[];
  ferramentasRelacionadas: GuiaFerramentaLink[];
}

export const DATA_REVISAO_TABELAS = '01/01/2027';

export const guiasPraticos: GuiaPratico[] = [
  {
    slug: 'como-precificar-produtos-margem-vs-markup',
    categoria: 'comercio',
    categoriaNome: 'Comércio e Vendas',
    selo: 'Guia • Precificação',
    titulo: 'Como precificar produtos: diferença entre margem e markup (sem perder dinheiro)',
    metaTitle: 'Margem vs. Markup: Como Precificar Produtos Certo',
    metaDescription:
      'Entenda a diferença real entre margem de lucro e markup divisor, inclua taxas da maquininha, frete e promoções e use as calculadoras gratuitas do Base Útil.',
    resumo:
      'Guia completo para pequenos lojistas, autônomos e vendedores online: entenda por que somar porcentagem em cima do custo corrói o lucro, aprenda a usar o markup divisor e veja como montar promoções sem prejuízo.',
    tempoLeitura: '9 min',
    dataAtualizacao: DATA_REVISAO_TABELAS,
    destaqueHome: true,
    rotasFerramentas: ['/preco', '/taxas-marketplace', '/equilibrio', '/promocao', '/atacado', '/pix', '/qrcode', '/orcamento', '/contrato', '/pdf'],
    sumario: [
      { id: 'margem-vs-markup', label: 'Margem vs. markup' },
      { id: 'custos-invisiveis', label: 'Custos invisíveis' },
      { id: 'formula-divisor', label: 'Markup divisor' },
      { id: 'ponto-equilibrio', label: 'Ponto de equilíbrio' },
      { id: 'promocoes-atacado', label: 'Promoções e atacado' },
      { id: 'recebimento-controle', label: 'Pix e controle' },
    ],
    tabela: {
      titulo: 'Comparativo prático: multiplicar o custo vs. aplicar margem real sobre a venda',
      colunas: ['Objetivo de margem líquida', 'Taxas + impostos', 'Markup divisor', 'Preço para custo R$ 100', 'Lucro real em R$'],
      linhas: [
        ['15% de margem', '10% (ex.: cartão + imposto)', '0,75', 'R$ 133,33', 'R$ 20,00'],
        ['20% de margem', '10% (ex.: cartão + imposto)', '0,70', 'R$ 142,86', 'R$ 28,57'],
        ['25% de margem', '12% (marketplace + emb.)', '0,63', 'R$ 158,73', 'R$ 39,68'],
        ['30% de margem', '12% (marketplace + emb.)', '0,58', 'R$ 172,41', 'R$ 51,72'],
        ['20% de margem', '18% (comissão alta + frete)', '0,62', 'R$ 161,29', 'R$ 32,26'],
      ],
    },
    faq: [
      {
        pergunta: 'Se eu comprar por R$ 50 e vender por R$ 100, minha margem é de 100%?',
        resposta:
          'Não. Seu markup sobre o custo é de 100% (fator 2,0), mas sua margem bruta sobre a venda é de 50%, porque o lucro de R$ 50 representa metade do preço final cobrado do cliente.',
      },
      {
        pergunta: 'Devo incluir o frete grátis no cálculo do preço de venda?',
        resposta:
          'Sim. Frete grátis nunca é grátis para o lojista: ele é um custo variável por pedido. Se você não embutir esse valor ou diluí-lo na margem, cada venda pode gerar prejuízo oculto.',
      },
      {
        pergunta: 'Qual a diferença entre custo fixo e custo variável na precificação?',
        resposta:
          'Custo variável só existe quando você vende (mercadoria, embalagem, taxa da maquininha, comissão). Custo fixo existe mesmo com a loja fechada (aluguel, internet, energia, pró-labore) e entra no cálculo do ponto de equilíbrio.',
      },
      {
        pergunta: 'Posso dar 20% de desconto em um produto com 20% de margem?',
        resposta:
          'Não. Um desconto de 20% sobre o preço final consome mais do que todo o lucro estimado, podendo deixar a venda no prejuízo depois das taxas de cartão e embalagem.',
      },
      {
        pergunta: 'A calculadora considera impostos específicos do meu regime tributário?',
        resposta:
          'O campo de imposto/alíquota na ferramenta é totalmente editável. Se você é MEI, pode informar 0% no variável e lançar o DAS como despesa fixa no Ponto de Equilíbrio.',
      },
    ],
    ferramentasRelacionadas: [
      { label: 'Preço de Venda e Taxas', href: '/preco', descricao: 'Calcule markup divisor, taxa de maquininha, imposto e lucro real.' },
      { label: 'Ponto de Equilíbrio', href: '/equilibrio', descricao: 'Descubra quantas vendas pagam suas contas fixas do mês.' },
      { label: 'Simulador de Promoção', href: '/promocao', descricao: 'Teste desconto progressivo e Leve X Pague Y sem prejuízo.' },
      { label: 'Atacado e Embalagens', href: '/atacado', descricao: 'Compare o preço unitário de até 3 caixas ou lotes.' },
      { label: 'Gerador de Pix Copia e Cola', href: '/pix', descricao: 'Crie código e QR Code Pix para economizar nas taxas.' },
    ],
  },
  {
    slug: 'limite-anual-mei-como-acompanhar',
    categoria: 'comercio',
    categoriaNome: 'Comércio e MEI',
    selo: 'Guia • MEI',
    titulo: 'Limite anual do MEI: como acompanhar o faturamento mês a mês sem sustos',
    metaTitle: 'Limite Anual do MEI: Como Acompanhar e Calcular',
    metaDescription:
      'Veja como funciona o teto anual e proporcional do MEI, como controlar entradas de Pix e cartão, emitir recibos organizados e agir antes de estourar o limite.',
    resumo:
      'Aprenda a calcular o limite proporcional no primeiro ano de CNPJ, entenda a diferença entre faturamento bruto e lucro, veja como funcionam os cenários de desenquadramento em até 20% e acima de 20% e organize sua rotina mensal.',
    tempoLeitura: '8 min',
    dataAtualizacao: DATA_REVISAO_TABELAS,
    destaqueHome: true,
    rotasFerramentas: ['/mei', '/recibo'],
    sumario: [
      { id: 'faturamento-vs-lucro', label: 'Faturamento vs. lucro' },
      { id: 'limite-proporcional', label: 'Limite proporcional' },
      { id: 'estouro-20-porcento', label: 'Se passar do teto' },
      { id: 'rotina-mensal', label: 'Rotina mensal' },
      { id: 'recibos-comprovantes', label: 'Recibos e provas' },
      { id: 'erros-comuns', label: 'Erros comuns' },
    ],
    tabela: {
      titulo: 'Exemplos de teto proporcional no ano de abertura (base R$ 81.000/ano)',
      colunas: ['Mês de abertura', 'Meses ativos no ano', 'Limite proporcional estimado', 'Média mensal máxima'],
      linhas: [
        ['Janeiro', '12 meses', 'R$ 81.000,00', 'R$ 6.750,00'],
        ['Abril', '9 meses', 'R$ 60.750,00', 'R$ 6.750,00'],
        ['Julho', '6 meses', 'R$ 40.500,00', 'R$ 6.750,00'],
        ['Outubro', '3 meses', 'R$ 20.250,00', 'R$ 6.750,00'],
        ['Dezembro', '1 mês', 'R$ 6.750,00', 'R$ 6.750,00'],
      ],
    },
    faq: [
      {
        pergunta: 'O que conta como faturamento no MEI: o lucro ou o total que entrou?',
        resposta:
          'Conta sempre a receita bruta total — tudo o que entrou pelas vendas de produtos ou prestação de serviços, mesmo antes de pagar fornecedores, aluguel ou DAS.',
      },
      {
        pergunta: 'Se eu não emitir nota fiscal para pessoa física, o valor entra no teto?',
        resposta:
          'Sim. A dispensa de nota para pessoa física em certos casos não dispensa o registro no relatório mensal nem o somatório no limite anual do CNPJ.',
      },
      {
        pergunta: 'Vendas feitas pelo Pix da conta pessoal contam para o limite?',
        resposta:
          'Quando o pagamento é referente a vendas ou serviços da empresa, sim. Misturar contas pessoais e da empresa dificulta a conferência e pode gerar inconsistência na declaração anual.',
      },
      {
        pergunta: 'O recibo simples em PDF substitui a nota fiscal?',
        resposta:
          'Não. O recibo comprova o recebimento de um pagamento entre as partes e ajuda na organização interna, mas não substitui a nota fiscal (NF-e ou NFS-e) quando exigida.',
      },
      {
        pergunta: 'O teto de R$ 81.000 pode mudar por lei?',
        resposta:
          'Sim. Por isso a Calculadora MEI do Base Útil mantém o teto anual e o valor do DAS como campos editáveis, permitindo acompanhar qualquer atualização oficial.',
      },
    ],
    ferramentasRelacionadas: [
      { label: 'Calculadora MEI e Teto', href: '/mei', descricao: 'Acompanhe o acumulado, o teto proporcional e o alerta de proximidade.' },
      { label: 'Gerador de Recibo PDF', href: '/recibo', descricao: 'Emita recibos organizados em 1 ou 2 vias direto no navegador.' },
      { label: 'Tabela de Regras do MEI', href: '/tabelas/regras-mei', descricao: 'Consulta rápida sobre teto, DAS e obrigações anuais.' },
      { label: 'Gerador de Pix Copia e Cola', href: '/pix', descricao: 'Padronize cobranças da sua conta jurídica com valor fixo.' },
    ],
  },
  {
    slug: 'frete-e-peso-cubado-transportadora',
    categoria: 'logistica',
    categoriaNome: 'Envios e Logística',
    selo: 'Guia • Frete',
    titulo: 'Frete e peso cubado: como transportadoras calculam o valor da sua encomenda',
    metaTitle: 'Frete e Peso Cubado: Como Calcular na Prática',
    metaDescription:
      'Entenda o cálculo de peso cúbico (C × L × A ÷ 6000), peso tarifado, limites de dimensão dos Correios e como escolher caixas que barateiam o frete.',
    resumo:
      'Saiba por que uma caixa leve e grande pode custar mais caro que uma caixa pequena e pesada, aprenda a conferir medidas antes de embalar e veja como comparar lotes de caixas e embalagens para proteger sua margem.',
    tempoLeitura: '8 min',
    dataAtualizacao: DATA_REVISAO_TABELAS,
    destaqueHome: true,
    rotasFerramentas: ['/frete', '/cubagem', '/mudanca', '/combustivel', '/rodovias'],
    sumario: [
      { id: 'por-que-existe', label: 'Por que existe cubagem' },
      { id: 'formula-peso-cubico', label: 'Fórmula passo a passo' },
      { id: 'peso-tarifado', label: 'Peso real vs. tarifado' },
      { id: 'limites-embalagem', label: 'Limites de medida' },
      { id: 'economizar-caixa', label: 'Como baratear o envio' },
      { id: 'conferencia-envio', label: 'Checklist antes de postar' },
    ],
    tabela: {
      titulo: 'Exemplos de peso cúbico (fator 6.000) vs. peso real na balança',
      colunas: ['Caixa (C × L × A em cm)', 'Peso real', 'Peso cúbico', 'Peso tarifado', 'Impacto'],
      linhas: [
        ['20 × 15 × 10 cm', '1,2 kg', '0,50 kg', '1,20 kg', 'Cobra pelo peso real'],
        ['40 × 30 × 20 cm', '1,5 kg', '4,00 kg', '4,00 kg', 'Mais que o dobro do peso'],
        ['50 × 40 × 30 cm', '3,0 kg', '10,00 kg', '10,00 kg', 'Grande salto na faixa de frete'],
        ['30 × 30 × 30 cm', '6,5 kg', '4,50 kg', '6,50 kg', 'Caixa compacta compensa'],
        ['60 × 50 × 40 cm', '5,0 kg', '20,00 kg', '20,00 kg', 'Pode exigir transportadora'],
      ],
    },
    faq: [
      {
        pergunta: 'Toda transportadora usa o divisor 6.000?',
        resposta:
          'O fator 6.000 (cm³ por kg) é o mais comum no transporte aéreo e em boa parte dos contratos de e-commerce. Algumas transportadoras rodoviárias usam fator 300 kg/m³ (equivalente a dividir por 3.333), tornando caixas grandes ainda mais caras.',
      },
      {
        pergunta: 'Devo medir o produto solto ou a caixa fechada?',
        resposta:
          'Sempre meça a caixa externa já fechada e pronta para envio, considerando aba estufada ou plástico-bolha que altere comprimento, largura ou altura.',
      },
      {
        pergunta: 'E se a soma de comprimento + largura + altura passar de 200 cm?',
        resposta:
          'Encomendas que ultrapassam limites dimensionais padrão ou 30 kg geralmente deixam de ser aceitas em modalidades convencionais dos Correios e precisam de transportadora dedicada.',
      },
      {
        pergunta: 'Vale a pena ter dois ou três tamanhos de caixa no estoque?',
        resposta:
          'Sim. Comprar caixas apenas no maior tamanho encarece o frete dos pedidos pequenos e ainda exige mais enchimento para proteger o produto.',
      },
      {
        pergunta: 'O Base Útil mostra o preço oficial do frete?',
        resposta:
          'A calculadora do Base Útil apura peso cúbico, peso tarifado, alertas de dimensão e uma faixa estimada de referência. O valor oficial depende do contrato, CEP e tabela vigente da transportadora.',
      },
    ],
    ferramentasRelacionadas: [
      { label: 'Frete e Peso Cúbico', href: '/frete', descricao: 'Consulte CEPs, peso cúbico, tarifado e faixa de referência.' },
      { label: 'Atacado e Embalagens', href: '/atacado', descricao: 'Compare o custo unitário ao comprar caixas e fitas em lote.' },
      { label: 'Calculadora de Cubagem (m³)', href: '/cubagem', descricao: 'Calcule o volume total da carga em metros cúbicos.' },
      { label: 'Checklist de Mudança', href: '/mudanca', descricao: 'Estime quantidade de caixas, fitas e plástico-bolha.' },
    ],
  },
  {
    slug: 'rescisao-ferias-e-13-como-conferir',
    categoria: 'trabalho',
    categoriaNome: 'Trabalho e CLT',
    selo: 'Guia • CLT',
    titulo: 'Rescisão, férias e 13º salário: como conferir cada verba antes de assinar',
    metaTitle: 'Rescisão, Férias e 13º Salário: Guia para Conferir',
    metaDescription:
      'Aprenda a conferir saldo de salário, aviso prévio, férias + 1/3, 13º proporcional, hora extra e multa do FGTS antes de assinar o TRCT.',
    resumo:
      'Um roteiro prático e em português claro para o trabalhador CLT revisar o próprio holerite, o recibo de férias, as parcelas do 13º e o Termo de Rescisão (TRCT) sem depender apenas do número final.',
    tempoLeitura: '9 min',
    dataAtualizacao: DATA_REVISAO_TABELAS,
    rotasFerramentas: ['/rescisao', '/ferias', '/decimo-terceiro', '/hora-extra', '/curriculo'],
    sumario: [
      { id: 'verbas-rescisao', label: 'Verbas da rescisão' },
      { id: 'aviso-e-fgts', label: 'Aviso prévio e FGTS' },
      { id: 'como-conferir-ferias', label: 'Férias e abono' },
      { id: 'decimo-terceiro', label: '13º salário e hora extra' },
      { id: 'descontos-holerite', label: 'Bruto vs. líquido' },
      { id: 'checklist-assinatura', label: 'Antes de assinar' },
    ],
    tabela: {
      titulo: 'Quadro-resumo das principais verbas por motivo de desligamento',
      colunas: ['Verba trabalhista', 'Sem justa causa', 'Pedido de demissão', 'Acordo mútuo', 'Justa causa'],
      linhas: [
        ['Saldo de salário', 'Sim', 'Sim', 'Sim', 'Sim'],
        ['13º salário proporcional', 'Sim', 'Sim', 'Sim', 'Não'],
        ['Férias vencidas + 1/3', 'Sim', 'Sim', 'Sim', 'Sim'],
        ['Férias proporcionais + 1/3', 'Sim', 'Sim', 'Sim', 'Não'],
        ['Aviso prévio indenizado', 'Integral', 'Descontável', 'Metade (50%)', 'Não'],
        ['Multa sobre FGTS', '40%', 'Não', '20%', 'Não'],
      ],
    },
    faq: [
      {
        pergunta: 'Quantos dias trabalhados no mês contam como 1/12 de 13º e férias?',
        resposta:
          'Pela regra geral da CLT, cada fração igual ou superior a 15 dias trabalhados no mês garante 1/12 (um avo) de 13º salário e de férias proporcionais.',
      },
      {
        pergunta: 'As horas extras influenciam nas férias e no 13º salário?',
        resposta:
          'Sim. Horas extras habituais entram no cálculo da média para refletir em 13º salário, férias + 1/3, descanso semanal remunerado (DSR) e FGTS.',
      },
      {
        pergunta: 'Vender 10 dias de férias (abono pecuniário) é direito do trabalhador?',
        resposta:
          'Sim, desde que solicitado dentro do prazo previsto antes do término do período aquisitivo. O funcionário descansa 20 dias e recebe o equivalente aos 10 dias vendidos mais 1/3.',
      },
      {
        pergunta: 'Por que o valor líquido cai tanto em relação ao bruto simulado?',
        resposta:
          'Porque sobre salário, férias e 13º podem incidir descontos progressivos de INSS, eventual IRRF, vale-transporte, vale-refeição, faltas ou empréstimo consignado.',
      },
      {
        pergunta: 'As calculadoras do Base Útil guardam meu salário ou dados pessoais?',
        resposta:
          'Não. Todos os cálculos acontecem localmente no navegador do seu celular ou computador, sem cadastro e sem envio de informações para servidores.',
      },
    ],
    ferramentasRelacionadas: [
      { label: 'Calculadora de Rescisão CLT', href: '/rescisao', descricao: 'Estime saldo, aviso prévio, 13º, férias + 1/3 e multa do FGTS.' },
      { label: 'Férias e Abono', href: '/ferias', descricao: 'Compare 30 dias de descanso ou venda de 10 dias (abono).' },
      { label: 'Hora Extra e 13º', href: '/hora-extra', descricao: 'Descubra o valor da hora normal, 50%, 100% e 13º bruto.' },
      { label: 'Gerador de Currículo PDF', href: '/curriculo', descricao: 'Monte um currículo limpo para recolocação profissional.' },
    ],
  },
  {
    slug: 'piso-argamassa-e-tinta-como-calcular',
    categoria: 'obra',
    categoriaNome: 'Obra e Reforma',
    selo: 'Guia • Obra',
    titulo: 'Piso, argamassa e tinta: como calcular materiais de obra sem desperdício',
    metaTitle: 'Piso, Argamassa e Tinta: Como Calcular Sem Desperdício',
    metaDescription:
      'Veja como medir área corretamente, aplicar margem de perda para cortes, estimar sacos de argamassa, rejunte e latas de tinta antes de comprar.',
    resumo:
      'Evite parar a reforma no meio por falta de material ou ficar com caixas encalhadas no quintal: aprenda a medir cômodos, descontar vãos de portas e janelas e dimensionar cada etapa do acabamento.',
    tempoLeitura: '8 min',
    dataAtualizacao: DATA_REVISAO_TABELAS,
    rotasFerramentas: ['/obra', '/piso', '/tinta', '/medidas-obra', '/caixa-dagua', '/energia'],
    sumario: [
      { id: 'medicao-area', label: 'Como medir certo' },
      { id: 'margem-perda', label: 'Margem de perda' },
      { id: 'argamassa-rejunte', label: 'Argamassa e rejunte' },
      { id: 'calculo-tinta', label: 'Tinta e demãos' },
      { id: 'orcamento-etapas', label: 'Orçamento da obra' },
      { id: 'dicas-compra', label: 'Dicas antes de comprar' },
    ],
    tabela: {
      titulo: 'Referências médias de perda e consumo no acabamento',
      colunas: ['Material / Situação', 'Consumo ou perda média', 'Observação prática'],
      linhas: [
        ['Piso cerâmico / porcelanato (reto)', '+10% de reserva', 'Cobre recortes de canto e reposição futura'],
        ['Piso em diagonal ou espinha de peixe', '+15% a +20% de reserva', 'Mais recortes nas bordas do ambiente'],
        ['Argamassa colante (peças médias)', '~4 a 5 kg/m²', 'Peças grandes exigem dupla colagem (~7–8 kg/m²)'],
        ['Rejunte cimentício / acrílico', '~0,3 a 0,6 kg/m²', 'Varia conforme tamanho da peça e largura da junta'],
        ['Tinta acrílica / látex (rendimento)', '~8 a 12 m²/L por demão', 'Paredes novas ou repintura escura pedem mais demãos'],
      ],
    },
    faq: [
      {
        pergunta: 'Por que sempre comprar piso do mesmo lote (tonalidade)?',
        resposta:
          'Mesmo sendo do mesmo modelo e marca, lotes fabricados em dias diferentes podem ter leve variação de cor ou calibre (tamanho). Se faltar meia caixa depois, pode ser difícil achar lote igual.',
      },
      {
        pergunta: 'Preciso descontar todas as portas e janelas ao calcular tinta?',
        resposta:
          'Sim, especialmente vãos grandes como janelões e portas de correr. Em áreas com muitos recortes, o pequeno desconto compensa a absorção extra ou perda no rolo.',
      },
      {
        pergunta: 'Qual a diferença entre argamassa AC-I, AC-II e AC-III?',
        resposta:
          'De forma resumida: AC-I costuma atender áreas internas secas/úmidas comuns com cerâmica; AC-II é voltada para áreas externas e maior variação térmica; AC-III é indicada para porcelanatos grandes, fachadas ou sobreposição. Confirme sempre na embalagem do fabricante.',
      },
      {
        pergunta: 'Uma parede recém-rebocada gasta mais tinta?',
        resposta:
          'Sim. Sem selador acrílico ou fundo preparador, o reboco absorve mais tinta na primeira demão. Preparar a superfície reduz o gasto e melhora o acabamento.',
      },
      {
        pergunta: 'As calculadoras de obra substituem a lista do pedreiro ou engenheiro?',
        resposta:
          'Elas são uma base rápida para planejar quantidades e orçamento antes de cotar nas lojas. Sempre confirme rendimentos reais no rótulo do produto escolhido.',
      },
    ],
    ferramentasRelacionadas: [
      { label: 'Obra Completa e Custos', href: '/obra', descricao: 'Planeje 9 etapas da fundação ao acabamento com planilha PDF.' },
      { label: 'Piso e Argamassa', href: '/piso', descricao: 'Calcule caixas, perda %, argamassa e rejunte por ambiente.' },
      { label: 'Tinta, Rodapé e Medidas', href: '/medidas-obra', descricao: 'Desconte portas/janelas e estime latas de tinta e rodapé.' },
      { label: 'Calculadora de Caixa d’Água', href: '/caixa-dagua', descricao: 'Dimensione o reservatório certo conforme os moradores.' },
    ],
  },
  {
    slug: 'a-vista-com-desconto-ou-parcelado',
    categoria: 'financas',
    categoriaNome: 'Finanças Pessoais',
    selo: 'Guia • Dinheiro',
    titulo: 'À vista com desconto ou parcelado sem juros: a conta real que poucos fazem',
    metaTitle: 'À Vista com Desconto ou Parcelado: Qual Compensa Mais?',
    metaDescription:
      'Aprenda a comparar o desconto real no Pix contra o parcelamento com o dinheiro rendendo em juros compostos. Guia prático com exemplos em reais.',
    resumo:
      'Descubra por que nem todo parcelamento “sem juros” vale a pena quando há desconto à vista, aprenda a usar o rendimento líquido mensal como régua e tome decisões melhores nas compras do dia a dia.',
    tempoLeitura: '8 min',
    dataAtualizacao: DATA_REVISAO_TABELAS,
    rotasFerramentas: ['/avista', '/juros-compostos', '/financiamento', '/dividas', '/moradia', '/custo-carro', '/porcentagem', '/divisor', '/lista-mercado', '/dias', '/churrasco', '/imc', '/servicos'],
    sumario: [
      { id: 'custo-oportunidade', label: 'A regra do rendimento' },
      { id: 'calculo-exemplo', label: 'Exemplo em reais' },
      { id: 'parcelamento-oculto', label: 'Juros embutidos' },
      { id: 'quando-vista-vence', label: 'Quando pagar à vista' },
      { id: 'quando-parcelar-vence', label: 'Quando parcelar compensa' },
      { id: 'armadilhas-cartao', label: 'Armadilhas do cartão' },
    ],
    tabela: {
      titulo: 'Desconto à vista vs. compra de R$ 1.200 em 12x de R$ 100 (rendimento líquido ~0,8%/mês)',
      colunas: ['Desconto oferecido à vista', 'Preço no Pix', 'Equivalente investindo', 'Melhor escolha financeira'],
      linhas: [
        ['0% (mesmo preço)', 'R$ 1.200,00', 'Economiza ~R$ 54 rendendo', 'Parcelado (se não se endividar)'],
        ['3% de desconto', 'R$ 1.164,00', 'Rendimento ~R$ 52', 'Empate técnico / ligeiro ganho parcelado'],
        ['5% de desconto', 'R$ 1.140,00', 'Economiza R$ 60 na hora', 'À vista no Pix'],
        ['8% de desconto', 'R$ 1.104,00', 'Economiza R$ 96 na hora', 'À vista (com folga)'],
        ['10% de desconto', 'R$ 1.080,00', 'Economiza R$ 120 na hora', 'À vista (ótimo retorno)'],
      ],
    },
    faq: [
      {
        pergunta: 'Por que o rendimento das parcelas não é o mesmo de deixar tudo parado por 12 meses?',
        resposta:
          'Porque a cada mês você precisa retirar uma parcela do saldo aplicado para pagar a fatura. Logo, os juros compostos incidem apenas sobre o saldo que ainda não foi gasto — cerca de metade do prazo médio.',
      },
      {
        pergunta: 'Devo considerar o Imposto de Renda sobre a aplicação financeira?',
        resposta:
          'Sim. Para comparar de forma justa com o desconto à vista (que já é livre de imposto), informe sempre a taxa líquida mensal estimada do investimento.',
      },
      {
        pergunta: 'Vale a pena pagar à vista se isso zerar minha reserva de emergência?',
        resposta:
          'Não. Ficar sem reserva para imprevistos pode empurrar você para o rotativo do cartão ou cheque especial, que têm juros muito superiores a qualquer desconto comercial.',
      },
      {
        pergunta: 'Parcelar em mais vezes compromete meu orçamento futuro?',
        resposta:
          'Sim. Mesmo compras pequenas somadas formam uma bola de neve na fatura. Use o parcelamento com disciplina e deixe o dinheiro separado em uma aplicação líquida.',
      },
      {
        pergunta: 'Os resultados das calculadoras financeiras são garantia de retorno?',
        resposta:
          'Não. Os cálculos usam matemática financeira de juros compostos com a taxa informada por você, tendo caráter educativo e de apoio à decisão.',
      },
    ],
    ferramentasRelacionadas: [
      { label: 'À Vista vs. Parcelado', href: '/avista', descricao: 'Compare desconto no Pix com o rendimento líquido mês a mês.' },
      { label: 'Juros Compostos', href: '/juros-compostos', descricao: 'Simule quanto sua reserva cresce com aportes mensais.' },
      { label: 'Quitação de Dívidas', href: '/dividas', descricao: 'Organize pagamentos se o cartão já acumulou juros.' },
      { label: 'Calculadora de Porcentagem', href: '/porcentagem', descricao: 'Confira rapidamente o desconto real oferecido na loja.' },
    ],
  },
];

export const categoriasGuias: { id: 'todos' | CategoriaGuia; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'comercio', label: 'Comércio e MEI' },
  { id: 'logistica', label: 'Envios e Frete' },
  { id: 'trabalho', label: 'Trabalho e CLT' },
  { id: 'obra', label: 'Obra e Reforma' },
  { id: 'financas', label: 'Finanças' },
];

export function getGuiasDestaque(limite = 3): GuiaPratico[] {
  return guiasPraticos.filter((g) => g.destaqueHome).slice(0, limite);
}

export function getGuiaPorSlug(slug: string): GuiaPratico | undefined {
  return guiasPraticos.find((g) => g.slug === slug);
}

export function getGuiasParaRota(pathname: string): GuiaPratico[] {
  const rota = pathname.split('?')[0].split('#')[0].replace(/\/+$/, '') || '/';
  const diretos = guiasPraticos.filter((g) => g.rotasFerramentas.includes(rota));
  return diretos.length > 0 ? diretos : [guiasPraticos[0]];
}

export function getFerramentasIrmas(pathname: string, limite = 3): GuiaFerramentaLink[] {
  const rota = pathname.split('?')[0].split('#')[0].replace(/\/+$/, '') || '/';
  const guias = getGuiasParaRota(rota);
  const vistos = new Set<string>([rota]);
  const lista: GuiaFerramentaLink[] = [];

  for (const g of guias) {
    for (const f of g.ferramentasRelacionadas) {
      if (!vistos.has(f.href)) {
        vistos.add(f.href);
        lista.push(f);
      }
      if (lista.length >= limite) return lista;
    }
  }
  return lista;
}
