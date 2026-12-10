# ⚖️ Contagem regressiva — Direito 2025.2 · UniFIC Tauá

Contagem em tempo real até a formatura da turma 2025.2 de Direito da UniFIC (10 semestres, até 2030.1), com progresso do curso, semestre atual, **calendário acadêmico oficial**, linha do tempo e marcos da jornada.

Site estático (HTML + CSS + JS puro): sem build, sem dependências. Atualiza sozinho a cada segundo, inclusive ao voltar para a aba.

## O que tem no site

- **Contagem regressiva** até a formatura (anos, meses, dias, horas, minutos e segundos).
- **Progresso do curso** em % do tempo letivo e semestres concluídos.
- **Dias de aula restantes**, já descontando feriados nacionais, do Ceará (19/03 e 25/03), Carnaval, Sexta-feira Santa, Corpus Christi e os feriados do calendário oficial.
- **Calendário acadêmico 2026.2** (oficial), com:
  - destaque do que está acontecendo agora, do próximo evento e de quantos dias faltam para o fim do semestre;
  - grade dos meses com as mesmas cores da legenda do cartaz da faculdade;
  - lista de eventos com contagem de dias (os já encerrados ficam ocultos, com botão para mostrar);
  - botão **Adicionar à agenda**, que baixa um arquivo `.ics` para importar no Google Agenda, no Outlook ou no calendário do celular.
- **Horário das aulas** do semestre (disciplina e professor por dia), com destaque do dia de hoje e da próxima aula; no celular vira uma lista por dia.
- **Linha do tempo** dos 10 semestres; os que seguem calendário oficial aparecem com o selo *oficial*.
- Botão **compartilhar** (abre o compartilhamento do celular ou copia o link).
- Tema claro/escuro.

## Atualizar as datas

Tudo fica em `config.js`:

1. **Semestres:** ajuste `inicio`/`fim` e marque `oficial: true` quando a data vier do calendário da faculdade. Os semestres sem esse selo são estimativas.
2. **Novo calendário oficial:** dentro de `calendarios`, copie o bloco `"2026.2"`, troque a chave (ex.: `"2027.1"`), os `meses` e os `eventos`. O site passa a mostrar sozinho o calendário do semestre em curso (ou do próximo, durante o recesso).

Cada evento usa `data` (um dia) ou `inicio` + `fim` (período). Para períodos que pulam dias, como semana de prova só em dias úteis, informe também `dias` com a lista exata. Os tipos disponíveis são `pedagogico`, `aula-magna`, `jornada`, `prova`, `conejur`, `simulado`, `feriado`, `reposicao`, `finais` e `evento`.

O horário das aulas fica em `horarios`: cadastre as disciplinas uma vez e monte a `grade` de cada dia.

Depois é só fazer commit na `main`, e o site é republicado automaticamente.

## Publicação (GitHub Pages)

O site é publicado direto da branch `main` (Settings → Pages → *Deploy from a branch*). Cada commit na `main` atualiza o endereço em 1 a 2 minutos:

**https://murilofeitosa.github.io/direitoturma2025.2/**

## Testar localmente

```bash
python3 -m http.server 8000
# abra http://localhost:8000
```
