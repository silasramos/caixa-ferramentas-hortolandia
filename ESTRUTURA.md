# ESTRUTURA E PROGRESSO

> Atualizado pelo AGY. `[ ]` = pendente, `[x]` = pronto (congelado).
> No AGY, cada bloco abaixo pode ser executado de uma vez.

## Fase 0 — Base e Briefing
- [x] Projeto criado (Astro, Git)
- [x] Executar `SETUP.md` completo (pacotes, estrutura, layout, header, footer, `site.ts`, build e primeiro commit)
- [x] Entrevista concluída e `BRIEFING.md` confirmado
- [x] Identidade visual aplicada (cores, fontes, favicon e `site.ts` — marca `Guia da RMC`)
- [x] Base de dados regional criada em `src/data/cidades/` (`hortolandia.ts` com 81 bairros, `campinas.ts` com 93 bairros, `sumare.ts` com 60 bairros, `outras-cidades.ts`) com coordenadas `lat`/`lng` por bairro em ordem alfabética + helper Haversine em `src/utils/distancia.ts`

## Fase 1 — Componentes-base (executar em bloco)
- [x] `ToolCard.astro` (cards grandes com dor resolvida e selo gratuito)
- [x] `AdSlot.astro` (espaço reservado para AdSense/afiliados, com variante `topo`; removido o 2º banner entre subtítulo e ferramenta em `/obra`, `/curriculo`, `/churrasco`, `/frete` e `/calculadoras`)
- [x] `InboundBanner.astro` e `BotaoWhatsApp.astro` (captação receptiva para `/anuncie`)
- [x] `DestaquesLocais.astro` (Churrasco, Obra, Frete + CTA `/anuncie`), `ToolShell.astro`, `CompartilharWhatsApp.astro`, `ToolFaq.astro` e `FreteCalculadora.astro`

## Fase 2 — Home e ferramentas principais
- [x] `index.astro` (Home do `Guia da RMC` com seletor de cidades Campinas/Hortolândia/Sumaré, ferramentas e 1 slot discreto no topo)
- [x] Textos regionais do cabeçalho/rodapé (`Layout.astro`) e da Home (`index.astro`) atualizados para RMC (Campinas, Hortolândia e Sumaré)
- [x] Busca instantânea em JS puro na Home (`index.astro`) + hero compacto no mobile para subir busca e cards de cidades, ocultando seções sem correspondência
- [x] `curriculo.astro` e `frete.astro` (integrado com `FreteCalculadora.astro`, seleção Cidade + Bairro na RMC e `src/utils/distancia.ts`)
- [x] `churrasco.astro`, `obra.astro` e `anuncie.astro`
- [x] `anuncie.astro` atualizado com duas opções de anúncio passivo (`Destaque por Cidade` e `Destaque Regional`), tipografia padronizada sem rotas técnicas e `hideTopAd={true}` via `Layout.astro`

## Fase 3 — Páginas de apoio
- [x] `404.astro` e navegação final sincronizada em `src/data/site.ts`
- [x] `calculadoras.astro`, `combustivel.astro` e `porcentagem.astro` (Central de Calculadoras + rotas SEO dedicadas com aviso de estimativa, atalhos RMC e link para `/anuncie`)
- [x] `[cidade]/index.astro` (`/campinas`, `/hortolandia` e `/sumare` via `getStaticPaths`, incluindo bloco `Telefones e Serviços Úteis` com `tel:` e marca unificada `Guia da RMC`)
- [x] `[cidade]/frete.astro` (`/campinas/frete`, `/hortolandia/frete` e `/sumare/frete` integrados com `FreteCalculadora.astro`, bairros locais + destinos da RMC)
- [x] `sobre.astro`, `faq.astro`, `privacidade.astro` e `termos.astro` (rodapé institucional, FAQ geral e AdSense)
- [x] `recibo.astro` (Gerador de Recibo de Pagamento e Prestação de Serviço 100% client-side, 1 ou 2 vias, PDF/impressão, aviso não-fiscal, `/recibo` no `sitemap.xml`, card discreto na Home, link no rodapé e aviso de busca vazia oculto por padrão)
- [x] `mudanca.astro` (Checklist de Mudança salvo no `localStorage` + Estimador de caixas, fita e plástico bolha por cômodo, botão para `/frete`, `/mudanca` no `sitemap.xml`, cards na Home e em `/calculadoras`)
- [x] `rescisao.astro` e `energia.astro` (Calculadoras de Rescisão CLT estimada e Consumo/Conta de Luz por Aparelho, adicionadas em `public/sitemap.xml` e com links em `/calculadoras`)
- [x] `preco.astro` e `custo-carro.astro` (Calculadoras de Preço de Venda/Markup/Maquininha e Custo do Carro por Km, adicionadas em `public/sitemap.xml` e com links em `/calculadoras`)
- [x] `orcamento.astro` e `contrato.astro` (Gerador de Orçamento Simples PDF/WhatsApp e Gerador de Contrato Simples com aviso jurídico, adicionados em `public/sitemap.xml` e com links em `/calculadoras`)
- [x] `mei.astro` e `ferias.astro` (Calculadora MEI/Limite Anual editável e Calculadora de Férias/Abono 10 dias + 13º, adicionadas em `public/sitemap.xml` e com links em `/calculadoras`)
- [x] `piso.astro` e `cubagem.astro` (Calculadora de Piso/Azulejo/Argamassa e Calculadora de Peso Cubado/Volume m³ com link para `/frete`, adicionadas em `public/sitemap.xml` e com links em `/obra` e `/calculadoras`)
- [x] `caixa-dagua.astro` e `medidas-obra.astro` (Calculadora de Caixa d'Água e Conversor/Estimador de Tinta e Rodapé, adicionadas em `public/sitemap.xml` e com links em `/obra` e `/calculadoras`)
- [x] `atacado.astro`, `promocao.astro` e `equilibrio.astro` (Comparador de Embalagens/Atacado, Simulador de Desconto Progressivo/"Leve X Pague Y" e Ponto de Equilíbrio, adicionadas em `public/sitemap.xml` e com links em `/calculadoras`)
- [x] `avista.astro`, `dividas.astro` e `moradia.astro` (À Vista vs. Parcelado, Planejador de Quitação de Dívidas Bola de Neve/Avalanche e Aluguel vs. Financiamento, adicionadas em `public/sitemap.xml` e com links em `/calculadoras`)
- [x] `servicos.astro` e `rodovias.astro` (Guia de Telefones/Serviços Úteis da RMC com filtro por cidade e Guia de Rodovias SP-330/SP-348/SP-101/SP-065/SP-075, adicionadas em `public/sitemap.xml` e no rodapé de `Layout.astro`)
- [x] `pix.astro`, `divisor.astro`, `lista-mercado.astro` e `dias.astro` (Gerador Pix BR Code CRC16, Divisor de Conta com Gorjeta, Lista de Mercado no `localStorage` e Contador de Dias/Prazos, adicionadas em `public/sitemap.xml` e com links em `/calculadoras`)
- [x] Organização final: catálogo completo por 5 categorias + busca instantânea em `calculadoras.astro`, Home limpa com 3 cidades + 6 cards principais + CTA `"Ver todas as ferramentas"` (`/calculadoras`), e auditoria de 45 URLs no `sitemap.xml`, zero links quebrados e zero `TODO` visível
- [x] Limpeza final da Home (`index.astro`): removidos os cards duplicados de Recibo e Mudança de `#secao-como-funciona` e reforçado `hidden` + `display: none` no aviso de busca vazia até o usuário digitar
- [x] Refatoração de layout: menu/header agrupado (`Cidades`, `Ferramentas` por categoria, `Institucional`) em `Layout.astro`, Home em 4 grupos temáticos com até 3 cards por grupo e link para categoria em `index.astro`, chips com contagem por grupo em `calculadoras.astro` e padronização de anúncios (`ToolShell.astro`: 1 topo + 1 bloco no rodapé da ferramenta)
- [x] Unificação visual de `/calculadoras` com o restante do portal: uso dos mesmos `ToolCard`s e largura (`max-w-5xl` padrão em `ToolShell.astro` e `calculadoras.astro`), remoção do bloco antigo de 14 abas repetidas e criação das 4 páginas próprias restantes (`hora-extra.astro`, `financiamento.astro`, `juros-compostos.astro` e `imc.astro`, totalizando 36 ferramentas e 49 URLs no `sitemap.xml`)
- [x] Atualização de `servicos.astro`: preenchidos todos os números oficiais e WhatsApps clicáveis da RMC, Campinas, Hortolândia e Sumaré (removendo placeholders), adicionada busca rápida por serviço/número com filtro por cidade, atualizado FAQ e removido bloco de publicidade extra no fim da página
- [x] Espelhados os números oficiais confirmados em `src/data/cidades/` (`campinas.ts`, `hortolandia.ts` e `sumare.ts`) e `[cidade]/index.astro`, removendo todos os `TODO`s de telefone e avisos pendentes das páginas das cidades
- [x] Correção rápida em `servicos.astro`: banner comercial final atualizado para Campinas, Hortolândia e Sumaré ("da região") e garantido aviso de busca vazia oculto no carregamento inicial
- [x] Revisão geral de acabamento final (RMC): padronização regional para `Guia da RMC` e Campinas, Hortolândia e Sumaré em `site.ts`, `InboundBanner.astro`, `CompartilharWhatsApp.astro`, `obra.astro`, `404.astro`, `privacidade.astro` e `termos.astro`; revisão tipográfica de `/anuncie` (sem `AdSlot` de topo); buscas de Home, `/calculadoras` e `/servicos` reforçadas com estado oculto inicial; e remoção do `AdSlot` duplicado de rodapé em `ToolShell.astro` (máximo 1 banner de publicidade por página, zero links quebrados e 49 URLs conferidas em `sitemap.xml`)
- [x] Etapa de monetização contextual: variante nativa/compacta (`nativo` / `pos-resultado`) em `AdSlot.astro`; bloco pós-resultado nas ferramentas principais (`/frete`, `/obra`, `/curriculo`, `/churrasco`, `/recibo`, `/mudanca` e `/calculadoras`) mantendo topo + pós-resultado + Destaques da Região; faixa discreta `"Espaço para Parceiro da RMC"` na Home (`index.astro`); e página `/anuncie` atualizada com os 3 formatos (`Banner de Topo`, `Destaque Pós-Resultado` e `Card nos Destaques da Região`) mantendo `hideTopAd={true}`
- [x] Arquitetura de banners individuais por rota: criado `src/data/banners.ts` com 44 rotas mapeadas (`label`, `titulo`, `descricao`, `cta`, `href`, `ativo`) e fallback global, integrado no `Layout.astro` via `getBannerTopo(currentPath)` e `AdSlot.astro` (topo discreto e responsivo no mobile, mantendo `hideTopAd={true}` em `/anuncie`)
- [x] Política de Anúncios publicada em `/anuncie` (`#politica-de-anuncios` em `src/pages/anuncie.astro`) com as regras de restrição, rotulagem como `Publicidade` e reserva de recusa/retirada com aviso ao anunciante
- [x] QR Code Pix com download PNG e impressão/PDF em `src/pages/pix.astro` via gerador próprio 100% client-side em `src/utils/qrcode.ts` (sem dependências externas)
- [x] Ajuste de layout em `src/pages/[cidade]/index.astro` (`/campinas`, `/hortolandia` e `/sumare`): largura ampliada (`largura="larga"` + `max-w-6xl`), `Principais rodovias e referências` (com Prefeitura, Defesa Civil e atalho `/servicos`) logo abaixo do título e `Bairros e regiões atendidas` em largura total antes dos Destaques/rodapé
- [x] Padronização AdSense em `src/components/AdSlot.astro`, `src/data/banners.ts` e `src/pages/anuncie.astro`: medidas oficiais (`728×90`/`970×90` no topo desktop, `320×50`/`320×100` no mobile, `300×250`/`336×280` e blocos responsivos `min-h-[120px]+` internos), suporte opcional a `adsenseSlot`, `htmlCode` e imagem direta mantendo `banners.ts` compatível
- [x] Refatoração para monetização passiva centralizada: criado `src/data/ofertasRmc.ts` (5 categorias, `tipo: 'produto_proprio' | 'afiliado'` e suporte opcional a `adsenseSlot`); atualizados `AdSlot.astro`, `Layout.astro`, `InboundBanner.astro` e fallback de `DestaquesLocais.astro` (preservando os dados locais de Campinas, Hortolândia e Sumaré em `[cidade]`); removidos links `/anuncie` inline em `combustivel.astro` e `porcentagem.astro` e removida a prop não utilizada `adId` de `ToolShell.astro` e das 35 páginas
- [x] Rebranding para **Caixa Brasil** (escopo nacional): atualizados `site.ts`, `ofertasRmc.ts` (mantido por compatibilidade com **Guia dos Descontos** em `https://guiadosdescontos.com.br/` e **Aurora PDV MEI**), `banners.ts`, `Layout.astro` (removidos links regionais do menu/rodapé), componentes compartilhados, páginas institucionais, `index.astro` (removida seção regional de cidades), `calculadoras.astro`, `servicos.astro`, `frete.astro`, `combustivel.astro`, `porcentagem.astro` e limpos residuais em `atacado.astro`, `custo-carro.astro`, `energia.astro`, `mudanca.astro`, `obra.astro`, `pix.astro` e `rodovias.astro` (preservando rotas `[cidade]` e `src/data/cidades/*`)
- [x] Experiência nacional na Home, jornadas internas, tabelas prontas e SEO: criados `src/data/homeConfig.ts`, `src/components/ProximosPassos.astro` (integrado no `ToolShell.astro`) e 3 páginas em `src/pages/tabelas/` (`regras-mei.astro`, `formulas-porcentagem.astro`, `checklist-mudanca.astro`) com retorno mútuo e inclusão em `public/sitemap.xml` (52 URLs); adicionadas na Home as faixas `Atalhos por perfil`, `Mais usadas hoje` (reordenação opcional via `localStorage`) e `Pacotes prontos em sequência`; aprimorados `ToolFaq.astro` (exemplos práticos), `CompartilharWhatsApp.astro` (resumo dinâmico via `resultadoId` + ponte contextual ao Guia dos Descontos) e títulos/H1s de `rescisao`, `recibo`, `preco` e `churrasco`
- [x] Criadas 2 novas ferramentas universais 100% client-side: `src/pages/pdf.astro` (Gerador de PDF Universal A4/A5 com modelos rápidos, blocos dinâmicos reordenáveis, tabelas, checklists, assinaturas e prévia ao vivo) e `src/pages/qrcode.astro` (Gerador de QR Code Universal para texto/preço, URL, WhatsApp, telefone, e-mail, SMS, endereço/mapa, Wi-Fi e vCard com exportação PNG/PDF), integradas em `Layout.astro`, `calculadoras.astro`, `ofertasRmc.ts`, `banners.ts`, `homeConfig.ts` e `public/sitemap.xml`
- [x] Seção de Guias Práticos e Metodologia: criados `src/content.config.ts`, 6 artigos completos em `src/content/guias/*.md` (>= 1.500 palavras cada), `src/data/guias.ts` (metadados, tabelas, FAQs e links bidirecionais), `src/components/GuiaArtigo.astro`, `src/components/GuiasRelacionados.astro` (integrado em `ToolShell.astro`), `src/pages/guias/index.astro`, `src/pages/guias/[slug].astro` e `src/pages/sobre-metodologia.astro`, com 3 cards compactos em destaque na Home, links no menu/rodapé (`Layout.astro`) e atualização de `ofertasRmc.ts`, `banners.ts` e `public/sitemap.xml`
- [x] Expansão e limpeza: criadas `/decimo-terceiro`, `/taxas-marketplace` e `/tinta` com JSON-LD (`WebApplication` + `FAQPage`), integradas ao menu, `/calculadoras`, `ofertasRmc.ts`, `banners.ts`, `homeConfig.ts`, `guias.ts` e `sitemap.xml`, e removidas referências visíveis restantes a `Guia da RMC`/`RMC` em `[cidade]/index.astro`, `[cidade]/frete.astro`, `rodovias.astro`, `contrato.astro` e `recibo.astro`

## Fase 4 — Qualidade e SEO (executar em bloco)
- [x] SEO: title/description/H1 únicos validados nas 20 páginas, JSON-LD `WebSite` na Home (`Guia da RMC`), `robots.txt`, `sitemap.xml`, `og-image.jpg` atualizado e links das 3 cidades + FAQ no rodapé
- [x] Melhoria de SEO e meta tags: `site` configurado em `astro.config.mjs`, `<head>` reforçado em `Layout.astro` (`canonical` via `Astro.url`, `robots`, `theme-color`, `og:*`, `twitter:*` e prop `schema` dinâmico); revisão de `<title>` (45–56 chars) e `description` (138–150 chars) nas 13 principais páginas; JSON-LD `WebSite` + `Organization` na Home e `WebApplication` em `/frete`, `/obra`, `/curriculo`, `/churrasco`, `/recibo` e `/mudanca`; conferidos `public/robots.txt` e `public/sitemap.xml` (49 URLs, `/anuncie` indexável)
- [x] Acessibilidade (teclado, contraste, alt), FAQs locais e revisão final (zero `TODO` visível, links WhatsApp/e-mail/externos e layout 360px sem rolagem horizontal)

## Fase 5 — Publicação (somente quando o usuário pedir)
- [x] Repositório no GitHub
- [x] Criar `wrangler.jsonc` para deploy no Cloudflare
- [x] Deploy no Cloudflare (`https://baseutil.com.br/` — URL anterior: `workers.dev`)
- [ ] Domínio próprio (opcional) + teste final em celular real

## Pendências de conteúdo
- [x] Criar `public/og-image.jpg` (1200x630)
- [x] Preencher WhatsApp comercial e e-mail em `BRIEFING.md` (e `src/data/site.ts`)
- [x] Confirmar números locais oficiais (Guarda Municipal, Defesa Civil, Prefeitura/Ouvidoria, Saneamento e Poupatempo) em `src/data/cidades/`