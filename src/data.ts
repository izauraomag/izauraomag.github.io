// Conteúdo do portfólio. Itens "[PREENCHER: ...]" são placeholders: substitua por informações reais.
// Não inclua dados confidenciais dos projetos.

export const profile = {
  name: 'Izaura Magalhães', // [PREENCHER: confirme o nome completo]
  title: 'Project Manager',
  headline:
    'Organizo pessoas, processos e tecnologia para entregar projetos digitais de ponta a ponta.',
  summary:
    'Quase 6 anos em tecnologia, com trajetória de QA à gestão de projetos, atuando em produtos digitais e iniciativas com IA.',
  email: 'seu-email@exemplo.com', // [PREENCHER]
  linkedin: 'https://www.linkedin.com/in/SEU-PERFIL', // [PREENCHER]
  location: 'Brasil', // [PREENCHER: cidade/estado atual]
  relocation: 'Disponível para mudança para São Paulo',
}

export const about = [
  'Tenho quase 6 anos de experiência em tecnologia. Comecei em QA, onde desenvolvi o olhar para qualidade, detalhes e riscos, e evoluí para a gestão de projetos, conectando times técnicos, áreas de negócio e stakeholders.',
  'Ao longo da carreira atuei com produtos digitais e iniciativas envolvendo inteligência artificial, sempre com foco em organizar o trabalho, alinhar expectativas e entregar valor com previsibilidade.',
  '[PREENCHER: um parágrafo pessoal sobre seu estilo de trabalho, valores e o que busca na próxima etapa.]',
]

export const journey = [
  { label: 'QA', text: 'Qualidade, testes e visão de risco.' },
  { label: 'Coordenação', text: 'Organização de times e entregas.' },
  { label: 'Gestão de projetos', text: 'Planejamento, stakeholders e resultados.' },
]

export interface Project {
  slug: string
  name: string
  tagline: string
  tags: string[]
  context: string
  objective: string
  role: string
  challenges: string[]
  execution: string[]
  results: string[]
}

const ph = (t: string) => `[PREENCHER: ${t}]`

export const projects: Project[] = [
  {
    slug: 'amparo-maria',
    name: 'Amparo Maria',
    tagline: 'Aplicativo de segurança e proteção para mulheres.',
    tags: ['Produto digital', 'Mobile', 'Impacto social'],
    context:
      'Aplicativo voltado à segurança e proteção de mulheres. ' + ph('detalhe o contexto e o problema atendido, sem dados confidenciais'),
    objective: ph('objetivo do projeto e do produto'),
    role: ph('seu papel: escopo de atuação, time e responsabilidades'),
    challenges: [ph('desafio 1'), ph('desafio 2')],
    execution: [ph('como você planejou e conduziu o projeto: metodologia, cerimônias, ferramentas')],
    results: [ph('resultados reais e verificáveis; não inclua métricas que você não possa comprovar')],
  },
  {
    slug: 'moises-ai',
    name: 'Moises.ai',
    tagline: 'Gestão de projetos em uma plataforma de música com IA.',
    tags: ['IA', 'Música', 'Gestão de projetos'],
    context:
      'Atuação em gestão de projetos em uma plataforma de música baseada em inteligência artificial. ' + ph('detalhe o contexto sem informações confidenciais'),
    objective: ph('objetivo das iniciativas que você gerenciou'),
    role: ph('seu papel e responsabilidades'),
    challenges: [ph('desafio 1'), ph('desafio 2')],
    execution: [ph('como as entregas foram organizadas: priorização, alinhamento com times, rituais')],
    results: [ph('resultados reais e verificáveis')],
  },
  {
    slug: 'rentai',
    name: 'ReNTAI',
    tagline: 'Coordenação de um projeto nacional de saúde digital com múltiplas instituições.',
    tags: ['Saúde digital', 'Múltiplas instituições', 'Coordenação'],
    context:
      'Projeto nacional de saúde digital envolvendo múltiplas instituições. ' + ph('detalhe o contexto sem informações confidenciais'),
    objective: ph('objetivo do projeto'),
    role: 'Coordenação do projeto. ' + ph('detalhe responsabilidades e interfaces com instituições'),
    challenges: [
      'Alinhar expectativas e prioridades entre múltiplas instituições.',
      ph('outros desafios'),
    ],
    execution: [ph('governança, comunicação com stakeholders, planejamento e acompanhamento')],
    results: [ph('resultados reais e verificáveis')],
  },
  {
    slug: 'sistema-de-matriculas',
    name: 'Sistema de Matrículas',
    tagline: 'Projeto de tecnologia para gestão de matrículas escolares.',
    tags: ['Educação', 'Sistema web', 'Processos'],
    context:
      'Projeto de tecnologia para gestão de matrículas escolares. ' + ph('detalhe o contexto sem informações confidenciais'),
    objective: ph('objetivo do projeto'),
    role: ph('seu papel e responsabilidades'),
    challenges: [ph('desafio 1'), ph('desafio 2')],
    execution: [ph('levantamento de requisitos, planejamento, entregas, testes')],
    results: [ph('resultados reais e verificáveis')],
  },
]

export const experience = [
  {
    company: '[PREENCHER: empresa]',
    role: '[PREENCHER: cargo]',
    period: '[PREENCHER: período]',
    project: 'Moises.ai',
    responsibilities: ['[PREENCHER: responsabilidade]'],
    results: ['[PREENCHER: resultado]'],
  },
  {
    company: '[PREENCHER: empresa]',
    role: '[PREENCHER: cargo]',
    period: '[PREENCHER: período]',
    project: 'ReNTAI',
    responsibilities: ['[PREENCHER: responsabilidade]'],
    results: ['[PREENCHER: resultado]'],
  },
  {
    company: '[PREENCHER: empresa]',
    role: '[PREENCHER: cargo]',
    period: '[PREENCHER: período]',
    project: 'Amparo Maria / Sistema de Matrículas',
    responsibilities: ['[PREENCHER: responsabilidade]'],
    results: ['[PREENCHER: resultado]'],
  },
  {
    company: '[PREENCHER: empresa]',
    role: 'QA',
    period: '[PREENCHER: período]',
    project: '',
    responsibilities: ['[PREENCHER: responsabilidade]'],
    results: ['[PREENCHER: resultado]'],
  },
]

export const skills: { group: string; items: string[] }[] = [
  { group: 'Gestão de projetos', items: ['Planejamento', 'Gestão de riscos', 'Gestão de stakeholders', 'Acompanhamento de entregas'] },
  { group: 'Liderança', items: ['Liderança de equipes', 'Comunicação', 'Alinhamento entre áreas'] },
  { group: 'Metodologias', items: ['Metodologias ágeis', '[PREENCHER: Scrum, Kanban...]'] },
  { group: 'Tecnologia e IA', items: ['Produtos digitais', 'QA', 'Ferramentas de IA', '[PREENCHER: ferramentas, ex.: Jira, Notion]'] },
]
