// Conteúdo do portfólio, baseado no CV.
// Não inclua dados confidenciais dos projetos.

export const profile = {
  name: 'Izaura Magalhães',
  title: 'Project Manager',
  positioning: 'Project Manager em produtos digitais e IA',
  headline:
    'Organizo pessoas, processos e tecnologia para entregar projetos digitais de ponta a ponta.',
  summary:
    'Quase 6 anos em tecnologia, da QA à gestão de projetos, liderando equipes multidisciplinares em SaaS, inteligência artificial e transformação digital.',
  email: 'izauradangela@gmail.com',
  linkedin: 'https://www.linkedin.com/in/izauramag',
  location: 'João Pessoa, PB',
  relocation: 'Disponibilidade para mudança para São Paulo, SP',
}

export const about = [
  'Tenho quase 6 anos de experiência em tecnologia. Comecei em QA, onde desenvolvi o olhar para qualidade, detalhes e riscos, e evoluí para a gestão de projetos, atuando na interface entre negócio e equipes técnicas.',
  'Combino práticas ágeis e tradicionais para garantir entregas alinhadas aos objetivos do projeto: planejamento e acompanhamento de cronogramas, organização de escopo, priorização de demandas, gestão de stakeholders e alinhamento com clientes.',
  'Tenho vivência em projetos nacionais e internacionais, produtos digitais e iniciativas de inovação com IA.',
]

export const journey = [
  { label: 'Gestão de projetos', text: 'Planejamento, stakeholders e entregas ponta a ponta.' },
  { label: 'QA', text: 'Qualidade, testes e visão de risco.' },
  { label: 'Desenvolvimento e dados', text: 'Formação em Ciência da Computação e visão técnica para dialogar com times de desenvolvimento e dados.' },
]

export const education = [
  'MBA em Gestão de Projetos e Metodologias Ágeis, Anhanguera Educacional (2026)',
  'Bacharelado em Ciência da Computação, UFPB (2021)',
]

export const recognitions = [
  '1º lugar em Melhor Projeto e 1º lugar em Voto Popular, Innovative Projects Challenge 2026 (Amparo Maria)',
  'Apple App Store Award: iPad App do Ano 2024 (Music.ai)',
]

export interface Project {
  slug: string
  name: string
  tagline: string
  category: string
  highlights: string[]
  facts: [string, string][]
  tags: string[]
  images: string[]
  link?: { label: string; url: string }
  context: string
  objective: string
  role: string
  challenges: string[]
  execution: string[]
  results: string[]
}


export const projects: Project[] = [
  {
    slug: 'moises-ai',
    facts: [['Papel', 'Project Coordinator'], ['Período', '04/2024 a 03/2025'], ['Escopo', 'Produto web, growth e suporte'], ['Destaque', '+50% de retorno à feature via anúncio']],
    category: 'Product & Project Management | AI | SaaS',
    highlights: ['Coordenação de squads.', 'CMS de comunicação in-app.', 'Padronização de tracking.', 'A/B testing e feature flags.'],
    images: [
      '/projects/moises-ai/01.png',
      '/projects/moises-ai/02.png',
      '/projects/moises-ai/03.png',
      '/projects/moises-ai/04.png',
    ],
    name: 'Moises.ai',
    tagline: 'Gestão de projetos em uma plataforma de música com IA.',
    tags: ['IA', 'SaaS', 'Squads', 'Dados'],
    context:
      'Music.ai (aplicativo Moises): empresa multinacional de tecnologia, com aplicativo de mais de 70 milhões de usuários.',
    objective: 'Variava conforme a iniciativa. Em lançamentos de features e de um novo plano de pagamento, o foco era a adoção por novos usuários e o aumento de receita. No acompanhamento do suporte, mitigar erros e reclamações, priorizá-los e manter um tracking que evitasse problemas críticos no ar. No CMS de feature announcements, aumentar o conhecimento e o retorno dos usuários às features.',
    role: 'Project Coordinator na Music.ai (04/2024 a 03/2025), após atuar como Engenheira de QA Sênior (07/2022 a 04/2024). Integrante do time de produto, atuando principalmente com o time web: ponte entre backend e mobile, participação em ações com design, recebimento e entrega de demandas de growth e acompanhamento do time de customer support para transformar reclamações em melhorias.',
    challenges: [
      'Alinhar prioridades entre múltiplas áreas e OKRs.',
      'Trabalhar com times e stakeholders internacionais em português e inglês.',
    ],
    execution: [
      'Planejamento de prioridades, cerimônias ágeis e remoção de bloqueios.',
      'Criação, para o time de CS, de uma estrutura em que um bot envia ao Slack os trending topics do Zendesk, para o time de produto acompanhar o que os usuários reportam.',
      'Acompanhamento de entregas e releases no Jira e no Linear, com controle de rollout por feature flags.',
      'Padronização de event tracking com PostHog e BigQuery e implementação de A/B testing para apoiar decisões baseadas em dados.',
    ],
    results: [
      'Entrega de CMS para anúncios e comunicados no aplicativo, reduzindo a dependência contínua de engenharia.',
      'Feature announcements: aumento de mais de 50% no retorno à feature após o primeiro clique via anúncio, e a maioria dos usuários que recebeu o anúncio clicou no call to action e conheceu a feature.',
      'Apple App Store Award: iPad App do Ano 2024 (Music.ai).',
    ],
  },
  {
    slug: 'amparo-maria',
    facts: [['Papel', 'Gerente de Projetos Sênior (freelance)'], ['Período', 'Desde 04/2025'], ['Escopo', 'App iOS e Android, do zero'], ['Destaque', '1º lugar em Melhor Projeto e Voto Popular']],
    category: 'Project Management | GovTech | IA | Impacto social',
    highlights: ['Construção do zero.', 'Gestão de equipe e stakeholders.', 'Planejamento de sprints e entregas.', 'Resultado: dois primeiros lugares em premiação.'],
    images: [
      '/projects/amparo-maria/01.png',
      '/projects/amparo-maria/02.png',
      '/projects/amparo-maria/03.png',
      '/projects/amparo-maria/04.png',
    ],
    name: 'Amparo Maria',
    tagline: 'Aplicativo de segurança e proteção para mulheres.',
    tags: ['Produto digital', 'iOS e Android', 'Setor público', 'Premiado'],
    context:
      'Aplicativo mobile de segurança e proteção para mulheres, desenvolvido em parceria com a Secretaria da Mulher de João Pessoa.',
    objective:
      'Ser o aplicativo central da Secretaria da Mulher de João Pessoa: atender e proteger não só as mulheres com medida protetiva acompanhadas pela Ronda Maria da Penha, mas também funcionar como canal de informação e de agendamento dos serviços do Centro de Referência da Mulher da prefeitura.',
    role: 'Gerente de Projetos Sênior (freelance), desde 04/2025. Gestão da entrega e organização do trabalho de uma equipe técnica multidisciplinar no desenvolvimento do aplicativo iOS e Android, desde a concepção.',
    challenges: [
      'Alinhar requisitos e feedbacks entre usuárias, equipe técnica e a Secretaria.',
      'Trabalhar um tema extremamente sensível: o produto lida com segurança e com vidas, e não há margem para falhas em situações de emergência.',
      'Exigência de análise, estudo e testes muito criteriosos antes de cada entrega, com validação contínua junto à Secretaria e às usuárias.',
      'Equilibrar prazo e qualidade, garantindo que cada decisão de produto fosse bem fundamentada.',
    ],
    execution: [
      'Levantamento e documentação de requisitos junto à Secretaria, à equipe técnica e às usuárias.',
      'Planejamento de sprints, distribuição de tarefas e acompanhamento de prazos e progresso.',
      'Entrevistas com usuários, reuniões com stakeholders e apresentação de resultados.',
      'Treinamento para implantação e validação do produto a cada iteração.',
    ],
    results: [
      'Primeira fase entregue no prazo, com versão funcional validada em ambiente de teste controlado.',
      '1º lugar em Melhor Projeto e em Voto Popular no Innovative Projects Challenge 2026.',
    ],
  },
  {
    slug: 'rentai',
    facts: [['Papel', 'Project Manager Specialist (freelance)'], ['Período', 'Desde 04/2026'], ['Escopo', '7 instituições, 7 WPs, 43 entregas'], ['Destaque', '1º Workshop de Resultados Parciais']],
    category: 'Project Management | HealthTech',
    highlights: ['Gestão de 7 instituições.', '7 Work Packages.', 'Monitoramento de 43 entregas.', 'Gestão de requisitos e dependências.'],
    images: [
      '/projects/rentai/01.png',
      '/projects/rentai/02.png',
      '/projects/rentai/03.png',
      '/projects/rentai/04.png',
    ],
    name: 'ReNTAI',
    tagline: 'Coordenação de um projeto nacional de saúde digital com múltiplas instituições.',
    tags: ['Saúde digital', 'Sete instituições', 'Coordenação'],
    context:
      'Projeto CLUSTER-19: projeto nacional de saúde digital, com sete instituições participantes e duração de 24 meses.',
    objective: 'Desenvolver, validar e implantar uma rede nacional integrada de telessaúde avançada, com diagnóstico e monitoramento inteligentes, para ampliar o acesso a cuidados especializados de alta complexidade. A rede usa inteligência artificial para melhorar a precisão dos diagnósticos e tecnologias convergentes para aumentar a capacidade de resposta do SUS, de forma que as soluções sejam incorporadas ao próprio SUS.',
    role: 'Project Manager Specialist (freelance), desde 04/2026. Coordenação das atividades de desenvolvimento, conectando necessidades institucionais e equipes técnicas.',
    challenges: [
      'Alinhar expectativas e prioridades entre sete instituições.',
      'Gerenciar dependências e impedimentos entre 7 Work Packages.',
    ],
    execution: [
      'Planejamento e acompanhamento de cronograma, escopo, prioridades, dependências e impedimentos.',
      'Reuniões semanais, registro de decisões e elaboração de especificações funcionais.',
      'Levantamento de requisitos com a equipe da FOUSP e elaboração de PRD.',
    ],
    results: [
      'Acompanhamento de 7 Work Packages e monitoramento de 43 entregas previstas.',
      '1º Workshop de Resultados Parciais (09/12, FOUSP/USP): apresentação dos resultados do WP da UFPB, com vídeo preparado pela equipe, e troca com as equipes das demais instituições. O projeto segue em desenvolvimento (primeiros 6 meses concluídos).',
    ],
  },
  {
    slug: 'vlibras',
    facts: [['Papel', 'Líder de Desenvolvimento'], ['Período', '01/2021 a 12/2021'], ['Escopo', 'Avatares, app, plugin e WikiLibras'], ['Destaque', 'Novo avatar infantil Guga']],
    category: 'Development Leadership | Acessibilidade | GovTech',
    highlights: ['Liderança de desenvolvimento por 1 ano.', 'Remodelação dos avatares Ícaro e Hozana.', 'Criação do avatar infantil Guga.', 'Criação do Libraskê, karaokê em Libras.'],
    images: ['/projects/vlibras/01.png', '/projects/vlibras/02.png', '/projects/vlibras/03.png'],
    link: { label: 'Conheça o VLibras no site do Governo Federal', url: 'https://www.gov.br/governodigital/pt-br/acessibilidade-e-usuario/vlibras' },
    name: 'VLibras',
    tagline: 'Acessibilidade em Libras: renovação dos avatares, do app e do ecossistema do VLibras.',
    tags: ['Acessibilidade', 'Libras', 'Liderança de desenvolvimento'],
    context:
      'O VLibras é uma suíte gratuita e de código aberto que traduz conteúdos digitais (texto, áudio e vídeo) em português para a Língua Brasileira de Sinais (Libras), por meio de avatares. É fruto de uma parceria entre o Governo Federal (MGISP e MDHC) e a UFPB, por meio do LAVID.',
    objective: 'Tornar computadores, celulares e plataformas Web mais acessíveis para as pessoas surdas, oferecendo conteúdo em Libras, a sua língua natural de comunicação.',
    role: 'Líder da Equipe de Desenvolvimento no LAVID/UFPB (01/2021 a 12/2021). Eu geri a equipe, defini e alinhei prioridades com stakeholders públicos e conduzi as entregas de avatares, app, plugin e Libraskê.',
    challenges: [
      'Remodelação dos avatares, uma etapa tecnicamente difícil.',
      'Rodar uma aplicação Unity no app: sem time para duas aplicações nativas, foi preciso uma única aplicação para iOS e Android.',
    ],
    execution: [
      'Remodelação dos avatares Ícaro e Hozana.',
      'Criação do novo avatar Guga, personagem infantil.',
      'Manutenção do plugin.',
      'Refatoração do aplicativo, com redesign e relançamento para Android e iOS.',
      'Trabalho no WikiLibras.',
      'Criação do Libraskê, proposta de jogo de karaokê em Libras, com validação com usuários.',
    ],
    results: [
      'Novo avatar infantil (Guga) e avatares remodelados entregues.',
      'App refatorado e relançado; o Libraskê foi desenvolvido, mas ainda não havia sido lançado ao fim da minha atuação no projeto.',
      'Ampliação da gama de avatares disponíveis no VLibras.',
      'Reconhecimento ao projeto (não individual): vencedor do Zero Project 2024, prêmio internacional de acessibilidade (fonte: UFPB/LAVID).'
    ],
  },
]

export const experience = [
  {
    company: 'ReNTAI, Projeto CLUSTER-19',
    role: 'Project Manager Specialist (freelance)',
    period: '04/2026 – Atual',
    project: 'ReNTAI',
    responsibilities: [
      'Coordenação do desenvolvimento entre sete instituições e equipes técnicas.',
      'Planejamento de cronograma, escopo, prioridades e dependências; reuniões semanais e especificações funcionais.',
    ],
    results: ['Acompanhamento de 7 Work Packages e 43 entregas previstas em um projeto de 24 meses.'],
  },
  {
    company: 'Amparo Maria',
    role: 'Gerente de Projetos Sênior (freelance)',
    period: '04/2025 – Atual',
    project: 'Amparo Maria',
    responsibilities: [
      'Gestão da entrega do app iOS e Android desde a concepção, com planejamento de sprints.',
      'Entrevistas com usuários, reuniões com stakeholders e treinamento para implantação.',
    ],
    results: [
      'Primeira fase entregue no prazo e validada em ambiente de teste controlado.',
      '1º lugar em Melhor Projeto e Voto Popular no Innovative Projects Challenge 2026.',
    ],
  },
  {
    company: 'Music.ai (aplicativo Moises)',
    role: 'Project Coordinator',
    period: '04/2024 – 03/2025',
    project: 'Moises.ai',
    responsibilities: [
      'Coordenação de squads com back-end, growth e UX; cerimônias ágeis, OKRs e remoção de bloqueios.',
      'Releases no Jira e Linear, com feature flags.',
    ],
    results: [
      'CMS para anúncios e comunicados, reduzindo a dependência de engenharia.',
      'Padronização de event tracking (PostHog e BigQuery) e A/B testing.',
    ],
  },
  {
    company: 'Music.ai (aplicativo Moises)',
    role: 'Engenheira de QA Sênior',
    period: '07/2022 – 04/2024',
    project: '',
    responsibilities: [
      'Testes de funcionalidades mobile e web, APIs e pagamentos.',
      'Testes de acessibilidade (WCAG) e usabilidade.',
    ],
    results: ['Coordenação com stakeholders internacionais, em português e inglês, no lançamento de um novo plano de pagamento.'],
  },
  {
    company: 'LAVID, UFPB',
    role: 'Product Manager',
    period: '02/2021 – 07/2024',
    project: 'Sistema de Matrículas e Workverse',
    responsibilities: [
      'Coordenação de projetos da ideação à transferência de conhecimento, com stakeholders governamentais e parceiros.',
      'Planejamento, validação de entregas e deploys no projeto Workverse.',
    ],
    results: ['Sistema de matrícula escolar do Governo da Paraíba entregue no prazo e conforme a especificação.'],
  },
  {
    company: 'VLibras, LAVID/UFPB',
    role: 'Líder da Equipe de Desenvolvimento',
    period: '01/2021 – 12/2021',
    project: 'VLibras',
    responsibilities: [
      'Gestão da equipe e alinhamento de prioridades com stakeholders públicos.',
      'Redesign e relançamento do app VLibras para Android e iOS.',
    ],
    results: ['Desenvolvimento e entrega do Libraskê, jogo musical inclusivo, com validação com usuários.'],
  },
  {
    company: 'Wisecare Tecnologia',
    role: 'Engenheira de QA Líder',
    period: '04/2021 – 07/2022',
    project: '',
    responsibilities: [
      'Estruturação dos processos de QA e liderança de uma equipe de 5 engenheiros de QA.',
    ],
    results: ['Rotinas de testes automatizados com cerca de 50% de cobertura.'],
  },
]

export const skills: { group: string; items: string[] }[] = [
  { group: 'Gestão de projetos', items: ['Planejamento e entrega de projetos digitais', 'Cronogramas e escopo', 'Gestão de riscos', 'Priorização de demandas'] },
  { group: 'Liderança e stakeholders', items: ['Liderança de equipes', 'Gestão de stakeholders', 'Comunicação com clientes'] },
  { group: 'Metodologias ágeis', items: ['Scrum', 'Lean', 'OKRs', 'Práticas híbridas', 'Sprints e backlog'] },
  { group: 'Produto e dados', items: ['A/B testing', 'Feature flags', 'PostHog', 'BigQuery', 'SQL', 'Amplitude', 'Mixpanel', 'Google Analytics'] },
  { group: 'Técnico', items: ['QA e testes', 'Ciência da Computação', 'Diálogo com times de desenvolvimento e dados'] },
  { group: 'Ferramentas', items: ['Linear', 'Notion', 'Miro'] },
  { group: 'IA', items: ['Produtos digitais de IA', 'ChatGPT', 'Claude', 'Cursor', 'Gemini'] },
  { group: 'Idiomas', items: ['Português nativo', 'Inglês fluente'] },
]
