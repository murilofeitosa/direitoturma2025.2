---
name: Direito · Turma 2025.2
description: Vade Mecum da turma — contagem até a formatura, horário e calendário em uma página de consulta rápida.
colors:
  papel: "#f8f8f6"
  papel-2: "#eeeeea"
  tinta: "#17171b"
  tinta-2: "#54545c"
  fio: "#d6d6cf"
  fio-forte: "#17171b"
  rubrica: "#b3191f"
  aba-hoje: "#c0242b"
  aba-horario: "#2650a6"
  aba-calendario: "#1f7a4a"
  aba-curso: "#b07514"
  aba-txt: "#ffffff"
  aba-curso-txt: "#1c1404"
  ok: "#1f7a4a"
  c-pedagogico: "#276f33"
  c-aula-magna: "#7d3fb3"
  c-jornada: "#965a0d"
  c-prova: "#2650a6"
  c-conejur: "#127b93"
  c-simulado: "#c4520f"
  c-feriado: "#c0242b"
  c-reposicao: "#b8337c"
  c-finais: "#5b5b66"
  c-evento: "#736640"
typography:
  display:
    fontFamily: "Source Serif 4, Iowan Old Style, Georgia, serif"
    fontSize: "clamp(4rem, 17vw, 6rem)"
    fontWeight: 700
    lineHeight: 0.9
    letterSpacing: "-0.035em"
    fontFeature: "lnum, tnum"
  headline:
    fontFamily: "Source Serif 4, Iowan Old Style, Georgia, serif"
    fontSize: "1.75rem"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.015em"
  title:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.1em"
  body:
    fontFamily: "Source Serif 4, Iowan Old Style, Georgia, serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
  note:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.45
  label:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "0.04em"
  stamp:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "0.625rem"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "0.06em"
rounded:
  hairline: "1px"
  stamp: "2px"
  box: "4px"
  tab: "6px"
spacing:
  gutter: "1.25rem"
  gutter-desktop: "2.5rem"
  titulo: "2.75rem"
  capitulo: "2.25rem"
  artigo: "0.9rem"
  linha: "0.65rem"
  larg: "46rem"
components:
  aba-mobile:
    textColor: "{colors.tinta-2}"
    typography: "{typography.label}"
    padding: "0.7rem 0.25rem 0.6rem"
  aba-mobile-ativa:
    backgroundColor: "{colors.aba-hoje}"
    textColor: "{colors.aba-txt}"
  aba-desktop:
    backgroundColor: "{colors.aba-horario}"
    textColor: "{colors.aba-txt}"
    typography: "{typography.label}"
    rounded: "{rounded.tab}"
    width: "2.5rem"
    padding: "1rem 0"
  aba-desktop-ativa:
    width: "3.25rem"
  rubrica:
    textColor: "{colors.tinta}"
    typography: "{typography.headline}"
  botao:
    backgroundColor: "{colors.papel}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.box}"
    padding: "0.5rem 0.8rem"
  botao-hover:
    backgroundColor: "{colors.papel-2}"
  botao-forte:
    backgroundColor: "{colors.aba-calendario}"
    textColor: "{colors.aba-txt}"
    rounded: "{rounded.box}"
    padding: "0.5rem 0.8rem"
  marca:
    backgroundColor: "{colors.tinta}"
    textColor: "{colors.papel}"
    typography: "{typography.stamp}"
    rounded: "{rounded.stamp}"
    padding: "0.05rem 0.35rem"
  selo:
    textColor: "{colors.ok}"
    typography: "{typography.stamp}"
    rounded: "{rounded.stamp}"
    padding: "0.05rem 0.35rem"
  icone:
    textColor: "{colors.tinta}"
    rounded: "{rounded.tab}"
    size: "2.25rem"
  aviso:
    backgroundColor: "{colors.papel-2}"
    typography: "{typography.note}"
    rounded: "{rounded.box}"
    padding: "0.6rem 0.8rem"
---

# Design System: Direito · Turma 2025.2

## Overview

**Creative North Star: "O Vade Mecum da turma"**

O site é lido como um código de bolso: papel fino quase branco, tinta preta densa, títulos com rubrica vermelha ("Título I", "Art. 1º") e abas de índice coloridas presas na borda da página, como as abas de dedo de um Vade Mecum. Cada seção do site é um Título; cada fato do dia é um artigo numerado; a ressalva sobre o que é oficial e o que é estimativa é o *Parágrafo único* do rodapé. A forma jurídica não é enfeite: ela organiza a leitura rápida que a turma faz no celular.

O mundo recusa de propósito o padrão das páginas de contagem regressiva: número gigante sobre fundo escuro com gradiente, vidro fosco, brilho e cartões arredondados empilhados. Aqui a profundidade vem de fios finos e da hierarquia tipográfica, nunca de sombra ou transparência. O tema escuro é o mesmo livro com o papel invertido, não um segundo estilo.

**Key Characteristics:**
- Papel neutro e tinta quase preta; cor só nas abas, na rubrica e nos códigos de evento.
- Quatro abas de borda em cores sólidas que também codificam as seções (vermelho Hoje, azul Horário, verde Calendário, ocre Curso).
- Serifa de texto (Source Serif 4) para títulos e prosa; Source Sans 3 para rótulos, números tabulares e controles.
- Fios de 1px no lugar de caixas; sem sombras de elevação.
- Numeração jurídica (Título, Art., Parágrafo único) como estrutura do conteúdo.

## Colors

Paleta de impressão: um papel, uma tinta, uma rubrica e quatro cores de aba que funcionam como sistema de navegação.

### Primary
- **Rubrica Vermelha** (#b3191f; escuro #f0625d): só nos números de Título ("Título I"), nos números de artigo ("Art. 1º"), nos domingos do calendário e no hover de links do rodapé. Nunca em texto corrido nem em fundos.

### Secondary — as abas de índice
- **Vermelho Hoje** (#c0242b; escuro #d9363c): aba e seção Título I.
- **Azul Horário** (#2650a6; escuro #3d6cc9): aba Horário, coluna e dia de hoje na grade, carimbo "próxima", anel de foco (`:focus-visible`).
- **Verde Calendário** (#1f7a4a; escuro #237f4d): aba Calendário, botão forte "Adicionar à agenda", mês atual e evento em andamento.
- **Ocre Curso** (#b07514; escuro #d1922c): aba Curso, barra de progresso do curso e semestre atual no sumário. Leva texto escuro (#1c1404), não branco.

### Tertiary — tipos de evento
Dez cores de categoria (`--c-pedagogico`, `--c-aula-magna`, `--c-jornada`, `--c-prova`, `--c-conejur`, `--c-simulado`, `--c-feriado`, `--c-reposicao`, `--c-finais`, `--c-evento`) usadas apenas em amostras quadradas (`.sw`), dias marcados nos meses e na legenda. Cada uma tem par próprio no tema escuro.

### Neutral
- **Papel** (#f8f8f6; escuro #161616): fundo da página, do cabeçalho e das abas no celular.
- **Papel Dobrado** (#eeeeea; escuro #1f1f1f): hover, cabeçalho da grade, faixa de intervalo, caixa de aviso, trilho das barras.
- **Tinta** (#17171b; escuro #ececea): texto principal e fio forte (`--fio-forte`) sob o cabeçalho, a contagem, listas e rodapé.
- **Tinta Diluída** (#54545c; escuro #a4a4ac): notas, professores, datas, eventos passados.
- **Fio** (#d6d6cf; escuro #363636): separadores de 1px entre artigos, linhas de tabela e eventos.
- **Verde Confirmado** (`--ok`, #1f7a4a; escuro #4fb07c): "em aula agora", selo "oficial", semestres concluídos, confirmação de link copiado.

### Named Rules
**The Rubric Rule.** O vermelho da rubrica marca numeração (Título, Art., domingo) e nada mais; se um trecho vermelho não é um número ou um rótulo de numeração, está errado.

**The Tab Code Rule.** Cada cor de aba pertence a uma seção. Destaques dentro de uma seção usam a cor da sua aba (azul no Horário, verde no Calendário, ocre no Curso); não se empresta cor de aba entre seções.

**The Inverted Paper Rule.** O tema escuro troca papel e tinta e clareia as cores para manter o contraste; nunca introduz gradiente, brilho ou cor nova.

## Typography

**Display / Body Font:** Source Serif 4 (fallback Iowan Old Style, Georgia, serif), com `font-optical-sizing: auto`. É a voz do livro: títulos, artigos, nomes de disciplina e eventos.
**Label Font:** Source Sans 3 (fallback system-ui). Rótulos em caixa alta espaçada, números tabulares, horários, datas e controles. Ambas carregadas pelo Google Fonts (licença OFL).

### Hierarchy
- **Display** (700, clamp(4rem, 17vw, 6rem), altura 0.9, tracking -0.035em, algarismos alinhados e tabulares): só o número de dias até a formatura.
- **Headline** (700, 1.75rem / 1.5rem no celular, altura 1.15, tracking -0.015em): rubrica de Título; número em vermelho, separador "·" em cor de fio, semestre em Tinta Diluída peso 400.
- **Title** (Sans 700, 0.8125rem, caixa alta, tracking 0.1em): capítulos dentro de um Título ("Disciplinas do semestre", "Datas", "Meses") e cabeçalhos de dia e mês.
- **Body** (Serif 400, 1.0625rem / 1rem no celular, altura 1.55, medida 62ch nos artigos): prosa dos artigos e do sumário.
- **Note** (Sans 400, 0.9375rem, altura 1.45, Tinta Diluída): notas de fonte e estimativa, avisos.
- **Label** (Sans 600, 0.8125rem, caixa alta, tracking 0.04em): abas e cabeçalho corrido (este com tracking 0.08em, peso 400 e "Direito" em 700).
- **Stamp** (Sans 700, 0.625–0.6875rem, caixa alta, tracking 0.06em): carimbos "próxima", "em aula", "hoje", "oficial".

### Named Rules
**The Tabular Numbers Rule.** Todo número que muda ou se alinha (contagem, relógio, horários, datas, percentuais, dias do mês) usa `font-variant-numeric: tabular-nums`.

**The Two Voices Rule.** Serifa para o que se lê, Sans para o que se consulta ou se toca. Botões, abas e colunas de data ou horário nunca em serifa; a prosa dos artigos nunca em Sans.

## Layout

Coluna única de leitura com largura máxima de 46rem (`--larg`) mais a faixa das abas (3.5rem), centralizada. Margem lateral de 1.25rem no celular; no desktop a página ganha 2.5rem à direita e um fio vertical (`--fio`) que separa o texto da borda onde ficam as abas.

- **Celular (< 52rem):** cabeçalho corrido fixo; logo abaixo, fileira de quatro abas fixa em grade de 4 colunas (top 3.3rem), cada uma com borda superior de 4px na sua cor; a ativa é preenchida. `scroll-padding-top: 7rem`.
- **Desktop (≥ 52rem):** grade `minmax(0, 1fr) 3.5rem`; abas em coluna, texto vertical (`writing-mode: vertical-rl`), presas na borda direita a partir de 4.5rem do topo, espaçadas 0.375rem. `scroll-padding-top: 4.5rem`.
- **≤ 40rem:** a tabela de horário vira lista por dia; meses em 2 colunas; eventos em duas linhas. **≤ 22rem:** meses em 1 coluna, abas em 0.6875rem.

Ritmo vertical: 2.75rem antes de cada Título (separados por fio), 2.25rem antes de cada capítulo, 0.9rem de respiro em cada artigo, 0.65rem em cada linha de evento.

## Elevation & Depth

Plano por princípio. Não há `box-shadow` de elevação, desfoque, transparência de vidro ou gradiente. A profundidade vem de três níveis tonais (Papel, Papel Dobrado, preenchimento da aba) e de fios: 1px `--fio` para separar itens, 1px `--fio-forte` para fechar blocos (sob o cabeçalho, sob a contagem, sobre listas de eventos e rodapé).

**Shadow Vocabulary:** o único `box-shadow` é um anel interno, não uma sombra: `inset 0 0 0 2px var(--tinta)` marca o dia de hoje nos meses (com `inset 0 0 0 3px var(--papel)` extra quando o dia também é marcado).

### Named Rules
**The Hairline Rule.** Para separar, use um fio de 1px; para agrupar, use espaço. Caixa com fundo só para o aviso e para o cabeçalho da grade.

## Shapes

Cantos quase retos, de papelaria: 1px na barra de progresso e nas amostras de cor, 2px nos carimbos e dias do calendário, 4px em botões e no aviso, 6px nos botões de ícone e no canto externo das abas de desktop (`0 6px 6px 0`, arredondando só o lado que sai da página). As abas de celular têm raio 0. Linhas pontilhadas de 1px (`dotted var(--tinta-2)`) servem de pontilhado de índice entre nome e valor no Curso.

## Components

### Abas de índice (componente assinatura)
Navegação com scroll-spy; a aba ativa recebe `aria-current="true"`.
- **Celular:** Label em Tinta Diluída, borda superior de 4px na cor da aba, sem raio. Hover: fundo Papel Dobrado, texto Tinta. Ativa: fundo na cor da aba, texto branco (Curso: #1c1404).
- **Desktop:** bloco sólido na cor da aba, 2.5rem de largura, texto vertical branco, raio só no lado de fora. Hover: cor misturada 15% com a tinta e largura 2.85rem. Ativa: 3.25rem, saltando mais da borda. A transição de largura usa `cubic-bezier(.2, .8, .2, 1)` em 0.2s.

### Rubrica de Título
`<h2 class="rubrica">` com "Título I" em vermelho, separador "·" em cor de fio e o nome em Tinta. Cada Título após o primeiro abre com fio superior.

### Artigos
Lista sem marcadores; cada item começa com "Art. Nº" em Rubrica Vermelha peso 700, prosa em serifa, nota opcional em Sans e fio inferior (o último sem fio). Pode carregar uma barra de progresso.

### Contagem
Número em Display, "dias para a formatura" em serifa 1.375rem ao lado (abaixo no celular), linha de anos/meses/dias e relógio em Sans tabular com valores em peso 600 e unidades em Tinta Diluída; fechada por fio forte.

### Botões
- **Botão** (`.botao`): Sans 600 0.875rem, fundo Papel, fio de 1px, raio 4px. Hover: Papel Dobrado e fio Tinta Diluída. Ativo: desce 1px.
- **Botão forte** (`.botao-forte`): fundo Verde Calendário, texto branco. Hover: verde misturado 15% com preto. Usado só para a ação principal da seção (exportar .ics).
- **Botão de ícone** (`.icone`): 2.25rem, ícone em traço de 1.8, sem borda visível; hover ganha Papel Dobrado e fio. Estado `.ok` pinta ícone e borda em Verde Confirmado.

### Carimbos
- **Marca** (`.marca`, "próxima", "em aula", "hoje"): Stamp em caixa alta, fundo sólido (Tinta, Azul Horário ou Verde Confirmado), texto claro, raio 2px.
- **Selo** (`.selo`, "oficial"): mesmo corte, mas só contorno em Verde Confirmado, sem fundo.

### Grade de horário
Tabela de fios de 1px, cabeçalho em Title sobre Papel Dobrado. Coluna de hoje: cabeçalho em Azul Horário com texto branco e células com 8% de azul. Próxima aula: contorno interno de 2px azul com carimbo "próxima" (verde "em aula" quando em curso). Faixa de intervalo centralizada em Sans caixa alta. No celular vira lista por dia.

### Lista de eventos e meses
Linhas em grade (amostra 0.6rem, data 6.5rem, título serif, status Sans tabular), com fio forte no topo e fio entre linhas. Evento atual: fundo 8% verde e título em 600; passado: Tinta Diluída e título riscado em cor de fio. Mini-meses em grade de 7 colunas com dias marcados preenchidos pela cor do tipo; legenda com amostras abaixo.

### Índice e sumário
Pares nome/valor ligados por pontilhado de índice. Semestre concluído: status em Verde Confirmado e nome diluído; semestre atual: nome em Ocre Curso.

### Barra de progresso
Trilho de 6px (8px no Curso) em Papel Dobrado com fio, raio 1px; preenchimento em Tinta (Ocre Curso no Título IV), transição de largura de 0.6s.

## Do's and Don'ts

### Do:
- **Do** usar a numeração jurídica para estruturar conteúdo novo: novo bloco = novo Título com rubrica; novo fato = novo artigo.
- **Do** pintar destaques de uma seção com a cor da sua aba (#2650a6 no Horário, #1f7a4a no Calendário, #b07514 no Curso).
- **Do** separar itens com fio de 1px `--fio` e fechar blocos com `--fio-forte`.
- **Do** usar `tabular-nums` em todo número que muda ou se alinha.
- **Do** rotular o que é oficial com o selo "oficial" e o que é estimado com nota em Tinta Diluída.
- **Do** definir o par escuro de toda cor nova em `:root[data-theme="dark"]`.

### Don't:
- **Don't** usar gradiente, vidro fosco (`backdrop-filter`), brilho ou fundo escuro com contagem gigante como padrão; o escuro é só o papel invertido.
- **Don't** usar sombra de elevação nem cartões arredondados empilhados; o anel interno do dia de hoje é a única exceção.
- **Don't** usar a Rubrica Vermelha (#b3191f) em texto corrido, fundos ou botões.
- **Don't** colocar texto branco sobre o Ocre Curso; use #1c1404.
- **Don't** criar uma quinta aba ou cor de seção sem retirar outra; as quatro abas são o mapa do site.
- **Don't** escrever controles ou colunas de data e horário em serifa, nem prosa em Sans.
