(() => {
  "use strict";

  const C = window.CONFIG;
  const TZ = "-03:00"; // Fortaleza
  const DAY = 864e5;

  const $ = (id) => document.getElementById(id);
  const pad = (n) => String(n).padStart(2, "0");
  const plural = (n, s, p) => (n === 1 ? s : p);
  const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
  const mkDate = (d, fim) => new Date(`${d}T${fim ? "23:59:59" : "00:00:00"}${TZ}`);

  const fmtLong = new Intl.DateTimeFormat("pt-BR", { day: "numeric", month: "long", year: "numeric", timeZone: "America/Fortaleza" });
  const fmtShort = new Intl.DateTimeFormat("pt-BR", { month: "short", year: "2-digit", timeZone: "America/Fortaleza" });
  const fmtNum = new Intl.NumberFormat("pt-BR");

  const sems = C.semestres.map((s, i) => ({ ...s, n: i + 1, ini: mkDate(s.inicio), fim: mkDate(s.fim, true) }));
  const total = sems.length;
  const CURSO_FIM = sems[total - 1].fim;
  const LETIVO_TOTAL = sems.reduce((a, s) => a + (s.fim - s.ini), 0);
  const CALS = C.calendarios || {};

  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  // "AAAA-MM-DD" do dia em Fortaleza
  const dayKey = (d) => new Date(d.getTime() - 3 * 36e5).toISOString().slice(0, 10);
  // Date ao meio-dia UTC de uma chave (seguro para somar dias)
  const keyDate = (k) => new Date(k + "T12:00:00Z");
  const addDays = (k, n) => new Date(keyDate(k).getTime() + n * DAY).toISOString().slice(0, 10);
  const diffDays = (a, b) => Math.round((keyDate(b) - keyDate(a)) / DAY);
  const dd = (k) => k.slice(8, 10) + "/" + k.slice(5, 7);
  const DOW = ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"];
  const dowOf = (k) => keyDate(k).getUTCDay();

  /* ---------- feriados ---------- */

  function pascoa(y) { // algoritmo de Meeus/Jones/Butcher
    const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4;
    const f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3);
    const h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4;
    const l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
    const mes = Math.floor((h + l - 7 * m + 114) / 31), dia = ((h + l - 7 * m + 114) % 31) + 1;
    return `${y}-${pad(mes)}-${pad(dia)}`;
  }

  const FERIADOS = new Set();
  if (C.descontarFeriados !== false) {
    const anos = new Set(C.semestres.flatMap((s) => [s.inicio.slice(0, 4), s.fim.slice(0, 4)]));
    for (const y of anos) {
      ["01-01", "03-19", "03-25", "04-21", "05-01", "09-07", "10-12", "11-02", "11-15", "11-20", "12-25"]
        .forEach((md) => FERIADOS.add(`${y}-${md}`));
      const p = pascoa(+y);
      [-48, -47, -2, 60].forEach((n) => FERIADOS.add(addDays(p, n))); // Carnaval, Sexta Santa, Corpus Christi
    }
  }

  /* ---------- calendários oficiais ---------- */

  function diasDoEvento(e) {
    if (e.dias) return e.dias.slice();
    if (e.data) return [e.data];
    const out = [];
    for (let k = e.inicio; k <= e.fim; k = addDays(k, 1)) out.push(k);
    return out;
  }

  const calEventos = {};
  for (const [cod, cal] of Object.entries(CALS)) {
    calEventos[cod] = cal.eventos.map((e) => {
      const dias = diasDoEvento(e);
      const ev = { ...e, dias, ini: e.inicio || e.data || dias[0], fimK: e.fim || e.data || dias[dias.length - 1] };
      if (e.tipo === "feriado") dias.forEach((k) => FERIADOS.add(k));
      return ev;
    }).sort((a, b) => a.ini.localeCompare(b.ini));
  }

  /* ---------- cálculo ---------- */

  function addMonths(d, n) {
    const r = new Date(d);
    const dia = r.getDate();
    r.setDate(1);
    r.setMonth(r.getMonth() + n);
    const max = new Date(r.getFullYear(), r.getMonth() + 1, 0).getDate();
    r.setDate(Math.min(dia, max));
    return r;
  }

  function breakdown(from, to) {
    let months = (to.getFullYear() - from.getFullYear()) * 12 + (to.getMonth() - from.getMonth());
    let probe = addMonths(from, months);
    if (probe > to) { months--; probe = addMonths(from, months); }
    const rest = Math.max(0, to - probe);
    return {
      anos: Math.floor(months / 12),
      meses: months % 12,
      dias: Math.floor(rest / DAY),
      horas: Math.floor((rest % DAY) / 36e5),
      min: Math.floor((rest % 36e5) / 6e4),
      seg: Math.floor((rest % 6e4) / 1e3)
    };
  }

  function letivoDecorrido(now) {
    return sems.reduce((a, s) => a + clamp(now - s.ini, 0, s.fim - s.ini), 0);
  }

  function diasDeAulaRestantes(now) {
    let count = 0;
    for (const s of sems) {
      if (s.fim < now) continue;
      const start = new Date(Math.max(s.ini, now));
      for (let d = new Date(start); d <= s.fim; d = new Date(d.getTime() + DAY)) {
        const k = dayKey(d); // dia em Fortaleza
        if (C.diasDeAula.includes(dowOf(k)) && !FERIADOS.has(k)) count++;
      }
    }
    return count;
  }

  function situacao(now) {
    const atual = sems.find((s) => now >= s.ini && now <= s.fim);
    if (atual) return { tipo: "aula", sem: atual };
    if (now < sems[0].ini) return { tipo: "antes", prox: sems[0] };
    if (now > CURSO_FIM) return { tipo: "fim" };
    const prox = sems.find((s) => s.ini > now);
    return { tipo: "recesso", prox, ant: sems[prox.n - 2] };
  }

  /* ---------- render ---------- */

  function setBar(barId, fillId, pct) {
    $(fillId).style.width = pct.toFixed(2) + "%";
    $(barId).setAttribute("aria-valuenow", Math.round(pct));
  }

  function renderCountdown(now) {
    const b = breakdown(now, CURSO_FIM > now ? CURSO_FIM : now);
    $("c-anos").textContent = b.anos;
    $("c-meses").textContent = b.meses;
    $("c-dias").textContent = b.dias;
    $("c-horas").textContent = pad(b.horas);
    $("c-min").textContent = pad(b.min);
    $("c-seg").textContent = pad(b.seg);
    $("l-anos").textContent = plural(b.anos, "ano", "anos");
    $("l-meses").textContent = plural(b.meses, "mês", "meses");
    $("l-dias").textContent = plural(b.dias, "dia", "dias");
    $("l-horas").textContent = plural(b.horas, "hora", "horas");
    return b;
  }

  function renderSlow(now) {
    const done = now > CURSO_FIM;
    const pct = (letivoDecorrido(now) / LETIVO_TOTAL) * 100;
    const diasRest = done ? 0 : Math.ceil((CURSO_FIM - now) / DAY);
    const concluidos = sems.filter((s) => s.fim < now).length;
    const sit = situacao(now);

    $("pct").textContent = pct.toFixed(1).replace(".", ",") + "%";
    setBar("bar", "fill", pct);
    $("prog-txt").textContent = done
      ? "Curso concluído. Parabéns, bacharel(a)! 🎓"
      : `${pct.toFixed(1).replace(".", ",")}% do tempo letivo já ficou para trás.`;

    $("s-dias").textContent = fmtNum.format(diasRest);
    $("s-sem").textContent = fmtNum.format(Math.ceil(diasRest / 7));
    $("s-aula").textContent = fmtNum.format(diasDeAulaRestantes(now));
    $("s-semestres").textContent = `${concluidos}/${total}`;

    const chip = $("atual-chip"), t = $("atual-t"), txt = $("atual-txt");
    if (sit.tipo === "aula") {
      const s = sit.sem;
      const p = ((now - s.ini) / (s.fim - s.ini)) * 100;
      const rest = diffDays(dayKey(now), dayKey(s.fim));
      chip.textContent = "Em aula";
      chip.className = "chip chip-on";
      t.textContent = `${s.n}º semestre · ${s.codigo}`;
      setBar("bar-sem", "fill-sem", p);
      txt.textContent = `${Math.round(p)}% concluído · ${rest === 0 ? "o semestre encerra hoje." : `faltam ${rest} ${plural(rest, "dia", "dias")} para encerrar o semestre.`}`;
    } else if (sit.tipo === "recesso") {
      const rest = Math.ceil((sit.prox.ini - now) / DAY);
      chip.textContent = "Recesso";
      chip.className = "chip chip-rest";
      t.textContent = `${sit.ant.codigo} concluído — descanse!`;
      setBar("bar-sem", "fill-sem", 100);
      txt.textContent = `O ${sit.prox.n}º semestre (${sit.prox.codigo}) começa em ${rest} ${plural(rest, "dia", "dias")}.`;
    } else if (sit.tipo === "antes") {
      const rest = Math.ceil((sit.prox.ini - now) / DAY);
      chip.textContent = "Em breve";
      chip.className = "chip chip-rest";
      t.textContent = `As aulas começam em ${rest} ${plural(rest, "dia", "dias")}`;
      setBar("bar-sem", "fill-sem", 0);
      txt.textContent = "";
    } else {
      chip.textContent = "Formado(a)";
      chip.className = "chip chip-on";
      t.textContent = "Missão cumprida 🎓";
      setBar("bar-sem", "fill-sem", 100);
      txt.textContent = "";
    }

    // linha do tempo
    document.querySelectorAll("#timeline li").forEach((li, i) => {
      const s = sems[i];
      const state = now > s.fim ? "done" : now >= s.ini ? "current" : "future";
      li.className = state;
      if (state === "current") li.setAttribute("aria-current", "step");
      else li.removeAttribute("aria-current");
    });

    // marcos
    document.querySelectorAll("#marcos li").forEach((li) => {
      const when = new Date(+li.dataset.ts);
      const passou = when < now;
      li.classList.toggle("done", passou);
      const dias = Math.ceil((when - now) / DAY);
      li.querySelector(".m-status").textContent = passou
        ? "concluído"
        : dias === 1 ? "amanhã" : `em ${fmtNum.format(dias)} dias`;
    });

    renderHorario(now);
    renderCalendario(now);

    const b = breakdown(now, done ? now : CURSO_FIM);
    $("resumo-sr").textContent = done
      ? "Curso concluído."
      : `Faltam ${b.anos} anos, ${b.meses} meses e ${b.dias} dias para a formatura.`;
  }

  /* ---------- calendário acadêmico ---------- */

  const TIPOS = {
    "pedagogico": "Encontro pedagógico",
    "aula-magna": "Aula magna",
    "jornada": "Jornada de Direito Civil",
    "prova": "Semana de prova",
    "conejur": "CONEJUR",
    "simulado": "Simulados",
    "feriado": "Feriados",
    "reposicao": "Reposições",
    "finais": "Finais",
    "evento": "Eventos"
  };
  const MESES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];

  let mostrarPassados = false;
  let calAtual = null;

  function escolherCalendario(now) {
    const codigos = Object.keys(CALS).sort();
    if (!codigos.length) return null;
    const sit = situacao(now);
    const alvo = sit.tipo === "aula" ? sit.sem.codigo : sit.prox ? sit.prox.codigo : null;
    if (alvo && CALS[alvo]) return { cod: alvo, aguardando: null };
    const passados = codigos.filter((c) => !alvo || c < alvo);
    const cod = passados.length ? passados[passados.length - 1] : codigos[0];
    return { cod, aguardando: alvo && alvo !== cod ? alvo : null };
  }

  function periodoTxt(e) {
    if (e.ini === e.fimK) return `${DOW[dowOf(e.ini)]}, ${dd(e.ini)}`;
    const sep = diffDays(e.ini, e.fimK) === 1 ? " e " : " a ";
    return e.ini.slice(5, 7) === e.fimK.slice(5, 7)
      ? `${e.ini.slice(8, 10)}${sep}${dd(e.fimK)}`
      : `${dd(e.ini)}${sep}${dd(e.fimK)}`;
  }

  function statusEv(e, hoje) {
    if (e.fimK < hoje) return { cls: "passado", txt: "encerrado" };
    if (e.ini <= hoje) {
      const r = diffDays(hoje, e.fimK);
      return { cls: "agora", txt: r === 0 ? "hoje" : `até ${dd(e.fimK)}` };
    }
    const n = diffDays(hoje, e.ini);
    return { cls: "futuro", txt: n === 1 ? "amanhã" : `em ${n} dias` };
  }

  function renderCalendario(now) {
    const esc_ = escolherCalendario(now);
    if (!esc_) return;
    const { cod, aguardando } = esc_;
    const cal = CALS[cod], evs = calEventos[cod], hoje = dayKey(now);
    $("cal-card").hidden = false;
    $("cal-sem").textContent = cod;
    $("cal-fonte").textContent = `Fonte: ${cal.fonte}`;
    const aviso = $("cal-aviso");
    aviso.hidden = !aguardando;
    if (aguardando) aviso.textContent = `O calendário oficial de ${aguardando} ainda não foi cadastrado — exibindo ${cod}.`;

    // destaques: acontecendo agora + próximo
    const agora = evs.filter((e) => e.ini <= hoje && e.fimK >= hoje);
    const prox = evs.find((e) => e.ini > hoje);
    const sem = sems.find((s) => s.codigo === cod);
    const cards = agora.map((e) => ({ e, rot: "Acontecendo agora", st: statusEv(e, hoje) }));
    if (prox) cards.push({ e: prox, rot: "Próximo", st: statusEv(prox, hoje) });
    let html = cards.map(({ e, rot, st }) => `
      <div class="destaque t-${esc(e.tipo)}">
        <span class="d-rot">${rot}</span>
        <strong>${esc(e.titulo)}</strong>
        <span class="d-info">${periodoTxt(e)} · <b>${st.txt}</b></span>
      </div>`).join("");
    if (sem && sem.fim > now) {
      const n = diffDays(hoje, dayKey(sem.fim));
      html += `
      <div class="destaque t-fim">
        <span class="d-rot">Fim do semestre ${esc(cod)}</span>
        <strong>${n <= 0 ? "Hoje!" : `${n} ${plural(n, "dia", "dias")}`}</strong>
        <span class="d-info">${DOW[dowOf(dayKey(sem.fim))]}, ${fmtLong.format(sem.fim)}</span>
      </div>`;
    }
    $("cal-destaques").innerHTML = html;

    // grade dos meses (só reconstrói se o dia ou o calendário mudou)
    const assinatura = cod + hoje;
    if (calAtual !== assinatura) {
      calAtual = assinatura;
      const porDia = {};
      evs.forEach((e) => e.dias.forEach((k) => (porDia[k] = porDia[k] || []).push(e)));
      const meses = cal.meses || [...new Set(evs.map((e) => e.ini.slice(0, 7)))];
      $("cal-meses").innerHTML = meses.map((ym) => {
        const [y, m] = ym.split("-").map(Number);
        const primeiro = `${ym}-01`;
        const nDias = new Date(Date.UTC(y, m, 0)).getUTCDate();
        let cells = "";
        for (let i = 0; i < dowOf(primeiro); i++) cells += `<span class="cd vazio"></span>`;
        for (let d = 1; d <= nDias; d++) {
          const k = `${ym}-${pad(d)}`;
          const es = porDia[k] || [];
          const tipo = es.some((e) => e.tipo === "feriado") ? "feriado" : es[0] && es[0].tipo;
          const cls = ["cd", tipo ? `t-${tipo} marcado` : "", k === hoje ? "hoje" : "", k < hoje ? "passou" : ""].join(" ").trim();
          const tit = es.map((e) => e.titulo).join(" · ");
          cells += `<span class="${cls}"${tit ? ` title="${esc(dd(k) + " — " + tit)}"` : ""}>${d}</span>`;
        }
        return `
        <div class="mes${ym === hoje.slice(0, 7) ? " mes-atual" : ""}">
          <h4>${MESES[m - 1]}</h4>
          <div class="grade">${["D", "S", "T", "Q", "Q", "S", "S"].map((l) => `<span class="cw">${l}</span>`).join("")}${cells}</div>
        </div>`;
      }).join("");

      const usados = [...new Set(evs.map((e) => e.tipo))];
      $("cal-legenda").innerHTML = usados.map((t) => `<li><span class="sw t-${esc(t)}"></span>${esc(TIPOS[t] || t)}</li>`).join("");
    }

    // lista
    const lista = evs.filter((e) => mostrarPassados || e.fimK >= hoje);
    $("cal-lista").innerHTML = lista.length ? lista.map((e) => {
      const st = statusEv(e, hoje);
      return `
      <li class="ev ${st.cls}">
        <span class="sw t-${esc(e.tipo)}" aria-hidden="true"></span>
        <span class="ev-dt">${periodoTxt(e)}</span>
        <span class="ev-t">${esc(e.titulo)}</span>
        <span class="ev-st">${st.txt}</span>
      </li>`;
    }).join("") : `<li class="ev vazio-lista">Nenhum evento pendente neste semestre. Bom descanso! 🌴</li>`;
    const pend = evs.filter((e) => e.fimK < hoje).length;
    $("cal-toggle").textContent = mostrarPassados ? "Ocultar encerrados" : `Mostrar encerrados (${pend})`;
    $("cal-toggle").setAttribute("aria-pressed", String(mostrarPassados));
    $("cal-toggle").hidden = pend === 0;
  }

  /* ---------- horário das aulas ---------- */

  const HORS = C.horarios || {};
  const DIAS = [["seg", "Segunda", 1], ["ter", "Terça", 2], ["qua", "Quarta", 3], ["qui", "Quinta", 4], ["sex", "Sexta", 5]];
  const hm = (t) => t.replace(":", "h");
  let horAtual = null;

  function proximaAula(H, sem, now) {
    if (!sem) return null;
    const hoje = dayKey(now);
    const agoraMin = (() => { const d = new Date(now.getTime() - 3 * 36e5); return d.getUTCHours() * 60 + d.getUTCMinutes(); })();
    const ini = dayKey(sem.ini), fim = dayKey(sem.fim);
    for (let i = 0; i < 21; i++) {
      const k = addDays(hoje, i);
      if (k < ini) continue;
      if (k > fim) return null;
      const dia = DIAS.find((d) => d[2] === dowOf(k));
      if (!dia || FERIADOS.has(k)) continue;
      const aulas = H.grade[dia[0]] || [];
      for (let b = 0; b < H.blocos.length; b++) {
        if (!aulas[b]) continue;
        const [h, m] = H.blocos[b].inicio.split(":").map(Number);
        const fimBloco = b + 1 < H.blocos.length ? (() => { const [h2, m2] = H.blocos[b + 1].inicio.split(":").map(Number); return h2 * 60 + m2 - 20; })() : h * 60 + m + 90;
        if (i === 0 && agoraMin >= fimBloco) continue;
        const emAula = i === 0 && agoraMin >= h * 60 + m;
        return { k, i, b, disc: H.disciplinas[aulas[b]], emAula };
      }
    }
    return null;
  }

  function renderHorario(now) {
    const codigos = Object.keys(HORS).sort();
    if (!codigos.length) return;
    const sit = situacao(now);
    const alvo = sit.tipo === "aula" ? sit.sem.codigo : null;
    const cod = alvo && HORS[alvo] ? alvo : codigos.filter((c) => !alvo || c <= alvo).pop() || codigos[codigos.length - 1];
    const H = HORS[cod], sem = sems.find((s) => s.codigo === cod), hoje = dayKey(now);
    const emCurso = sem && now >= sem.ini && now <= sem.fim;
    $("hor-card").hidden = false;
    $("hor-sem").textContent = cod;
    $("hor-chip").textContent = `${H.turno} · ${H.periodo}`;

    const p = emCurso ? proximaAula(H, sem, now) : null;
    let txt;
    if (!emCurso) txt = sem && now > sem.fim ? `O semestre ${cod} foi encerrado. Este era o horário da turma.` : `Horário previsto para ${cod}.`;
    else if (!p) txt = "Não há mais aulas regulares previstas neste semestre.";
    else {
      const quando = p.i === 0 ? "hoje" : p.i === 1 ? "amanhã" : `${DOW[dowOf(p.k)]}, ${dd(p.k)}`;
      const quem = p.disc.professor ? ` · ${esc(p.disc.professor)}` : "";
      txt = p.emAula
        ? `<span class="hor-live">Em aula agora</span> <strong>${esc(p.disc.nome)}</strong>${quem}`
        : `Próxima aula: <strong>${esc(p.disc.nome)}</strong>${quem} · ${quando} às ${hm(H.blocos[p.b].inicio)}`;
    }
    $("hor-prox").innerHTML = txt;

    const assinatura = cod + hoje + (p ? p.k + p.b : "");
    if (horAtual === assinatura) return;
    horAtual = assinatura;
    const diaHoje = emCurso ? (DIAS.find((d) => d[2] === dowOf(hoje)) || [])[0] : null;
    const cel = (id, b, dia) => {
      if (!id) return `<td class="hor-vazio">—</td>`;
      const d = H.disciplinas[id];
      const prox = p && p.b === b && DIAS.find((x) => x[2] === dowOf(p.k))[0] === dia && p.i === 0;
      return `<td class="${dia === diaHoje ? "hoje" : ""}${prox ? " prox" : ""}"><strong>${esc(d.nome)}</strong>${d.professor ? `<small>${esc(d.professor)}</small>` : ""}</td>`;
    };
    const linhas = H.blocos.map((bl, b) => `
        <tr>
          <th scope="row">${hm(bl.inicio)}<small>${esc(bl.aulas)}</small></th>
          ${DIAS.map(([id]) => cel((H.grade[id] || [])[b], b, id)).join("")}
        </tr>${b === 0 && H.intervalo ? `<tr class="hor-int"><th scope="row">${esc(H.intervalo)}</th><td colspan="5">Intervalo</td></tr>` : ""}`).join("");
    const tabela = `
      <table class="hor-tab">
        <thead><tr><th scope="col">Horário</th>${DIAS.map(([id, nome]) => `<th scope="col" class="${id === diaHoje ? "hoje" : ""}">${nome}${id === diaHoje ? " <em>hoje</em>" : ""}</th>`).join("")}</tr></thead>
        <tbody>${linhas}</tbody>
      </table>`;
    const lista = DIAS.map(([id, nome]) => `
      <div class="hor-dia${id === diaHoje ? " hoje" : ""}">
        <h4>${nome}${id === diaHoje ? " <em>hoje</em>" : ""}</h4>
        ${H.blocos.map((bl, b) => { const x = (H.grade[id] || [])[b]; if (!x) return ""; const d = H.disciplinas[x]; return `<p><span>${hm(bl.inicio)}</span><strong>${esc(d.nome)}</strong>${d.professor ? `<small>${esc(d.professor)}</small>` : ""}</p>`; }).join("")}
      </div>`).join("");
    $("hor-grade").innerHTML = tabela + `<div class="hor-lista">${lista}</div>`;

    $("hor-disc").innerHTML = Object.entries(H.disciplinas).map(([id, d]) => {
      const dias = DIAS.filter(([dia]) => (H.grade[dia] || []).includes(id)).map(([, nome]) => nome.slice(0, 3).toLowerCase());
      return `<li><strong>${esc(d.nome)}</strong><span>${d.professor ? esc(d.professor) : "Professor(a) não informado(a) no horário"}</span><small>${esc(d.ch)} · ${dias.join(", ")}</small></li>`;
    }).join("");
  }

  function baixarICS() {
    const esc_ = escolherCalendario(new Date());
    if (!esc_) return;
    const { cod } = esc_;
    const stamp = new Date().toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z";
    const icsTxt = (t) => String(t).replace(/[\\,;]/g, (c) => "\\" + c);
    const linhas = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Direito " + C.turma + "//Calendario " + cod + "//PT", "CALSCALE:GREGORIAN", "X-WR-CALNAME:" + icsTxt(`${C.curso} ${C.turma} · Calendário ${cod}`), "X-WR-TIMEZONE:America/Fortaleza"];
    calEventos[cod].forEach((e, i) => {
      linhas.push("BEGIN:VEVENT",
        `UID:${cod}-${i}-${e.ini}@direito${C.turma}`,
        `DTSTAMP:${stamp}`,
        `DTSTART;VALUE=DATE:${e.ini.replace(/-/g, "")}`,
        `DTEND;VALUE=DATE:${addDays(e.fimK, 1).replace(/-/g, "")}`,
        `SUMMARY:${icsTxt(e.titulo)}`,
        `CATEGORIES:${icsTxt(TIPOS[e.tipo] || e.tipo)}`,
        "TRANSP:TRANSPARENT",
        "END:VEVENT");
    });
    linhas.push("END:VCALENDAR");
    const blob = new Blob([linhas.join("\r\n")], { type: "text/calendar;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `calendario-unific-${cod}.ics`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  function buildStatic() {
    $("eyebrow").textContent = `Turma ${C.turma} · ${C.curso} · ${total} semestres`;
    $("titulo").textContent = C.titulo;
    $("subtitulo").textContent = C.subtituloFim;
    $("data-fim").textContent = fmtLong.format(CURSO_FIM);
    document.title = `Contagem regressiva · ${C.curso} ${C.turma}`;

    $("timeline").innerHTML = sems.map((s) => `
      <li>
        <span class="dot">${s.n}</span>
        <span class="t-cod">${s.codigo}</span>
        <span class="t-dt">${fmtShort.format(s.ini)} – ${fmtShort.format(s.fim)}</span>
        ${s.oficial ? `<span class="badge-of" title="Datas do calendário oficial">oficial</span>` : ""}
      </li>`).join("");

    $("marcos").innerHTML = C.marcos.map((m) => {
      const s = sems[m.semestre - 1];
      const d = m.ponto === "inicio" ? s.ini : s.fim;
      return `
      <li data-ts="${d.getTime()}">
        <span class="m-check" aria-hidden="true"></span>
        <span class="m-body"><strong>${m.titulo}</strong><small>${fmtLong.format(d)}</small></span>
        <span class="m-status"></span>
      </li>`;
    }).join("");
  }

  /* ---------- tema ---------- */

  $("tema").addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("tema", next); } catch (e) {}
  });

  $("cal-toggle").addEventListener("click", () => { mostrarPassados = !mostrarPassados; renderCalendario(new Date()); });
  $("cal-ics").addEventListener("click", baixarICS);

  $("share").addEventListener("click", async () => {
    const dados = { title: document.title, text: `Quanto falta para a formatura da turma ${C.turma}?`, url: location.href };
    try {
      if (navigator.share) { await navigator.share(dados); return; }
      await navigator.clipboard.writeText(location.href);
      const b = $("share"); b.classList.add("ok"); b.title = "Link copiado!";
      setTimeout(() => { b.classList.remove("ok"); b.title = "Compartilhar"; }, 1800);
    } catch (e) {}
  });

  /* ---------- loop de atualização automática ---------- */

  let lastMinute = -1;
  function tick() {
    const now = new Date();
    renderCountdown(now);
    const minute = Math.floor(now.getTime() / 6e4);
    if (minute !== lastMinute) { lastMinute = minute; renderSlow(now); }
  }

  buildStatic();
  tick();
  // alinha o intervalo ao início de cada segundo
  setTimeout(() => { tick(); setInterval(tick, 1000); }, 1000 - (Date.now() % 1000));
  // ao voltar para a aba (ou desbloquear o celular), atualiza na hora
  document.addEventListener("visibilitychange", () => { if (!document.hidden) { lastMinute = -1; tick(); } });
})();
