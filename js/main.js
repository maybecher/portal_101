/* ==========================================================================
   SENAI Roberto Simonsen para Empresas
   JavaScript puro, sem dependências.
   ========================================================================== */

/* --------------------------------------------------------------------------
   CONTATO — preencha para exibir WhatsApp e e-mail na seção de contato.
   Deixe vazio ('') para esconder.
   whatsapp: só números com DDI e DDD, ex.: '5511999999999'
   -------------------------------------------------------------------------- */
const CONTATO = {
  whatsapp: '',
  email: ''
};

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

  /* ---------- Imagens ausentes: fundo neutro em vez de ícone quebrado ---------- */
  $$('[data-img] img').forEach(img => {
    const holder = img.closest('[data-img]');
    const fail = () => holder.classList.add('img-missing');
    if (img.complete && img.naturalWidth === 0) fail();
    img.addEventListener('error', fail);
  });

  /* ---------- Contatos opcionais ---------- */
  if (CONTATO.whatsapp) {
    const li = $('[data-contact="whatsapp"]');
    const a = $('a', li);
    const digits = CONTATO.whatsapp.replace(/\D/g, '');
    a.href = 'https://wa.me/' + digits + '?text=' +
      encodeURIComponent('Olá! Sou de uma empresa e gostaria de falar sobre as soluções do SENAI Roberto Simonsen.');
    const local = digits.replace(/^55/, '');
    a.textContent = local.length === 11
      ? '(' + local.slice(0, 2) + ') ' + local.slice(2, 7) + '-' + local.slice(7)
      : CONTATO.whatsapp;
    li.hidden = false;
  }
  if (CONTATO.email) {
    const li = $('[data-contact="email"]');
    const a = $('a', li);
    a.href = 'mailto:' + CONTATO.email;
    a.textContent = CONTATO.email;
    li.hidden = false;
  }

  /* ---------- Sincroniza contagens FIC com o array ---------- */
  const ficMap = Object.fromEntries(FIC_AREAS.map(a => [a.id, a]));
  const ficTotal = FIC_AREAS.reduce((sum, a) => sum + a.cursos.length, 0);
  $$('.fic__card').forEach(card => {
    const area = ficMap[card.dataset.area];
    if (!area) return;
    const n = area.cursos.length;
    $('[data-fic-count]', card).textContent = n;
    card.setAttribute('aria-label', `${area.nome}: ${n} cursos. Ver lista completa`);
  });
  $$('[data-fic-total]').forEach(el => {
    el.textContent = ficTotal;
    if (el.dataset.count) el.dataset.count = ficTotal;
  });
  $$('[data-fic-areas]').forEach(el => { el.textContent = FIC_AREAS.length; });

  /* ---------- Header e barra de progresso ---------- */
  const header = $('.header');
  const bar = $('.progress__bar');
  let ticking = false;
  function onScroll() {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`;
    header.classList.toggle('is-scrolled', y > 24);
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
  window.matchMedia('(min-width: 961px)').addEventListener('change', e => { if (e.matches) setMenu(false); });

  /* ---------- Scroll spy (subseções de soluções acendem "Soluções") ---------- */
  const links = $$('.nav__link');
  const groups = { aprendizes: 'solucoes', tecnicos: 'solucoes', treinamento: 'solucoes', servicos: 'solucoes' };
  const spy = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const id = groups[entry.target.id] || entry.target.id;
      links.forEach(l => {
        const on = l.getAttribute('href') === '#' + id;
        l.classList.toggle('is-active', on);
        if (on) l.setAttribute('aria-current', 'true'); else l.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  $$('main section[id]').forEach(s => spy.observe(s));

  /* ---------- Contadores ---------- */
  function format(value, el) {
    const dec = parseInt(el.dataset.decimals || '0', 10);
    const num = value.toLocaleString('pt-BR', { minimumFractionDigits: dec, maximumFractionDigits: dec });
    return (el.dataset.prefix || '') + num + (el.dataset.suffix || '');
  }
  function runCounter(el) {
    const target = parseFloat(el.dataset.count);
    const start = performance.now();
    const step = now => {
      const t = Math.min((now - start) / 1400, 1);
      el.textContent = format(target * (1 - Math.pow(1 - t, 3)), el);
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  /* ---------- Reveal + stagger + contadores ---------- */
  $$('[data-stagger]').forEach(group => {
    $$('[data-reveal]', group).forEach((el, i) => el.style.setProperty('--d', `${i * 80}ms`));
  });
  const reveals = $$('[data-reveal]');
  const counters = $$('[data-count]');

  if (reduceMotion || !('IntersectionObserver' in window)) {
    reveals.forEach(el => el.classList.add('is-visible'));
  } else {
    const revealObs = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(el => revealObs.observe(el));

    const countObs = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        runCounter(entry.target);
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.6 });
    counters.forEach(el => { el.textContent = format(0, el); countObs.observe(el); });
  }

  /* ---------- Vetores (engrenagens e listras) desenhados ao entrar na tela ---------- */
  const vectors = $$('.vec-gear, .vec-ticks').filter(el => !el.closest('.hero'));
  if (reduceMotion || !('IntersectionObserver' in window)) {
    vectors.forEach(el => el.classList.add('is-drawn'));
  } else {
    const vecObs = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-drawn');
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.2 });
    vectors.forEach(el => vecObs.observe(el));
  }

  /* ---------- Modal dos cursos FIC ---------- */
  const modal = $('#fic-modal');
  const box = $('.modal__box', modal);
  let lastFocus = null;
  let closeTimer = null;

  function openModal(area, trigger) {
    clearTimeout(closeTimer);
    lastFocus = trigger;
    $('#modal-title').textContent = area.nome;
    $('#modal-count').textContent = `${area.cursos.length} cursos`;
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
  $$('.fic__card').forEach(card => card.addEventListener('click', () => {
    const area = ficMap[card.dataset.area];
    if (area) openModal(area, card);
  }));
  $$('[data-close]', modal).forEach(el => el.addEventListener('click', () => closeModal(!el.matches('a'))));
  modal.addEventListener('keydown', e => {
    if (e.key === 'Escape') { e.preventDefault(); closeModal(); return; }
    if (e.key !== 'Tab') return;
    const f = $$('a[href], button:not([disabled])', box);
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  /* ---------- Botões que pré-selecionam a necessidade no formulário ---------- */
  const select = $('#f-interesse');
  $$('[data-interest]').forEach(a => a.addEventListener('click', () => { select.value = a.dataset.interest; }));

  /* ---------- Formulário de contato ---------- */
  const form = $('#contact-form');
  const fields = $$('input, select, textarea', form);

  function setError(input, msg) {
    $('#' + input.getAttribute('aria-describedby')).textContent = msg;
    input.setAttribute('aria-invalid', msg ? 'true' : 'false');
    return !msg;
  }
  function validate(input) {
    const v = input.value.trim();
    switch (input.name) {
      case 'nome': return setError(input, v.length < 2 ? 'Informe seu nome.' : '');
      case 'empresa': return setError(input, v.length < 2 ? 'Informe o nome da empresa.' : '');
      case 'email':
        if (!v) return setError(input, 'Informe seu e-mail.');
        return setError(input, /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? '' : 'Digite um e-mail válido.');
      case 'telefone': {
        const d = v.replace(/\D/g, '');
        return setError(input, d.length < 10 || d.length > 11 ? 'Informe um telefone com DDD.' : '');
      }
      case 'interesse': return setError(input, v ? '' : 'Selecione uma opção.');
      default: return true;
    }
  }
  fields.forEach(f => {
    f.addEventListener('blur', () => { if (f.value) validate(f); });
    f.addEventListener('input', () => { if (f.getAttribute('aria-invalid') === 'true') validate(f); });
  });

  // Máscara de telefone: (11) 90000-0000
  const tel = $('#f-telefone');
  tel.addEventListener('input', () => {
    let d = tel.value.replace(/\D/g, '').slice(0, 11);
    if (d.length > 10) d = `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
    else if (d.length > 6) d = `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
    else if (d.length > 2) d = `(${d.slice(0, 2)}) ${d.slice(2)}`;
    tel.value = d;
  });

  form.addEventListener('submit', async e => {
    e.preventDefault();
    const results = fields.map(validate);
    if (results.includes(false)) { fields[results.indexOf(false)].focus(); return; }

    /* ===== ENVIO DO FORMULÁRIO =====
       Sem backend por enquanto. Para enviar de verdade (ex.: Formspree):
       1. Crie o formulário em https://formspree.io e copie o endpoint.
       2. Troque o action do <form> em index.html por "https://formspree.io/f/SEU_ID".
       3. Descomente o bloco abaixo.

    try {
      const res = await fetch(form.action, {
        method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' }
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
