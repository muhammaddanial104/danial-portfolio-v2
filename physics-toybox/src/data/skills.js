/**
 * ============================================================================
 * DANIAL® — Centralized Skills & Technical Capabilities Data Store
 * ============================================================================
 *
 * Core Engineering Disciplines:
 * - Frontend
 * - Backend
 * - AI Chatbots
 * - AI Automation
 * - Full Stack
 * - AI Engineer
 *
 * Core Languages, Frameworks & Architecture:
 * - HTML, CSS, Bootstrap, Tailwind CSS, JavaScript, React.js, TypeScript,
 *   Next.js, Express.js, Node.js, MongoDB, Python, n8n, System Design
 */

export const coreDisciplines = [
  {
    id: 'frontend',
    num: '01',
    title: 'Frontend',
    iconName: 'Layout',
    filterGroup: 'Frontend',
    accent: '#FF884B',
    description:
      'Crafting ultra-responsive, high-contrast interfaces, interactive animations, and scalable component systems with pixel precision.',
    tags: ['React.js', 'Next.js', 'TypeScript', 'Tailwind CSS'],
  },
  {
    id: 'backend',
    num: '02',
    title: 'Backend',
    iconName: 'Server',
    filterGroup: 'Backend & DB',
    accent: '#FF5757',
    description:
      'Engineering resilient REST APIs, authentication pipelines, database schemas, and high-throughput server architectures.',
    tags: ['Node.js', 'Express.js', 'MongoDB', 'Python'],
  },
  {
    id: 'ai-chatbots',
    num: '03',
    title: 'AI Chatbots',
    iconName: 'Bot',
    filterGroup: 'AI & Automation',
    accent: '#A855F7',
    description:
      'Building context-aware conversational AI assistants, tool-calling portfolio agents, and multi-channel WhatsApp & web bots.',
    tags: ['LLM Agents', 'Tool Calling', 'Python', 'Node.js'],
  },
  {
    id: 'ai-automation',
    num: '04',
    title: 'AI Automation',
    iconName: 'Workflow',
    filterGroup: 'AI & Automation',
    accent: '#FF6D5A',
    description:
      'Designing autonomous business workflows, webhook orchestrations, lead-qualification engines, and zero-touch AI pipelines.',
    tags: ['n8n', 'Webhooks', 'Autonomous Workflows', 'APIs'],
  },
  {
    id: 'full-stack',
    num: '05',
    title: 'Full Stack',
    iconName: 'Layers',
    filterGroup: 'All',
    accent: '#FF884B',
    description:
      'Delivering complete end-to-end MERN & Next.js web applications from UI architecture to database modeling and cloud deployment.',
    tags: ['MERN Stack', 'Next.js', 'TypeScript', 'MongoDB'],
  },
  {
    id: 'ai-engineer',
    num: '06',
    title: 'AI Engineer',
    iconName: 'Cpu',
    filterGroup: 'Architecture',
    accent: '#A855F7',
    description:
      'Architecting production LLM systems, structured prompt & tool orchestration, resilient fallback pipelines, and scalable system design.',
    tags: ['Python', 'n8n', 'System Design', 'Agentic AI'],
  },
]

export const techStackItems = [
  {
    name: 'HTML',
    short: 'HTML5',
    group: 'Frontend',
    role: 'Semantic Web Markup',
    color: '#E34F26',
  },
  {
    name: 'CSS',
    short: 'CSS3',
    group: 'Frontend',
    role: 'Modern Layouts & Motion',
    color: '#2965F1',
  },
  {
    name: 'Bootstrap',
    short: 'BS',
    group: 'Frontend',
    role: 'Responsive UI Framework',
    color: '#7952B3',
  },
  {
    name: 'Tailwind CSS',
    short: 'TW',
    group: 'Frontend',
    role: 'Utility-First Design System',
    color: '#38BDF8',
  },
  {
    name: 'JavaScript',
    short: 'JS',
    group: 'Frontend',
    role: 'Core Web & Async Runtime',
    color: '#F7DF1E',
  },
  {
    name: 'React.js',
    short: 'Re',
    group: 'Frontend',
    role: 'Interactive UI Architecture',
    color: '#61DAFB',
  },
  {
    name: 'TypeScript',
    short: 'TS',
    group: 'Frontend',
    role: 'Type-Safe Engineering',
    color: '#3178C6',
  },
  {
    name: 'Next.js',
    short: 'Nx',
    group: 'Frontend',
    role: 'SSR & Full-Stack React',
    color: '#F9FAFB',
  },
  {
    name: 'Node.js',
    short: 'Nd',
    group: 'Backend & DB',
    role: 'Event-Driven Server Runtime',
    color: '#5FA04E',
  },
  {
    name: 'Express.js',
    short: 'Ex',
    group: 'Backend & DB',
    role: 'REST APIs & Middleware',
    color: '#D1D5DB',
  },
  {
    name: 'MongoDB',
    short: 'Mg',
    group: 'Backend & DB',
    role: 'NoSQL Document Database',
    color: '#47A248',
  },
  {
    name: 'Python',
    short: 'Py',
    group: 'AI & Automation',
    role: 'AI Pipelines & Scripting',
    color: '#3776AB',
  },
  {
    name: 'n8n',
    short: 'n8n',
    group: 'AI & Automation',
    role: 'AI Workflow Automation',
    color: '#FF6D5A',
  },
  {
    name: 'System Design',
    short: 'SD',
    group: 'Architecture',
    role: 'Scalable Distributed Architecture',
    color: '#A855F7',
  },
]

// Preserved 7-cluster format for full compatibility with AI agent knowledge base & tests
export const skillsData = [
  {
    category: 'AI Engineering & Chatbots',
    clusterId: '01',
    iconName: 'Cpu',
    description:
      'Architecting production AI chatbots, conversational agents, LLM orchestration, and Python AI pipelines.',
    skills: [
      { name: 'AI Engineer', highlight: true },
      { name: 'AI Chatbots', highlight: true },
      { name: 'Agentic AI', highlight: true },
      { name: 'LLM Orchestration', highlight: false },
    ],
  },
  {
    category: 'AI Automation & Workflows',
    clusterId: '02',
    iconName: 'Workflow',
    description:
      'Designing autonomous business workflows, webhook orchestrations, and n8n automation pipelines.',
    skills: [
      { name: 'AI Automation', highlight: true },
      { name: 'n8n', highlight: true },
      { name: 'Autonomous Workflows', highlight: false },
    ],
  },
  {
    category: 'Frontend Development',
    clusterId: '03',
    iconName: 'Layout',
    description:
      'Building fast, responsive, type-safe web interfaces and interactive experiences.',
    skills: [
      { name: 'Frontend', highlight: true },
      { name: 'React.js', highlight: true },
      { name: 'Next.js', highlight: true },
      { name: 'Tailwind CSS', highlight: true },
      { name: 'Bootstrap', highlight: false },
      { name: 'HTML', highlight: false },
      { name: 'CSS', highlight: false },
    ],
  },
  {
    category: 'Backend Development',
    clusterId: '04',
    iconName: 'Server',
    description:
      'High-throughput server-side architecture, REST APIs, and full-stack Node.js services.',
    skills: [
      { name: 'Backend', highlight: true },
      { name: 'Full Stack', highlight: true },
      { name: 'Node.js', highlight: true },
      { name: 'Express.js', highlight: true },
    ],
  },
  {
    category: 'Database & Storage',
    clusterId: '05',
    iconName: 'Database',
    description: 'Document and relational data modeling, indexing, and persistent storage.',
    skills: [
      { name: 'MongoDB', highlight: true },
    ],
  },
  {
    category: 'Programming Languages',
    clusterId: '06',
    iconName: 'Code',
    description: 'Core languages for web applications, backend APIs, and AI engineering.',
    skills: [
      { name: 'JavaScript', highlight: true },
      { name: 'TypeScript', highlight: true },
      { name: 'Python', highlight: true },
    ],
  },
  {
    category: 'System Design & Architecture',
    clusterId: '07',
    iconName: 'Layers',
    description: 'Scalable distributed architectures, API design, and end-to-end full-stack engineering.',
    skills: [
      { name: 'System Design', highlight: true },
      { name: 'Full Stack Architecture', highlight: true },
    ],
  },
]
