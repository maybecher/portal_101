/* ==========================================================================
   Portal de Parcerias — Escola SENAI Roberto Simonsen
   JavaScript puro, sem dependências.
   ========================================================================== */

/* --------------------------------------------------------------------------
   CURSOS FIC — edite aqui.
   A contagem de cada card e o total ("109 CURSOS") são calculados a partir
   destas listas automaticamente.
   -------------------------------------------------------------------------- */
const FIC_AREAS = [
  {
    id: 'tecnologia',
    nome: 'Tecnologia e IA',
    cursos: [
      'Programação em IA Generativa', 'IA em Nuvem – Google Cloud AI', 'IA em Nuvem – Microsoft AI-900',
      'AWS Cloud Practitioner', 'Data Science e Big Data', 'Implementação em Big Data', 'Programação em C#',
      'Lógica de Programação (EAD)', 'Ética na IA (EAD)', 'Desvendando a Blockchain (EAD)',
      'Design para Jogos Digitais', 'Power BI', 'Excel Básico (EAD)', 'Excel Completo', 'Excel Avançado',
      'Informática Básica', 'PowerPoint'
    ]
  },
  {
    id: 'mecanica',
    nome: 'Mecânica, CAD e Usinagem',
    cursos: [
      'AutoCAD 2D', 'AutoCAD 3D', 'SolidWorks', 'SolidWorks Avançado', 'SolidWorks Simulação',
      'Torneiro Mecânico', 'Ajustador Mecânico', 'Operador de Usinagem Convencional',
      'Torno CNC com Cabeçote Móvel', 'Eletroerosão a Fio', 'Desenhista Projetista de Ferramentas',
      'Ferramenteiro de Moldes para Plásticos', 'Metrologia Aplicada à Mecânica',
      'Hidráulica e Pneumática Industrial', 'Planejamento e Controle da Manutenção',
      'Administração da Manutenção', 'Programação e Impressão 3D', 'Soldagem de Manutenção',
      'Soldagem Eletrodo Revestido – Aço Carbono', 'Soldagem Eletrodo Revestido – Carbono e Inox'
    ]
  },
  {
    id: 'automacao',
    nome: 'Automação e Robótica',
    cursos: [
      'CLP Siemens – TIA Portal', 'CLP Siemens – TIA Portal Avançado', 'Controladores Lógicos Programáveis',
      'Integração de Robô e Periféricos com CLP', 'Fundamentos da Robótica Industrial', 'Inversores',
      'Automação Hidráulica Industrial', 'Redes Industriais para Indústria 4.0',
      'Fundamentos da Mecatrônica', 'Sistemas Supervisórios', 'Desvendando a Indústria 4.0 (EAD)'
    ]
  },
  {
    id: 'eletrica',
    nome: 'Elétrica e Eletrônica',
    cursos: [
      'Auxiliar de Eletricista', 'Eletricista Instalador', 'Eletricista Industrial',
      'Montador de Painéis Elétricos', 'Comandos Elétricos', 'Projeto de Painéis de Comando',
      'Projetos Elétricos em Edificações', 'Projetos Luminotécnicos', 'Desenho de Instalações Elétricas',
      'Automação Predial', 'Eletrônica Analógica', 'Acionamento Eletrônico de Máquinas'
    ]
  },
  {
    id: 'marcenaria',
    nome: 'Marcenaria e Mobiliário',
    cursos: [
      'Construtor de Móveis', 'Construtor de Móveis Avançado', 'Montagem e Desmontagem de Móveis',
      'Marcenaria sob Medida – Cozinhas', 'Marcenaria sob Medida – Dormitórios',
      'Marcenaria sob Medida – Banheiros', 'Móveis Clássicos', 'Laqueação de Móveis', 'Marchetaria',
      'Tapeceiro', 'Construtor de Sofá Retrátil', 'Desenhista Técnico de Móveis', 'Promob',
      'Centro de Usinagem CNC para Marcenaria'
    ]
  },
  {
    id: 'quimica',
    nome: 'Química e Laboratório',
    cursos: [
      'Análise Instrumental', 'Cromatografia Gasosa', 'Cromatografia Líquida – HPLC',
      'Boas Práticas de Laboratório', 'Análises Físico-Químicas', 'Espectroscopia de Absorção Atômica',
      'Preparo de Soluções Analíticas', 'Ensaios em Insumos Farmacêuticos',
      'Extração de Produtos Naturais', 'Preparação de Cosméticos', 'Operador de Produção Química',
      'Auxiliar de Laboratório'
    ]
  },
  {
    id: 'gestao',
    nome: 'Gestão, Logística e Qualidade',
    cursos: [
      'Auxiliar Administrativo', 'Assistente de Recursos Humanos', 'Analista de Recursos Humanos',
      'Auxiliar de Almoxarife', 'Auxiliar de Produção', 'Operador de Logística', 'Controle de Produção',
      'Assistente de Controle da Qualidade', 'Inspetor de Qualidade', 'Gestão de Projetos na Indústria (EAD)',
      'Estilos de Gestão e Liderança (EAD)', 'Empreender SENAI (EAD)', 'LGPD (EAD)', 'Logística Integrada (EAD)'
    ]
  },
  {
    id: 'gas',
    nome: 'Gás e Energia',
    cursos: [
      'Gasista de Ligação', 'Instalador Predial de Tubulações a Gás', 'Inspetor de Instalação de Gases',
      'Manutenção de Aquecedores a Gás', 'Instalação de Aquecedor Solar'
    ]
  },
  {
    id: 'seguranca',
    nome: 'Segurança do Trabalho',
    cursos: [
      'NR-10 – Segurança em Eletricidade', 'NR-10 – Reciclagem', 'NR-35 – Trabalho em Altura',
      'Segurança no Sistema Elétrico de Potência'
    ]
  }
];

(function () {
  'use strict';

  const $ = (s, ctx = document) => ctx.querySelector(s);
  const $$ = (s, ctx = document) => Array.from(ctx.querySelectorAll(s));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Imagens ausentes: mostra fundo neutro em vez de ícone quebrado ---------- */
  $$('[data-img] img').forEach(img => {
    const holder = img.closest('[data-img]');
    const fail = () => holder.classList.add('img-missing');
    if (img.complete && img.naturalWidth === 0) fail();
    img.addEventListener('error', fail);
  });

  /* ---------- Sincroniza contagens FIC com o array ---------- */
  const ficMap = Object.fromEntries(FIC_AREAS.map(a => [a.id, a]));
  let ficTotal = 0;
  FIC_AREAS.forEach(a => { ficTotal += a.cursos.length; });
  $$('.fic__card').forEach(card => {
    const area = ficMap[card.dataset.area];
    if (!area) return;
    const n = area.cursos.length;
    const el = $('[data-fic-count]', card);
    el.textContent = n;
    el.dataset.count = n;
    card.setAttribute('aria-label', `${area.nome}: ${n} cursos. Ver lista completa`);
  });
  const totalEl = $('[data-fic-total]');
  if (totalEl) { totalEl.dataset.count = ficTotal; totalEl.textContent = ficTotal; }
  const areasEl = $('[data-fic-areas]');
  if (areasEl) areasEl.textContent = FIC_AREAS.length;

  /* ---------- Header, barra de progresso e parallax (um único rAF) ---------- */
  const header = $('.header');
  const bar = $('.progress__bar');
  const parallax = $('.hero__parallax');
  const hero = $('.hero');
  let ticking = false;

  function onScroll() {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`;
    header.classList.toggle('is-scrolled', y > 40);
    if (!reduceMotion && parallax && y < hero.offsetHeight) {
      parallax.style.transform = `translate3d(0, ${y * 0.18}px, 0)`;
    }
    ticking = false;
  }
  window.addEventListener('scroll', () => {
    if (!ticking) { requestAnimationFrame(onScroll); ticking = true; }
  }, { passive: true });
  onScroll();

  /* ---------- Menu mobile ---------- */
  const toggle = $('.nav-toggle');
  const nav = $('#menu');
  function setMenu(open) {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    nav.classList.toggle('is-open', open);
    document.body.classList.toggle('no-scroll', open);
  }
  toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  $$('a', nav).forEach(a => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) { setMenu(false); toggle.focus(); }
  });
  window.matchMedia('(min-width: 981px)').addEventListener('change', e => { if (e.matches) setMenu(false); });

  /* ---------- Scroll spy ---------- */
  const links = $$('.nav__link');
  const linkFor = id => links.find(l => l.getAttribute('href') === '#' + id);
  const spy = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      links.forEach(l => { l.classList.remove('is-active'); l.removeAttribute('aria-current'); });
      const link = linkFor(entry.target.id);
      if (link) { link.classList.add('is-active'); link.setAttribute('aria-current', 'true'); }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  $$('main section[id]').forEach(s => spy.observe(s));

  /* ---------- Contadores ---------- */
  function format(value, el) {
    const dec = parseInt(el.dataset.decimals || '0', 10);
    const group = el.dataset.group !== 'false';
    const num = value.toLocaleString('pt-BR', {
      minimumFractionDigits: dec, maximumFractionDigits: dec, useGrouping: group
    });
    return (el.dataset.prefix || '') + num + (el.dataset.suffix || '');
  }
  function runCounter(el) {
    if (el.dataset.done) return;
    el.dataset.done = '1';
    const target = parseFloat(el.dataset.count);
    if (reduceMotion) { el.textContent = format(target, el); return; }
    const duration = target > 999 ? 2000 : 1600;
    const start = performance.now();
    const step = now => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = format(target * eased, el);
      if (t < 1) requestAnimationFrame(step);
    };
    el.textContent = format(0, el);
    requestAnimationFrame(step);
  }

  /* ---------- Reveal + stagger + gráficos + contadores ---------- */
  $$('[data-stagger]').forEach(group => {
    $$('[data-reveal]', group).forEach((el, i) => el.style.setProperty('--d', `${i * 80}ms`));
  });

  const counters = $$('[data-count]');
  const charts = $$('[data-chart]');
  const reveals = $$('[data-reveal]');

  if (reduceMotion || !('IntersectionObserver' in window)) {
    reveals.forEach(el => el.classList.add('is-visible'));
    charts.forEach(el => el.classList.add('is-in'));
    counters.forEach(el => { el.dataset.done = '1'; el.textContent = format(parseFloat(el.dataset.count), el); });
  } else {
    const revealObs = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(el => revealObs.observe(el));

    const chartObs = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        // pequeno atraso para o card terminar de entrar antes do gráfico crescer
        setTimeout(() => entry.target.classList.add('is-in'), 250);
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.35 });
    charts.forEach(el => chartObs.observe(el));

    const countObs = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        runCounter(entry.target);
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.6 });
    counters.forEach(el => {
      el.textContent = format(0, el);
      countObs.observe(el);
    });
  }

  /* ---------- Tooltip dos gráficos ---------- */
  const tip = $('.tooltip');
  function placeTip(x, y) {
    const w = tip.offsetWidth, h = tip.offsetHeight;
    let left = x + 16, top = y - h - 14;
    if (left + w > window.innerWidth - 8) left = x - w - 16;
    if (top < 8) top = y + 20;
    tip.style.transform = `translate3d(${Math.max(8, left)}px, ${top}px, 0)`;
  }
  function showTip(el) { tip.textContent = el.dataset.tip; tip.classList.add('is-visible'); }
  function hideTip() { tip.classList.remove('is-visible'); }
  $$('[data-tip]').forEach(el => {
    el.addEventListener('mouseenter', e => { showTip(el); placeTip(e.clientX, e.clientY); });
    el.addEventListener('mousemove', e => placeTip(e.clientX, e.clientY));
    el.addEventListener('mouseleave', hideTip);
    el.addEventListener('focus', () => {
      showTip(el);
      const r = el.getBoundingClientRect();
      placeTip(r.left + r.width / 2, r.top);
    });
    el.addEventListener('blur', hideTip);
  });
  window.addEventListener('scroll', hideTip, { passive: true });

  /* ---------- Modal dos cursos FIC ---------- */
  const modal = $('#fic-modal');
  const box = $('.modal__box', modal);
  let lastFocus = null;
  let closeTimer = null;

  function focusables() {
    return $$('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])', box);
  }
  function openModal(area, trigger) {
    clearTimeout(closeTimer);
    lastFocus = trigger;
    $('#modal-title').textContent = area.nome;
    $('#modal-count').textContent = `${area.cursos.length} cursos FIC`;
    const list = $('#modal-list');
    list.innerHTML = '';
    area.cursos.forEach(c => { const li = document.createElement('li'); li.textContent = c; list.appendChild(li); });
    modal.hidden = false;
    document.body.classList.add('no-scroll');
    requestAnimationFrame(() => requestAnimationFrame(() => modal.classList.add('is-open')));
    $('.modal__close', modal).focus();
  }
  function closeModal(returnFocus = true) {
    modal.classList.remove('is-open');
    document.body.classList.remove('no-scroll');
    closeTimer = setTimeout(() => { modal.hidden = true; }, reduceMotion ? 0 : 350);
    if (returnFocus && lastFocus) lastFocus.focus();
  }
  $$('.fic__card').forEach(card => {
    card.addEventListener('click', () => {
      const area = ficMap[card.dataset.area];
      if (area) openModal(area, card);
    });
  });
  $$('[data-close]', modal).forEach(el => el.addEventListener('click', () => {
    closeModal(!el.matches('a'));
  }));
  modal.addEventListener('keydown', e => {
    if (e.key === 'Escape') { e.preventDefault(); closeModal(); return; }
    if (e.key !== 'Tab') return;
    const f = focusables();
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  /* ---------- Links que pré-selecionam o interesse no formulário ---------- */
  const select = $('#f-interesse');
  $$('[data-interest]').forEach(a => a.addEventListener('click', () => {
    select.value = a.dataset.interest;
  }));

  /* ---------- Formulário de contato ---------- */
  const form = $('#contact-form');
  const FREE_DOMAINS = ['gmail.com', 'hotmail.com', 'outlook.com', 'yahoo.com', 'yahoo.com.br',
    'bol.com.br', 'uol.com.br', 'live.com', 'icloud.com', 'terra.com.br'];

  function setError(input, msg) {
    const err = $('#' + input.getAttribute('aria-describedby'));
    err.textContent = msg;
    input.setAttribute('aria-invalid', msg ? 'true' : 'false');
    return !msg;
  }
  function validate(input) {
    const v = input.value.trim();
    if (input.name === 'empresa') {
      return setError(input, v.length < 2 ? 'Informe o nome da empresa.' : '');
    }
    if (input.name === 'email') {
      if (!v) return setError(input, 'Informe seu e-mail corporativo.');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return setError(input, 'Digite um e-mail válido.');
      const domain = v.split('@')[1].toLowerCase();
      if (FREE_DOMAINS.includes(domain)) return setError(input, 'Use o e-mail da empresa (não pessoal).');
      return setError(input, '');
    }
    if (input.name === 'interesse') {
      return setError(input, !v ? 'Selecione um interesse.' : '');
    }
    return true;
  }
  const fields = $$('input, select', form);
  fields.forEach(f => {
    f.addEventListener('blur', () => { if (f.value) validate(f); });
    f.addEventListener('input', () => { if (f.getAttribute('aria-invalid') === 'true') validate(f); });
  });

  form.addEventListener('submit', async e => {
    e.preventDefault();
    const results = fields.map(validate);
    if (results.includes(false)) {
      fields[results.indexOf(false)].focus();
      return;
    }

    /* ===== ENVIO DO FORMULÁRIO =====
       Sem backend por enquanto. Para enviar de verdade (ex.: Formspree):
       1. Crie o formulário em https://formspree.io e copie o endpoint.
       2. Troque o action do <form> em index.html por "https://formspree.io/f/SEU_ID".
       3. Descomente o bloco abaixo.

    try {
      const res = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' }
      });
      if (!res.ok) throw new Error('Falha no envio');
    } catch (err) {
      alert('Não foi possível enviar agora. Tente novamente ou ligue (11) 3322-5000.');
      return;
    }
    */

    const success = $('.form__success', form);
    success.hidden = false;
    success.focus();
    form.reset();
  });
})();
