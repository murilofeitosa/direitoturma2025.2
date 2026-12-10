---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: []
---

# Surface brief: index.html (página única)

Scope: página única do site da turma. Mode: Operate. Audience: turma 2025.2 de Direito da UniFIC Tauá; também professores e coordenação. Job: saber em segundos quanto falta para a formatura, qual é a próxima aula e quando são as provas e eventos. Constraints: estático, conteúdo em config.js, oficial vs estimado sempre rotulado. Roll: degraded (sem desafiantes); usuário escolheu o card IMPECCABLE'S PICK em vez do sorteado (Folhinha de parede).

## Direction contract

THESIS: A página é um Vade Mecum da turma: um código de consulta rápida com abas de borda coloridas para pular entre Hoje, Horário, Calendário e Curso. Recusa o padrão da categoria: contagem regressiva gigante em fundo escuro com gradiente, vidro e brilho.

OWN-WORLD: Papel fino quase branco e neutro, tinta preta densa, rubrica vermelha para títulos (Título I, II...). Abas de borda em quatro cores sólidas (vermelho Hoje, azul Horário, verde Calendário, ocre Curso) que também codificam as seções. Serifa de texto (Source Serif 4) para títulos e prosa; Source Sans 3 para rótulos, números tabulares e controles. Fios finos, sem sombras, sem cartões arredondados empilhados; tema escuro como papel invertido.

STORY: O visitante abre no celular, lê no Título I a contagem e os artigos do dia (formatura, próxima aula, próximo evento, semestre), toca numa aba para ir ao horário ou ao calendário, baixa o .ics se quiser, e sabe o que é oficial e o que é estimativa pelo parágrafo único.

FIRST VIEWPORT: Cabeçalho corrido de página (DIREITO · TURMA 2025.2 | UniFIC Tauá + ações). Mobile: fileira de abas coloridas fixa no topo. Desktop: abas presas na borda direita da página, a ativa mais saliente. Título I — Hoje: número de dias em serifa grande, linha com anos/meses/dias/relógio, e Art. 1º a 4º com formatura, próxima aula, próximo evento e semestre com barra fina.

FORM: Vade Mecum, posição 1 da lista ordenada (pick; sorteado era a 3), seed:fbac2ccbbea9a2f9. Signature move: abas de índice de borda (thumb-index) como navegação com scroll-spy.

FINISH: "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"
