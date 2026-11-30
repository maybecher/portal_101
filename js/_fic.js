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

