// English version of the portfolio content. Keep the shape in sync with data.pt.ts.
import type { Project } from './data.pt'

export const profile = {
  name: 'Izaura Magalhães',
  title: 'Project Manager',
  positioning: 'Project Manager in digital products and AI',
  headline:
    'I organize people, processes and technology to deliver digital projects end to end.',
  summary:
    'Almost 6 years in tech, from QA to project management, leading cross-functional teams in SaaS, artificial intelligence and digital transformation.',
  email: 'izauradangela@gmail.com',
  linkedin: 'https://www.linkedin.com/in/izauramag',
  location: 'João Pessoa, Brazil',
  relocation: 'Available to relocate to São Paulo, Brazil',
}

export const about = [
  'I have almost 6 years of experience in tech. I started in QA, where I built an eye for quality, detail and risk, and moved into project management, working at the interface between business and technical teams.',
  'I combine agile and traditional practices to keep deliveries aligned with project goals: planning and tracking schedules, organizing scope, prioritizing demands, managing stakeholders and aligning with clients.',
  'I have worked on national and international projects, digital products and AI innovation initiatives.',
]

export const journey = [
  { label: 'Project management', text: 'Planning, stakeholders and end-to-end delivery.' },
  { label: 'QA', text: 'Quality, testing and risk awareness.' },
  { label: 'Development and data', text: 'Computer Science background and the technical vision to work with development and data teams.' },
]

export const education = [
  'MBA in Project Management and Agile Methodologies, Anhanguera Educacional (2026)',
  'Bachelor’s in Computer Science, UFPB (2021)',
]

export const recognitions = [
  '1st place Best Project and 1st place Popular Vote, Innovative Projects Challenge 2026 (Amparo Maria)',
  'Apple App Store Award: iPad App of the Year 2024 (Music.ai)',
]

export const projects: Project[] = [
  {
    slug: 'moises-ai',
    facts: [['Role', 'Project Coordinator'], ['Period', '04/2024 to 03/2025'], ['Scope', 'Web product, growth and support'], ['Highlight', '+50% feature return via announcements']],
    category: 'Product & Project Management | AI | SaaS',
    highlights: ['Squad coordination.', 'In-app communication CMS.', 'Tracking standardization.', 'A/B testing and feature flags.'],
    images: [
      '/projects/moises-ai/01.png',
      '/projects/moises-ai/02.png',
      '/projects/moises-ai/03.png',
      '/projects/moises-ai/04.png',
    ],
    name: 'Moises.ai',
    tagline: 'Project management on an AI music platform.',
    tags: ['AI', 'SaaS', 'Squads', 'Data'],
    context:
      'Music.ai (Moises app): a multinational tech company with an app of over 70 million users.',
    objective:
      'It varied by initiative. For feature launches and a new payment plan, the focus was adoption by new users and revenue growth. For support follow-up, mitigating errors and complaints, prioritizing them and keeping tracking in place to avoid critical issues in production. For the feature announcements CMS, increasing user awareness of, and return to, features.',
    role: 'Project Coordinator at Music.ai (04/2024 to 03/2025), after working as a Senior QA Engineer (07/2022 to 04/2024). Part of the product team, working mainly with the web team: a bridge between backend and mobile, taking part in design initiatives, receiving and delivering growth demands, and working with the customer support team to turn complaints into improvements.',
    challenges: [
      'Aligning priorities across multiple areas and OKRs.',
      'Working with international teams and stakeholders in Portuguese and English.',
    ],
    execution: [
      'Priority planning, agile ceremonies and unblocking.',
      'Built, for the CS team, a setup in which a bot posts Zendesk trending topics to Slack, so the product team can follow what users report.',
      'Tracking of deliveries and releases in Jira and Linear, with rollout control through feature flags.',
      'Standardized event tracking with PostHog and BigQuery and implemented A/B testing to support data-driven decisions.',
    ],
    results: [
      'Delivered a CMS for in-app announcements and notices, reducing the ongoing dependency on engineering.',
      'Feature announcements: over 50% increase in return to the feature after the first click via announcement, and most users who received the announcement clicked the call to action and discovered the feature.',
      'Apple App Store Award: iPad App of the Year 2024 (Music.ai).',
    ],
  },
  {
    slug: 'amparo-maria',
    facts: [['Role', 'Senior Project Manager (freelance)'], ['Period', 'Since 04/2025'], ['Scope', 'iOS and Android app, from scratch'], ['Highlight', '1st place Best Project and Popular Vote']],
    category: 'Project Management | GovTech | AI | Social impact',
    highlights: ['Built from scratch.', 'Team and stakeholder management.', 'Sprint and delivery planning.', 'Result: two first places in an award.'],
    images: [
      '/projects/amparo-maria/01.png',
      '/projects/amparo-maria/02.png',
      '/projects/amparo-maria/03.png',
      '/projects/amparo-maria/04.png',
    ],
    name: 'Amparo Maria',
    tagline: 'A safety and protection app for women.',
    tags: ['Digital product', 'iOS and Android', 'Public sector', 'Award-winning'],
    context:
      'A mobile safety and protection app for women, developed in partnership with the João Pessoa Women’s Secretariat.',
    objective:
      'To be the central app of the João Pessoa Women’s Secretariat: serving and protecting not only women under protective orders followed by Ronda Maria da Penha, but also working as an information and scheduling channel for the city’s Women’s Reference Center services.',
    role: 'Senior Project Manager (freelance), since 04/2025. Delivery management and organization of the work of a multidisciplinary technical team building the iOS and Android app, from conception.',
    challenges: [
      'Aligning requirements and feedback among users, the technical team and the Secretariat.',
      'Working on an extremely sensitive subject: the product deals with safety and lives, with no margin for failure in emergencies.',
      'The need for careful analysis, study and testing before each delivery, with continuous validation with the Secretariat and users.',
      'Balancing deadline and quality, making sure every product decision was well grounded.',
    ],
    execution: [
      'Gathering and documenting requirements with the Secretariat, the technical team and users.',
      'Sprint planning, task distribution and tracking of deadlines and progress.',
      'User interviews, stakeholder meetings and presentation of results.',
      'Training for rollout and validation of the product at each iteration.',
    ],
    results: [
      'First phase delivered on time, with a working version validated in a controlled test environment.',
      '1st place Best Project and Popular Vote at the Innovative Projects Challenge 2026.',
    ],
  },
  {
    slug: 'rentai',
    facts: [['Role', 'Project Manager Specialist (freelance)'], ['Period', 'Since 04/2026'], ['Scope', '7 institutions, 7 WPs, 43 deliverables'], ['Highlight', '1st Partial Results Workshop']],
    category: 'Project Management | HealthTech',
    highlights: ['Managing 7 institutions.', '7 Work Packages.', 'Tracking 43 deliverables.', 'Requirements and dependency management.'],
    images: [
      '/projects/rentai/01.png',
      '/projects/rentai/02.png',
      '/projects/rentai/03.png',
      '/projects/rentai/04.png',
    ],
    name: 'ReNTAI',
    tagline: 'Coordinating a national digital health project across multiple institutions.',
    tags: ['Digital health', 'Seven institutions', 'Coordination'],
    context:
      'CLUSTER-19 project: a national digital health project with seven participating institutions and a 24-month duration.',
    objective:
      'To develop, validate and deploy an integrated national network of advanced telehealth, with intelligent diagnosis and monitoring, to expand access to highly complex specialized care. The network uses artificial intelligence to improve diagnostic accuracy and converging technologies to increase the response capacity of the SUS (Brazil’s public health system), so that the solutions are incorporated into the SUS itself.',
    role: 'Project Manager Specialist (freelance), since 04/2026. Coordination of development activities, connecting institutional needs and technical teams.',
    challenges: [
      'Aligning expectations and priorities across seven institutions.',
      'Managing dependencies and blockers across 7 Work Packages.',
    ],
    execution: [
      'Planning and tracking of schedule, scope, priorities, dependencies and blockers.',
      'Weekly meetings, decision logs and functional specifications.',
      'Requirements gathering with the FOUSP team and PRD writing.',
    ],
    results: [
      'Tracking of 7 Work Packages and monitoring of 43 planned deliverables.',
      '1st Partial Results Workshop (Dec 9, FOUSP/USP): presentation of the UFPB WP results, with a video prepared by the team, and exchange with the teams from the other institutions. The project continues in development (first 6 months completed).',
    ],
  },
  {
    slug: 'vlibras',
    facts: [['Role', 'Development Lead'], ['Period', '01/2021 to 12/2021'], ['Scope', 'Avatars, app, plugin and WikiLibras'], ['Highlight', 'New child avatar Guga']],
    category: 'Development Leadership | Accessibility | GovTech',
    highlights: ['Led development for 1 year.', 'Remodeled the Ícaro and Hozana avatars.', 'Created the child avatar Guga.', 'Created Libraskê, a Libras karaoke game.'],
    images: ['/projects/vlibras/01.png', '/projects/vlibras/02.png', '/projects/vlibras/03.png'],
    link: { label: 'Learn about VLibras on the Brazilian Federal Government site', url: 'https://www.gov.br/governodigital/pt-br/acessibilidade-e-usuario/vlibras' },
    name: 'VLibras',
    tagline: 'Accessibility in Libras: renewing the avatars, the app and the VLibras ecosystem.',
    tags: ['Accessibility', 'Libras', 'Development leadership'],
    context:
      'VLibras is a free, open-source suite that translates digital content (text, audio and video) from Portuguese into Libras, the Brazilian Sign Language, using avatars. It is the result of a partnership between the Federal Government (MGISP and MDHC) and UFPB, through LAVID.',
    objective:
      'To make computers, phones and Web platforms more accessible to deaf people, offering content in Libras, their natural language of communication.',
    role: 'Development Team Lead at LAVID/UFPB (01/2021 to 12/2021). I managed the team, set and aligned priorities with public stakeholders and drove the delivery of avatars, app, plugin and Libraskê.',
    challenges: [
      'Remodeling the avatars, a technically difficult stage.',
      'Running a Unity application inside the app: with no team to build two native apps, a single application had to serve both iOS and Android.',
    ],
    execution: [
      'Remodeling of the Ícaro and Hozana avatars.',
      'Creation of the new avatar Guga, a child character.',
      'Plugin maintenance.',
      'App refactoring, with redesign and relaunch for Android and iOS.',
      'Work on WikiLibras.',
      'Creation of Libraskê, a Libras karaoke game concept, validated with users.',
    ],
    results: [
      'New child avatar (Guga) and remodeled avatars delivered.',
      'App refactored and relaunched; Libraskê was built but had not yet been launched by the end of my time on the project.',
      'Wider range of avatars available in VLibras.',
      'Recognition for the project (not individual): winner of Zero Project 2024, an international accessibility award (source: UFPB/LAVID).',
    ],
  },
]

export const experience = [
  {
    company: 'ReNTAI, CLUSTER-19 Project',
    role: 'Project Manager Specialist (freelance)',
    period: '04/2026 – Present',
    project: 'ReNTAI',
    responsibilities: [],
    results: [],
  },
  {
    company: 'Amparo Maria',
    role: 'Senior Project Manager (freelance)',
    period: '04/2025 – Present',
    project: 'Amparo Maria',
    responsibilities: [],
    results: [],
  },
  {
    company: 'Music.ai (Moises app)',
    role: 'Project Coordinator',
    period: '04/2024 – 03/2025',
    project: 'Moises.ai',
    responsibilities: [],
    results: [],
  },
  {
    company: 'Music.ai (Moises app)',
    role: 'Senior QA Engineer',
    period: '07/2022 – 04/2024',
    project: '',
    responsibilities: [],
    results: [],
  },
  {
    company: 'LAVID, UFPB',
    role: 'Product Manager',
    period: '02/2021 – 07/2024',
    project: 'Enrollment System and Workverse',
    responsibilities: [],
    results: [],
  },
  {
    company: 'VLibras, LAVID/UFPB',
    role: 'Development Team Lead',
    period: '01/2021 – 12/2021',
    project: 'VLibras',
    responsibilities: [],
    results: [],
  },
  {
    company: 'Wisecare Tecnologia',
    role: 'Lead QA Engineer',
    period: '04/2021 – 07/2022',
    project: '',
    responsibilities: [],
    results: [],
  },
]

export const skills: { group: string; items: string[] }[] = [
  { group: 'Project management', items: ['Planning and delivery of digital projects', 'Schedules and scope', 'Risk management', 'Demand prioritization'] },
  { group: 'Leadership and stakeholders', items: ['Team leadership', 'Stakeholder management', 'Client communication'] },
  { group: 'Agile methodologies', items: ['Scrum', 'Lean', 'OKRs', 'Hybrid practices', 'Sprints and backlog'] },
  { group: 'Product and data', items: ['A/B testing', 'Feature flags', 'PostHog', 'BigQuery', 'SQL', 'Amplitude', 'Mixpanel', 'Google Analytics'] },
  { group: 'Technical', items: ['QA and testing', 'Computer Science', 'Working with development and data teams'] },
  { group: 'Tools', items: ['Linear', 'Notion', 'Miro'] },
  { group: 'AI', items: ['AI digital products', 'ChatGPT', 'Claude', 'Cursor', 'Gemini'] },
  { group: 'Languages', items: ['Portuguese (native)', 'English (fluent)'] },
]
