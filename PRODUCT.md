# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Turma 2025.2 do curso de Direito da UniFIC (Faculdades Integradas do Ceará), em Tauá/CE, turno da noite. O site também pode ser mostrado a professores e à coordenação. O dono e autor é Murilo Feitosa, aluno da turma; é um projeto pessoal, não oficial.

## Product Purpose
Responder em segundos três perguntas da turma: quanto falta para a formatura, qual é a próxima aula (disciplina, professor, horário) e quando são as provas e eventos do semestre. Sucesso é o link circular no grupo da turma e servir de consulta rápida no dia a dia.

## Positioning
Uma página única feita por um aluno para a própria turma, que junta a contagem até a formatura com o calendário oficial e o horário reais do semestre corrente. Não substitui os canais oficiais da faculdade.

## Operating Context
Aberto sobretudo no celular, tanto durante o dia (conferência rápida no trabalho ou na rua) quanto à noite, na faculdade, entre 18h30 e ~22h; também no computador. O link é compartilhado no grupo da turma. Os dados vêm do cartaz do calendário acadêmico e do quadro de horário divulgados pela UniFIC (@unifictaua).

## Capabilities and Constraints
- Site estático (HTML, CSS e JS puro), publicado pelo GitHub Pages a partir da branch `main`; todo o conteúdo fica em `config.js`.
- Contagem regressiva até a formatura (estimada em 28/06/2030), progresso do curso, dias de aula restantes com desconto de feriados nacionais, do Ceará e do calendário.
- Calendário acadêmico oficial 2026.2 com exportação .ics; horário das aulas 2026.2 (noite, 3º período) com próxima aula.
- Linha do tempo dos 10 semestres (2025.2 a 2030.1) e marcos da jornada.
- Só o semestre 2026.2 tem datas oficiais; os demais são estimativas e devem ser rotulados assim.
- Professores de Metodologia do Trabalho Científico e de Direitos Humanos não constam no horário.

## Brand Commitments
Rodapé identifica o site como projeto pessoal de Murilo Feitosa, sem vínculo oficial com a instituição. Nenhuma restrição visual foi definida pelo dono.

## Evidence on Hand
Cartaz "Calendário Acadêmico 2026.2" da UniFIC e quadro "Horário das Aulas — Noite — 2026.2 — 3º período", ambos transcritos em `config.js`. Não há logotipo, fotos ou depoimentos para uso; não inventar.

## Product Principles
- A resposta vem antes do enfeite: o que a turma procura aparece sem rolar.
- Dado oficial e estimativa nunca se confundem.
- Sério o bastante para ser mostrado à coordenação, sem parecer site institucional.
- Manutenção em um único arquivo de configuração.
