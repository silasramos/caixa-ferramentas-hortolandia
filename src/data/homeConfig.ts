export interface AtalhoPerfil {
  label: string;
  href: string;
}

export interface PerfilHome {
  id: string;
  selo: string;
  titulo: string;
  descricao: string;
  atalhos: AtalhoPerfil[];
}

export interface MaisUsadaItem {
  id: string;
  rota: string;
  titulo: string;
  dor: string;
  href: string;
  categoria: string;
  selo: string;
  cta: string;
}

export interface EtapaFluxo {
  passo: number;
  label: string;
  href: string;
}

export interface PacoteFluxo {
  id: string;
  selo: string;
  titulo: string;
  descricao: string;
  ctaHref: string;
  ctaLabel: string;
  etapas: EtapaFluxo[];
}

export interface TabelaProntaLink {
  titulo: string;
  descricao: string;
  href: string;
  selo: string;
  ferramentaRelacionada: string;
}

export interface JornadaItem {
  titulo: string;
  descricao: string;
  href: string;
  selo?: string;
}

export const perfisHome: PerfilHome[] = [
  {
    id: 'perfil-mei-vendas',
    selo: 'Perfil 1',
    titulo: 'Para MEI e Vendas',
    descricao: 'Precifique certo, emita documentos simples e acompanhe seu limite anual.',
    atalhos: [
      { label: 'Recibo PDF', href: '/recibo' },
      { label: 'Orçamento PDF', href: '/orcamento' },
      { label: 'Preço e Taxas', href: '/preco' },
      { label: 'Calculadora MEI', href: '/mei' },
    ],
  },
  {
    id: 'perfil-casa-reforma',
    selo: 'Perfil 2',
    titulo: 'Para Casa e Reforma',
    descricao: 'Calcule materiais, energia e mudança antes de gastar no depósito ou frete.',
    atalhos: [
      { label: 'Obra Completa', href: '/obra' },
      { label: 'Piso e Argamassa', href: '/piso' },
      { label: 'Conta de Luz (kWh)', href: '/energia' },
      { label: 'Checklist de Mudança', href: '/mudanca' },
    ],
  },
  {
    id: 'perfil-bolso-trabalho',
    selo: 'Perfil 3',
    titulo: 'Para Bolso e Trabalho',
    descricao: 'Monte seu currículo, simule direitos trabalhistas e organize suas dívidas.',
    atalhos: [
      { label: 'Currículo PDF', href: '/curriculo' },
      { label: 'Quitação de Dívidas', href: '/dividas' },
      { label: 'Rescisão CLT', href: '/rescisao' },
      { label: 'Juros Compostos', href: '/juros-compostos' },
    ],
  },
];

/**
 * Prioridade padrão nacional para a faixa "Mais usadas hoje".
 * No navegador, um script leve em localStorage pode reordenar conforme o uso local.
 */
export const maisUsadasHoje: MaisUsadaItem[] = [
  {
    id: 'curriculo',
    rota: '/curriculo',
    titulo: 'Gerador de Currículo em PDF',
    dor: 'Monte em modelos prontos para RH e salve em PDF direto pelo celular.',
    href: '/curriculo',
    categoria: 'Trabalho',
    selo: 'Muito usada',
    cta: 'Criar currículo',
  },
  {
    id: 'recibo',
    rota: '/recibo',
    titulo: 'Gerador de Recibo Simples PDF',
    dor: 'Emita recibo de pagamento ou serviço em 1 ou 2 vias na folha A4.',
    href: '/recibo',
    categoria: 'MEI e Autônomos',
    selo: 'Muito usada',
    cta: 'Gerar recibo',
  },
  {
    id: 'rescisao',
    rota: '/rescisao',
    titulo: 'Calcular Rescisão Trabalhista',
    dor: 'Simule saldo de salário, 13º, férias + 1/3, aviso e multa de 40% do FGTS.',
    href: '/rescisao',
    categoria: 'CLT e Direitos',
    selo: 'Em alta',
    cta: 'Simular rescisão',
  },
  {
    id: 'churrasco',
    rota: '/churrasco',
    titulo: 'Calculadora de Churrasco',
    dor: 'Carne, linguiça, bebidas e carvão por pessoa com lista pronta no WhatsApp.',
    href: '/churrasco',
    categoria: 'Dia a Dia',
    selo: 'Clássica',
    cta: 'Calcular churrasco',
  },
];

export const pacotesFluxo: PacoteFluxo[] = [
  {
    id: 'fluxo-fechar-venda',
    selo: 'Fluxo rápido • Vendas',
    titulo: 'Fechar venda',
    descricao: 'Envie o orçamento, gere o recibo ao confirmar e finalize com o código Pix.',
    ctaHref: '/orcamento',
    ctaLabel: 'Começar pelo orçamento',
    etapas: [
      { passo: 1, label: 'Orçamento PDF', href: '/orcamento' },
      { passo: 2, label: 'Recibo PDF', href: '/recibo' },
      { passo: 3, label: 'Pix Copia e Cola', href: '/pix' },
    ],
  },
  {
    id: 'fluxo-calcular-entrega',
    selo: 'Fluxo rápido • Logística',
    titulo: 'Calcular entrega',
    descricao: 'Descubra o volume da carga, simule o frete por km e confira o combustível.',
    ctaHref: '/cubagem',
    ctaLabel: 'Começar pela cubagem',
    etapas: [
      { passo: 1, label: 'Cubagem (m³)', href: '/cubagem' },
      { passo: 2, label: 'Frete e Distância', href: '/frete' },
      { passo: 3, label: 'Álcool ou Gasolina', href: '/combustivel' },
    ],
  },
  {
    id: 'fluxo-planejar-reforma',
    selo: 'Fluxo rápido • Reforma',
    titulo: 'Planejar reforma',
    descricao: 'Orce materiais gerais, estime piso com perda e avalie o consumo de energia.',
    ctaHref: '/obra',
    ctaLabel: 'Começar pela obra',
    etapas: [
      { passo: 1, label: 'Obra Completa', href: '/obra' },
      { passo: 2, label: 'Piso e Argamassa', href: '/piso' },
      { passo: 3, label: 'Conta de Luz', href: '/energia' },
    ],
  },
];

export const tabelasProntas: TabelaProntaLink[] = [
  {
    titulo: 'Tabela de Regras do MEI',
    descricao: 'Resumo prático de limite anual proporcional, checklist mensal do DAS e desenquadramento.',
    href: '/tabelas/regras-mei',
    selo: 'Consulta rápida',
    ferramentaRelacionada: '/mei',
  },
  {
    titulo: 'Fórmulas de Porcentagem',
    descricao: 'Desconto, aumento, variação percentual, regra de 3 e markup com exemplos resolvidos.',
    href: '/tabelas/formulas-porcentagem',
    selo: 'Tabela pronta',
    ferramentaRelacionada: '/porcentagem',
  },
  {
    titulo: 'Checklist de Mudança por Prazo',
    descricao: 'Passo a passo pronto de 30 dias antes até o pós-mudança para imprimir ou consultar.',
    href: '/tabelas/checklist-mudanca',
    selo: 'Guia prático',
    ferramentaRelacionada: '/mudanca',
  },
];

export const jornadasPorRota: Record<string, JornadaItem[]> = {
  '/pdf': [
    { titulo: 'Gerador de QR Code Universal', descricao: 'Crie QR Codes para preços, links, Wi-Fi e contatos.', href: '/qrcode', selo: 'Novo' },
    { titulo: 'Gerador de Recibo PDF', descricao: 'Emita comprovantes de pagamento em 1 ou 2 vias.', href: '/recibo' },
    { titulo: 'Gerador de Orçamento PDF', descricao: 'Monte propostas com itens e total prontos.', href: '/orcamento' },
  ],
  '/qrcode': [
    { titulo: 'Gerador de PDF Universal', descricao: 'Monte placas, tabelas de preços e comunicados em A4.', href: '/pdf', selo: 'Novo' },
    { titulo: 'QR Code Pix', descricao: 'Gere Pix Copia e Cola e placa A4 com valor fixo.', href: '/pix' },
    { titulo: 'Preço de Venda e Taxas', descricao: 'Calcule margem e taxas de maquininha antes de precificar.', href: '/preco' },
  ],
  '/preco': [
    { titulo: 'Ponto de Equilíbrio', descricao: 'Descubra quantas vendas precisa fazer para cobrir os custos fixos.', href: '/equilibrio', selo: 'Próximo passo' },
    { titulo: 'Gerador de Recibo PDF', descricao: 'Emita o comprovante de pagamento em 1 ou 2 vias.', href: '/recibo' },
    { titulo: 'Simulador de Promoção', descricao: 'Teste descontos progressivos antes de anunciar.', href: '/promocao' },
  ],
  '/curriculo': [
    { titulo: 'Hora Extra e 13º', descricao: 'Confira seu valor de hora trabalhada e adicionais.', href: '/hora-extra', selo: 'Próximo passo' },
    { titulo: 'Calculadora de Férias', descricao: 'Simule férias de 20 ou 30 dias com 1/3 e abono.', href: '/ferias' },
    { titulo: 'Rescisão Trabalhista', descricao: 'Estime as verbas principais em uma troca de emprego.', href: '/rescisao' },
  ],
  '/rescisao': [
    { titulo: 'Gerador de Currículo PDF', descricao: 'Atualize seu currículo para a próxima oportunidade.', href: '/curriculo', selo: 'Próximo passo' },
    { titulo: 'Calculadora de Férias', descricao: 'Confira o detalhe das férias e do abono pecuniário.', href: '/ferias' },
    { titulo: 'Quitação de Dívidas', descricao: 'Organize prioridades se for usar parte do acerto.', href: '/dividas' },
  ],
  '/ferias': [
    { titulo: 'Hora Extra e 13º', descricao: 'Veja o impacto das horas extras e do 13º bruto.', href: '/hora-extra' },
    { titulo: 'Rescisão Trabalhista', descricao: 'Simule verbas rescisórias completas.', href: '/rescisao' },
    { titulo: 'Juros Compostos', descricao: 'Projete quanto rende guardar parte do valor recebido.', href: '/juros-compostos' },
  ],
  '/hora-extra': [
    { titulo: 'Calculadora de 13º Salário', descricao: 'Simule 1ª e 2ª parcelas com estimativa de descontos.', href: '/decimo-terceiro', selo: 'Novo' },
    { titulo: 'Calculadora de Férias', descricao: 'Calcule férias de 20/30 dias com 1/3 constitucional.', href: '/ferias' },
    { titulo: 'Rescisão Trabalhista', descricao: 'Simule saldo de salário, aviso e FGTS estimado.', href: '/rescisao' },
  ],
  '/decimo-terceiro': [
    { titulo: 'Hora Extra e 13º', descricao: 'Confira quanto vale cada hora extra de 50% e 100%.', href: '/hora-extra', selo: 'Complementar' },
    { titulo: 'Calculadora de Férias', descricao: 'Simule férias de 20/30 dias com 1/3 e abono.', href: '/ferias' },
    { titulo: 'Quitação de Dívidas', descricao: 'Planeje como usar o 13º para eliminar juros altos.', href: '/dividas' },
  ],
  '/taxas-marketplace': [
    { titulo: 'Preço de Venda e Taxas', descricao: 'Descubra o preço ideal a partir do custo e da margem.', href: '/preco', selo: 'Próximo passo' },
    { titulo: 'Calculadora MEI', descricao: 'Acompanhe seu limite anual e reserva do DAS.', href: '/mei' },
    { titulo: 'Gerador de Pix', descricao: 'Receba sem taxas usando Pix Copia e Cola ou QR Code.', href: '/pix' },
  ],
  '/tinta': [
    { titulo: 'Tinta, Rodapé e Medidas', descricao: 'Estime rodapé linear e converta cm, m, m² e m³.', href: '/medidas-obra', selo: 'Complementar' },
    { titulo: 'Piso e Argamassa', descricao: 'Calcule caixas, perda %, argamassa e rejunte.', href: '/piso' },
    { titulo: 'Obra Completa', descricao: 'Monte a planilha geral de 9 etapas em PDF.', href: '/obra' },
  ],
  '/orcamento': [
    { titulo: 'Gerador de Recibo PDF', descricao: 'Emita o recibo assim que o cliente aprovar e pagar.', href: '/recibo', selo: 'Fechar venda' },
    { titulo: 'Gerador de Pix', descricao: 'Crie o Pix Copia e Cola e QR Code com valor fixo.', href: '/pix' },
    { titulo: 'Contrato Simples', descricao: 'Formalize prazo e escopo do serviço.', href: '/contrato' },
  ],
  '/recibo': [
    { titulo: 'Gerador de Pix', descricao: 'Gere o QR Code e Copia e Cola para receber na hora.', href: '/pix', selo: 'Receber agora' },
    { titulo: 'Calculadora MEI', descricao: 'Acompanhe o faturamento mensal e o limite anual.', href: '/mei' },
    { titulo: 'Orçamento PDF', descricao: 'Prepare a próxima proposta comercial em minutos.', href: '/orcamento' },
  ],
  '/pix': [
    { titulo: 'Gerador de Recibo PDF', descricao: 'Entregue o comprovante após confirmar o pagamento.', href: '/recibo', selo: 'Próximo passo' },
    { titulo: 'Preço de Venda e Taxas', descricao: 'Compare Pix com débito e crédito parcelado.', href: '/preco' },
    { titulo: 'Orçamento PDF', descricao: 'Monte propostas com itens e total prontos.', href: '/orcamento' },
  ],
  '/mei': [
    { titulo: 'Tabela de Regras do MEI', descricao: 'Resumo prático de limite proporcional e checklist mensal.', href: '/tabelas/regras-mei', selo: 'Tabela pronta' },
    { titulo: 'Preço de Venda e Taxas', descricao: 'Defina margem e taxa da maquininha sem prejuízo.', href: '/preco' },
    { titulo: 'Gerador de Recibo PDF', descricao: 'Emita recibos simples para clientes.', href: '/recibo' },
  ],
  '/equilibrio': [
    { titulo: 'Preço de Venda e Taxas', descricao: 'Ajuste sua margem líquida depois das taxas.', href: '/preco' },
    { titulo: 'Simulador de Promoção', descricao: 'Veja se o desconto ainda mantém lucro positivo.', href: '/promocao' },
    { titulo: 'Calculadora MEI', descricao: 'Monitore o limite anual e a reserva do DAS.', href: '/mei' },
  ],
  '/promocao': [
    { titulo: 'Preço de Venda e Taxas', descricao: 'Recalcule o preço cheio considerando taxas.', href: '/preco' },
    { titulo: 'Ponto de Equilíbrio', descricao: 'Descubra o volume mínimo para empatar.', href: '/equilibrio' },
    { titulo: 'Fórmulas de Porcentagem', descricao: 'Tabela rápida de descontos e aumentos.', href: '/tabelas/formulas-porcentagem' },
  ],
  '/atacado': [
    { titulo: 'Lista de Mercado', descricao: 'Monte o carrinho com soma em tempo real.', href: '/lista-mercado' },
    { titulo: 'Fórmulas de Porcentagem', descricao: 'Confira descontos e comparações por kg/L.', href: '/tabelas/formulas-porcentagem' },
    { titulo: 'À Vista vs. Parcelado', descricao: 'Compare desconto à vista antes de pagar.', href: '/avista' },
  ],
  '/contrato': [
    { titulo: 'Orçamento PDF', descricao: 'Anexe a lista detalhada de valores e itens.', href: '/orcamento' },
    { titulo: 'Gerador de Recibo PDF', descricao: 'Emita os recibos a cada pagamento recebido.', href: '/recibo' },
    { titulo: 'Contador de Dias e Prazos', descricao: 'Some dias corridos para definir vencimentos.', href: '/dias' },
  ],
  '/cubagem': [
    { titulo: 'Frete e Distância', descricao: 'Simule o valor por km e envie a rota no WhatsApp.', href: '/frete', selo: 'Calcular entrega' },
    { titulo: 'Álcool ou Gasolina', descricao: 'Confira o custo estimado de combustível.', href: '/combustivel' },
    { titulo: 'Checklist de Mudança', descricao: 'Organize caixas e tarefas por cômodo.', href: '/mudanca' },
  ],
  '/frete': [
    { titulo: 'Cubagem (m³)', descricao: 'Descubra o peso cubado e o porte de veículo ideal.', href: '/cubagem', selo: 'Próximo passo' },
    { titulo: 'Álcool ou Gasolina', descricao: 'Compare o combustível mais econômico na rota.', href: '/combustivel' },
    { titulo: 'Gerador de Recibo PDF', descricao: 'Emita o comprovante ao concluir o transporte.', href: '/recibo' },
  ],
  '/combustivel': [
    { titulo: 'Custo do Carro por Km', descricao: 'Some IPVA, seguro, manutenção e combustível.', href: '/custo-carro', selo: 'Próximo passo' },
    { titulo: 'Frete e Distância', descricao: 'Simule tarifas e envie orçamentos no WhatsApp.', href: '/frete' },
    { titulo: 'Cubagem (m³)', descricao: 'Estime volume e peso cubado da carga.', href: '/cubagem' },
  ],
  '/mudanca': [
    { titulo: 'Checklist por Prazo', descricao: 'Tabela pronta de 30 dias antes até o pós-mudança.', href: '/tabelas/checklist-mudanca', selo: 'Tabela pronta' },
    { titulo: 'Cubagem (m³)', descricao: 'Calcule o volume dos móveis para escolher o veículo.', href: '/cubagem' },
    { titulo: 'Frete e Distância', descricao: 'Simule o custo do carreto ou caminhão.', href: '/frete' },
  ],
  '/obra': [
    { titulo: 'Piso e Argamassa', descricao: 'Detalhe peças, caixas, argamassa e rejunte.', href: '/piso', selo: 'Próximo passo' },
    { titulo: 'Tinta e Rodapé', descricao: 'Estime litros de tinta e metragem de rodapé.', href: '/medidas-obra' },
    { titulo: "Caixa d'Água", descricao: 'Calcule a capacidade recomendada por moradores.', href: '/caixa-dagua' },
  ],
  '/piso': [
    { titulo: 'Obra Completa', descricao: 'Monte a planilha geral de custos da reforma.', href: '/obra' },
    { titulo: 'Tinta e Rodapé', descricao: 'Complete o acabamento de paredes e rodapés.', href: '/medidas-obra' },
    { titulo: 'Orçamento PDF', descricao: 'Envie a proposta pronta se for prestador de serviço.', href: '/orcamento' },
  ],
  '/medidas-obra': [
    { titulo: 'Piso e Argamassa', descricao: 'Calcule pisos e rejunte com margem de perda.', href: '/piso' },
    { titulo: 'Obra Completa', descricao: 'Consolide todos os materiais em uma planilha.', href: '/obra' },
    { titulo: 'Fórmulas de Porcentagem', descricao: 'Revise perdas e acréscimos percentuais.', href: '/tabelas/formulas-porcentagem' },
  ],
  '/caixa-dagua': [
    { titulo: 'Obra Completa', descricao: 'Estime os demais materiais da construção.', href: '/obra' },
    { titulo: 'Conta de Luz (kWh)', descricao: 'Calcule gasto de bomba, chuveiro e aparelhos.', href: '/energia' },
    { titulo: 'Piso e Argamassa', descricao: 'Planeje revestimentos de banheiro e área de serviço.', href: '/piso' },
  ],
  '/energia': [
    { titulo: 'Quitação de Dívidas', descricao: 'Reduza gastos fixos e organize contas em aberto.', href: '/dividas' },
    { titulo: 'Aluguel vs. Financiamento', descricao: 'Compare custos mensais de moradia.', href: '/moradia' },
    { titulo: 'Obra Completa', descricao: 'Planeje melhorias na casa com orçamento claro.', href: '/obra' },
  ],
  '/churrasco': [
    { titulo: 'Divisor de Conta', descricao: 'Divida o total igualmente entre os convidados.', href: '/divisor', selo: 'Próximo passo' },
    { titulo: 'Lista de Mercado', descricao: 'Acompanhe os preços enquanto coloca no carrinho.', href: '/lista-mercado' },
    { titulo: 'Gerador de Pix', descricao: 'Crie o Pix para receber o rateio sem confusão.', href: '/pix' },
  ],
  '/divisor': [
    { titulo: 'Gerador de Pix', descricao: 'Envie o Pix Copia e Cola do rateio no grupo.', href: '/pix', selo: 'Receber rateio' },
    { titulo: 'Calculadora de Churrasco', descricao: 'Planeje carnes e bebidas do próximo encontro.', href: '/churrasco' },
    { titulo: 'Porcentagem e Regra de 3', descricao: 'Confira gorjetas e descontos rápidos.', href: '/porcentagem' },
  ],
  '/lista-mercado': [
    { titulo: 'Comparador de Atacado', descricao: 'Descubra qual embalagem sai mais barata.', href: '/atacado', selo: 'Economizar mais' },
    { titulo: 'Calculadora de Churrasco', descricao: 'Monte a lista completa para festas.', href: '/churrasco' },
    { titulo: 'À Vista vs. Parcelado', descricao: 'Veja se o desconto no débito/Pix compensa.', href: '/avista' },
  ],
  '/porcentagem': [
    { titulo: 'Fórmulas de Porcentagem', descricao: 'Tabela pronta com fórmulas e exemplos resolvidos.', href: '/tabelas/formulas-porcentagem', selo: 'Tabela pronta' },
    { titulo: 'Preço de Venda e Taxas', descricao: 'Aplique margem e taxas sobre o preço final.', href: '/preco' },
    { titulo: 'À Vista vs. Parcelado', descricao: 'Descubra o desconto real de pagar à vista.', href: '/avista' },
  ],
  '/avista': [
    { titulo: 'Simulador de Financiamento', descricao: 'Simule parcelas fixas pela Tabela Price.', href: '/financiamento' },
    { titulo: 'Juros Compostos', descricao: 'Veja quanto rende aplicar o valor à vista.', href: '/juros-compostos' },
    { titulo: 'Quitação de Dívidas', descricao: 'Compare ordem de pagamento para sair dos juros.', href: '/dividas' },
  ],
  '/dividas': [
    { titulo: 'Juros Compostos', descricao: 'Planeje sua reserva depois de zerar os juros.', href: '/juros-compostos', selo: 'Próximo passo' },
    { titulo: 'À Vista vs. Parcelado', descricao: 'Avalie descontos de negociação à vista.', href: '/avista' },
    { titulo: 'Conta de Luz (kWh)', descricao: 'Descubra onde economizar na casa todo mês.', href: '/energia' },
  ],
  '/moradia': [
    { titulo: 'Simulador de Financiamento', descricao: 'Calcule parcelas fixas pela Tabela Price.', href: '/financiamento' },
    { titulo: 'Juros Compostos', descricao: 'Projete quanto rende juntar a entrada.', href: '/juros-compostos' },
    { titulo: 'Obra Completa', descricao: 'Planeje reforma ou construção no imóvel.', href: '/obra' },
  ],
  '/financiamento': [
    { titulo: 'Aluguel vs. Financiamento', descricao: 'Compare o custo mensal entre alugar e financiar.', href: '/moradia' },
    { titulo: 'À Vista vs. Parcelado', descricao: 'Analise se vale dar mais entrada ou parcelar.', href: '/avista' },
    { titulo: 'Juros Compostos', descricao: 'Simule a formação da entrada ao longo do tempo.', href: '/juros-compostos' },
  ],
  '/juros-compostos': [
    { titulo: 'Quitação de Dívidas', descricao: 'Priorize pagar juros altos antes de investir.', href: '/dividas' },
    { titulo: 'À Vista vs. Parcelado', descricao: 'Compare rendimento vs. desconto à vista.', href: '/avista' },
    { titulo: 'Simulador de Financiamento', descricao: 'Veja o impacto dos juros em parcelas longas.', href: '/financiamento' },
  ],
  '/custo-carro': [
    { titulo: 'Álcool ou Gasolina', descricao: 'Compare o combustível mais vantajoso no posto.', href: '/combustivel', selo: 'Próximo passo' },
    { titulo: 'Frete e Distância', descricao: 'Calcule o valor da corrida com margem real.', href: '/frete' },
    { titulo: 'À Vista vs. Parcelado', descricao: 'Avalie revisão ou seguro à vista vs. parcelado.', href: '/avista' },
  ],
  '/dias': [
    { titulo: 'Contrato Simples', descricao: 'Use a data final calculada no seu contrato.', href: '/contrato' },
    { titulo: 'Calculadora de Férias', descricao: 'Planeje o período de descanso e abono.', href: '/ferias' },
    { titulo: 'Checklist de Mudança', descricao: 'Organize tarefas com contagem regressiva.', href: '/mudanca' },
  ],
  '/imc': [
    { titulo: 'Lista de Mercado', descricao: 'Planeje compras do mês com controle de gasto.', href: '/lista-mercado' },
    { titulo: 'Porcentagem e Regra de 3', descricao: 'Ajuste receitas e porções proporcionalmente.', href: '/porcentagem' },
    { titulo: 'Contador de Dias', descricao: 'Acompanhe metas e prazos no calendário.', href: '/dias' },
  ],
  '/rodovias': [
    { titulo: 'Frete e Distância', descricao: 'Simule distância e valor da entrega.', href: '/frete', selo: 'Próximo passo' },
    { titulo: 'Álcool ou Gasolina', descricao: 'Compare o custo de viagem antes de abastecer.', href: '/combustivel' },
    { titulo: 'Telefones e Serviços Úteis', descricao: 'Consulte números de emergência (190, 192, 193, 199).', href: '/servicos' },
  ],
};

export const jornadaPadrao: JornadaItem[] = [
  { titulo: 'Central de Calculadoras', descricao: 'Explore todas as 41 ferramentas gratuitas.', href: '/calculadoras' },
  { titulo: 'Gerador de Recibo PDF', descricao: 'Emita comprovantes em 1 ou 2 vias no navegador.', href: '/recibo' },
  { titulo: 'Fórmulas de Porcentagem', descricao: 'Tabela pronta para consultas rápidas.', href: '/tabelas/formulas-porcentagem' },
];

export function getJornadaPorRota(pathname: string): JornadaItem[] {
  const rota = pathname.split('?')[0].split('#')[0].replace(/\/+$/, '') || '/';
  return jornadasPorRota[rota] ?? jornadaPadrao;
}
