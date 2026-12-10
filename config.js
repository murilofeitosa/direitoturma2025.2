/* ============================================================
   CONFIGURAÇÃO — é o único arquivo que você precisa editar.
   Formato das datas: AAAA-MM-DD (horário de Fortaleza, UTC-3)

   • Semestres com `oficial: true` seguem o calendário publicado
     pela UniFIC; os demais são ESTIMATIVAS (fev–jun / ago–dez).
   • Quando a faculdade divulgar um novo calendário, acrescente-o
     em `calendarios` (copie o bloco de 2026.2 como modelo) e
     marque o semestre correspondente como oficial.
   ============================================================ */
window.CONFIG = {
  curso: "Direito",
  instituicao: "UniFIC — Faculdades Integradas do Ceará · Tauá",
  turma: "2025.2",
  titulo: "Faltam",
  subtituloFim: "para a formatura",

  // Dias da semana com aula (0 = domingo ... 6 = sábado)
  diasDeAula: [1, 2, 3, 4, 5],

  // Desconta automaticamente feriados nacionais, do Ceará (19/03 e 25/03),
  // Carnaval, Sexta-feira Santa e Corpus Christi na contagem de dias de aula.
  descontarFeriados: true,

  // 10 semestres: 2025.2 até 2030.1
  semestres: [
    { codigo: "2025.2", inicio: "2025-08-04", fim: "2025-12-19" },
    { codigo: "2026.1", inicio: "2026-02-02", fim: "2026-06-26" },
    { codigo: "2026.2", inicio: "2026-08-03", fim: "2026-12-17", oficial: true },
    { codigo: "2027.1", inicio: "2027-02-01", fim: "2027-06-25" },
    { codigo: "2027.2", inicio: "2027-08-02", fim: "2027-12-17" },
    { codigo: "2028.1", inicio: "2028-02-07", fim: "2028-06-30" },
    { codigo: "2028.2", inicio: "2028-08-07", fim: "2028-12-15" },
    { codigo: "2029.1", inicio: "2029-02-05", fim: "2029-06-29" },
    { codigo: "2029.2", inicio: "2029-08-06", fim: "2029-12-14" },
    { codigo: "2030.1", inicio: "2030-02-04", fim: "2030-06-28" }
  ],

  // Marcos da jornada (ponto: "inicio" ou "fim" do semestre indicado)
  marcos: [
    { titulo: "Primeiro ano concluído", semestre: 2, ponto: "fim" },
    { titulo: "Metade do curso", semestre: 5, ponto: "fim" },
    { titulo: "Começa o último ano", semestre: 9, ponto: "inicio" },
    { titulo: "Formatura", semestre: 10, ponto: "fim" }
  ],

  /* ------------------------------------------------------------
     Horário das aulas por semestre.
     `grade`: para cada dia (seg..sex), a disciplina de cada bloco
     (na mesma ordem de `blocos`). Use null quando não houver aula.
     ------------------------------------------------------------ */
  horarios: {
    "2026.2": {
      turno: "Noite",
      periodo: "3º período",
      blocos: [
        { inicio: "18:30", aulas: "A/B" },
        { inicio: "20:20", aulas: "C/D" }
      ],
      intervalo: "20h – 20h20",
      disciplinas: {
        penal3: { nome: "Direito Penal III", professor: "Prof. Maycon Sousa", ch: "80h · 4 CD" },
        const2: { nome: "Direito Constitucional II", professor: "Prof. Luciano da Silva", ch: "80h · 4 CD" },
        tgp: { nome: "Teoria Geral do Processo", professor: "Prof. Dawid Guilherme", ch: "80h · 4 CD" },
        civil2: { nome: "Direito Civil II", professor: "Profa. Camila Machado", ch: "80h · 4 CD" },
        metodologia: { nome: "Metodologia do Trabalho Científico", professor: "", ch: "40h · 2 CD" },
        dh: { nome: "Direitos Humanos", professor: "", ch: "40h · 2 CD" }
      },
      grade: {
        seg: ["penal3", "civil2"],
        ter: ["const2", "tgp"],
        qua: ["const2", "civil2"],
        qui: ["tgp", "metodologia"],
        sex: ["penal3", "dh"]
      }
    }
  },

  /* ------------------------------------------------------------
     Calendários acadêmicos oficiais.
     Cada evento tem `data` (um dia) OU `inicio` + `fim` (período).
     Para períodos com dias específicos (ex.: provas só em dias
     úteis), use `dias` com a lista exata.
     Tipos: pedagogico, aula-magna, jornada, prova, conejur,
            simulado, feriado, reposicao, finais, evento
     ------------------------------------------------------------ */
  calendarios: {
    "2026.2": {
      fonte: "Calendário Acadêmico 2026.2 — UniFIC (@unifictaua)",
      meses: ["2026-07", "2026-08", "2026-09", "2026-10", "2026-11", "2026-12"],
      eventos: [
        { data: "2026-07-30", titulo: "Encontro Pedagógico", tipo: "pedagogico" },
        { data: "2026-08-03", titulo: "Aula Magna e início do semestre", tipo: "aula-magna" },
        { inicio: "2026-08-28", fim: "2026-08-29", titulo: "Jornada de Direito Civil", tipo: "jornada" },
        { data: "2026-09-07", titulo: "Dia da Independência do Brasil", tipo: "feriado" },
        { inicio: "2026-09-08", fim: "2026-09-14", dias: ["2026-09-08", "2026-09-09", "2026-09-10", "2026-09-11", "2026-09-14"], titulo: "Prova AV1", tipo: "prova" },
        { data: "2026-10-12", titulo: "Nossa Sra. Aparecida / Dia das Crianças", tipo: "feriado" },
        { inicio: "2026-10-13", fim: "2026-10-19", dias: ["2026-10-13", "2026-10-14", "2026-10-15", "2026-10-16", "2026-10-19"], titulo: "Prova AV2", tipo: "prova" },
        { inicio: "2026-10-21", fim: "2026-10-23", titulo: "CONEJUR", tipo: "conejur" },
        { data: "2026-10-28", titulo: "Dia do Servidor", tipo: "feriado" },
        { data: "2026-11-02", titulo: "Finados", tipo: "feriado" },
        { data: "2026-11-15", titulo: "Proclamação da República", tipo: "feriado" },
        { inicio: "2026-11-16", fim: "2026-11-22", titulo: "Estand FestBerro", tipo: "evento" },
        { data: "2026-11-20", titulo: "Consciência Negra", tipo: "feriado" },
        // No cartaz a legenda diz "30/10", mas o dia destacado no mês é 30/11.
        { data: "2026-11-30", titulo: "Simulação de Julgamento Constitucional", tipo: "simulado" },
        { data: "2026-12-05", titulo: "Júri Simulado", tipo: "simulado" },
        { inicio: "2026-12-07", fim: "2026-12-11", titulo: "AV3", tipo: "prova" },
        { inicio: "2026-12-14", fim: "2026-12-15", titulo: "Reposições", tipo: "reposicao" },
        { inicio: "2026-12-16", fim: "2026-12-17", titulo: "Provas finais", tipo: "finais" },
        { data: "2026-12-24", titulo: "Natal", tipo: "feriado" }
      ]
    }
  }
};
