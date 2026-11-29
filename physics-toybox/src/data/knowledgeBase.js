/**
 * ============================================================================
 * DANIAL® — Centralized AI Knowledge Base & Autonomous Tool Engine
 * ============================================================================
 * 
 * Strict factual grounding for the DANIAL AI Portfolio Agent.
 * Organizes profile, skills, experience, verified projects, services, FAQs,
 * and deterministic tool implementations for project discovery, recommendations,
 * lead qualification, and structured project brief generation.
 */

import { projectsData } from './projects.js'
import { skillsData } from './skills.js'
import { journeyData } from './journey.js'

export const KNOWLEDGE_BASE = {
  profile: {
    fullName: 'Muhammad Danial',
    preferredName: 'Danial',
    brandName: 'DANIAL®',
    title: 'Creative Developer & AI Engineer',
    primarySpecializations: [
      'AI & Automation Engineering',
      'Agentic Workflows & Multi-Agent Orchestration',
      'Full-Stack MERN Development',
      '3D Interactive Web Experiences (Three.js & WebGL)',
      'Browser-Native Developer Utilities & Document Processing',
    ],
    tagline: 'Crafting digital worlds, physics-driven interactive 3D web experiences, and high-performance AI SaaS architectures.',
    location: 'Gujrat, Punjab, Pakistan',
    availability: 'Available worldwide for remote contract, freelance, and full-time engineering roles.',
    education: {
      degree: 'BS in Robotics & Autonomous Systems',
      institution: 'University of Gujrat',
      status: 'Academic foundation in autonomous systems, robotics, and software architecture.',
    },
    contact: {
      email: 'innocentdanial00@gmail.com',
      whatsapp: '+92 313 7525862',
      whatsappUrl: 'https://wa.me/923137525862',
      telegramBot: '@Danial_devmaple_bot',
      telegramBotUrl: 'https://t.me/Danial_devmaple_bot',
      portfolioUrl: 'https://danial-portfolio-v2.vercel.app/',
      github: 'https://github.com/muhammaddanial104/danial-tech',
      linkedin: 'https://www.linkedin.com/in/muhammad-danial-2584b4432',
      facebook: 'https://www.facebook.com/share/1CD8FQZmT6/',
      instagram: 'https://www.instagram.com/muhammad_danial604?exln=amEzODdkdHZzcnVp',
    },
  },

  services: [
    {
      id: 'ai-automation',
      title: 'AI Engineering & Agentic Automation',
      shortDesc: 'Custom AI agents, WhatsApp bots, multi-agent workflows, and RAG architectures.',
      description: 'End-to-end artificial intelligence engineering: conversational AI agents, RAG (Retrieval-Augmented Generation) knowledge bases with pgvector, automated WhatsApp customer support bots using Baileys QR-pairing, n8n automated pipelines, and fast Groq/OpenAI LLM inference.',
      deliverables: [
        'Custom multi-tenant AI chatbots (web widgets & WhatsApp)',
        'Vector database integration (Supabase pgvector / Pinecone)',
        'Prompt engineering, function calling & autonomous agent tool loops',
        'Automated lead qualification and CRM/Telegram alert pipelines',
      ],
      idealFor: 'Startups, businesses needing 24/7 automated support, AI SaaS creators, and workflow automation.',
      technologies: ['Groq AI', 'OpenAI', 'LangChain', 'pgvector', 'Supabase', 'Baileys WhatsApp', 'n8n', 'Python', 'FastAPI'],
    },
    {
      id: 'fullstack-mern',
      title: 'Full-Stack Web & MERN Applications',
      shortDesc: 'Robust production web applications, SaaS platforms, and secure APIs.',
      description: 'Complete full-stack architecture from relational/document schema design to responsive modern frontends. Specializing in React 19, Next.js 15, Node.js, Express 5, and MongoDB/PostgreSQL backends with Helmet, rate limiting, and RBAC authentication.',
      deliverables: [
        'Enterprise SaaS web applications & customer portals',
        'E-commerce storefronts with Stripe checkout & webhook billing',
        'Secure RESTful APIs with role-based JWT authentication',
        'Hardened backend servers with Helmet, CORS, and rate limiting',
      ],
      idealFor: 'E-commerce brands, SaaS startups, internal business tools, and scalable web platforms.',
      technologies: ['React 19', 'Next.js 15', 'TypeScript', 'Node.js', 'Express 5', 'MongoDB', 'Supabase', 'Tailwind CSS', 'Stripe'],
    },
    {
      id: 'interactive-3d',
      title: '3D Interactive & WebGL Experiences',
      shortDesc: 'Tactile physics sandboxes, procedural shaders, and immersive landing pages.',
      description: 'High-performance 3D canvas engineering using Three.js, React Three Fiber, Rapier physics, and custom WebGL shaders. Transforms static product websites into dynamic, memorable visual experiences with zero frame-rate lag.',
      deliverables: [
        '3D interactive landing pages and product showpieces',
        'Real-time physics-driven toyboxes and interactive particles',
        'Procedural background shaders (waves, auroras, terrains, portals)',
        'Accessible, mobile-optimized WebGL fallbacks and Framer Motion transitions',
      ],
      idealFor: 'Creative agencies, luxury/tech product launches, modern portfolios, and experiential brands.',
      technologies: ['Three.js', '@react-three/fiber', '@react-three/drei', '@react-three/rapier', 'WebGL', 'Framer Motion', 'Tailwind CSS'],
    },
    {
      id: 'web-utilities',
      title: 'Browser-Native Utilities & Document Tools',
      shortDesc: 'Privacy-first client-side document processing, transpilers, and AST engines.',
      description: 'Engineering zero-server-upload browser-native developer tools and document suites. Demonstrated by DevMaple (38 dev tools) and Danix Tools (50 PDF utilities) executing client-side with Web Crypto, pdf-lib, Babel AST parser, and IndexedDB.',
      deliverables: [
        'Client-side PDF processors (merge, split, OCR text extraction, watermark, sign)',
        'Code transpilers and AST transformers (@babel/parser, @babel/generator)',
        'In-browser encryption and secure key storage via Web Cryptography API',
        'Offline-capable PWA utilities with IndexedDB caching',
      ],
      idealFor: 'Privacy-conscious companies, developer tooling platforms, and document management workflows.',
      technologies: ['pdf-lib', 'pdfjs-dist', 'Tesseract.js', 'Babel AST', 'Web Cryptography API', 'IndexedDB', 'Zod', 'TypeScript'],
    },
  ],

  experience: journeyData,
  skills: skillsData,
  projects: projectsData,

  faqs: [
    {
      question: 'What is Danial\'s primary technical focus?',
      answer: 'Danial specializes in Applied AI Engineering (Agentic AI, WhatsApp bots, RAG pipelines, n8n), Full-Stack MERN development, 3D WebGL experiences (Three.js/React Three Fiber), and high-performance browser-native utilities.',
    },
    {
      question: 'Has Danial built any production SaaS platforms?',
      answer: 'Yes! ChatFlow AI (https://chatflow-studio.vercel.app) is a live multi-tenant SaaS that enables businesses to train AI bots on PDFs or websites and deploy them to WhatsApp (24/7 QR pairing) and embeddable web chat widgets with pgvector RAG.',
    },
    {
      question: 'Tell me about DevMaple.',
      answer: 'DevMaple (https://www.devmaple.com) is a production suite of 38 privacy-first browser-native developer tools, transpilers, AST code transformers (Babel), and converters powered by a hardened Express 5 backend with Helmet and rate limiting.',
    },
    {
      question: 'What experience does Danial have with E-Commerce?',
      answer: 'During his 6-month software engineering internship at ITS Gujrat (March–August 2024), Danial engineered full-stack MERN e-commerce platforms with dynamic catalog filtering, MongoDB inventory management, JWT role-based authorization, and Stripe payment checkout integration.',
    },
    {
      question: 'Can Danial build a custom AI chatbot or WhatsApp automation for my business?',
      answer: 'Yes, absolutely. Danial has deep expertise in building autonomous WhatsApp bots (via Baileys QR pairing), website chat widgets, and RAG semantic search systems connected to Groq and OpenAI models.',
    },
    {
      question: 'How can I hire or contact Danial?',
      answer: 'You can reach Danial directly via WhatsApp (+92 313 7525862) for instant discussion, email him at innocentdanial00@gmail.com, or use the interactive Project Brief / Contact form on this portfolio.',
    },
  ],

  policies: {
    factualHonesty: 'Never invent skills, clients, unverified metrics, or false project links. If an item is not in the knowledge base, state that it is unavailable in Danial\'s verified portfolio.',
    pricingCommitment: 'AI recommendations provide estimated complexity and guidance only. Never commit to a fixed price or exact delivery date on Danial\'s behalf; direct visitors to confirm terms directly with Danial.',
    privacyNotice: 'Contact information and project requirements provided by visitors are used strictly to initiate collaboration with Danial and are never shared or sold.',
  },
}

/**
 * Tool 1: Portfolio Search
 * Searches projects, skills, journey, and FAQs based on query keywords.
 */
export function toolPortfolioSearch(query) {
  if (!query || typeof query !== 'string') {
    return { results: [], query: '', totalMatches: 0 }
  }

  const q = query.toLowerCase().trim()
  const terms = q.split(/\s+/).filter((t) => t.length > 2)

  const matchedProjects = projectsData.filter((p) => {
    const haystack = [
      p.title,
      p.shortDesc,
      p.description,
      p.category,
      p.tag,
      ...(p.tech || []),
      ...(p.features || []),
    ].join(' ').toLowerCase()
    return terms.some((term) => haystack.includes(term))
  })

  const matchedSkills = []
  skillsData.forEach((cat) => {
    cat.skills.forEach((s) => {
      if (terms.some((term) => s.name.toLowerCase().includes(term) || cat.category.toLowerCase().includes(term))) {
        matchedSkills.push({ name: s.name, category: cat.category, highlight: s.highlight })
      }
    })
  })

  const matchedFaqs = KNOWLEDGE_BASE.faqs.filter((faq) => {
    const text = `${faq.question} ${faq.answer}`.toLowerCase()
    return terms.some((term) => text.includes(term))
  })

  const matchedEducation = terms.some((term) =>
    ['education', 'degree', 'university', 'academic', 'college', 'robotics'].includes(term)
  )
    ? KNOWLEDGE_BASE.profile.education
    : null

  return {
    query,
    totalMatches: matchedProjects.length + matchedSkills.length + matchedFaqs.length + (matchedEducation ? 1 : 0),
    projects: matchedProjects.map((p) => ({
      id: p.id,
      title: p.title,
      status: p.status,
      tag: p.tag,
      shortDesc: p.shortDesc,
      tech: p.tech?.slice(0, 5),
      liveUrl: p.liveUrl,
    })),
    skills: matchedSkills.slice(0, 8),
    faqs: matchedFaqs.slice(0, 3),
    education: matchedEducation,
  }
}

/**
 * Tool 2: Project Recommendation
 * Identifies the most suitable projects for a visitor's specific needs.
 */
export function toolProjectRecommendation({ intent, industry, techStack, description = '' }) {
  const combined = `${intent || ''} ${industry || ''} ${techStack || ''} ${description}`.toLowerCase()

  const scored = projectsData.map((project) => {
    let score = 0
    const reasons = []

    // Industry / Intent match
    if (combined.includes('store') || combined.includes('shop') || combined.includes('ecommerce') || combined.includes('stripe')) {
      if (project.id === 'mern-internship') {
        score += 15
        reasons.push('Demonstrates production MERN e-commerce architecture with Stripe payments & MongoDB inventory.')
      }
    }

    if (combined.includes('ai') || combined.includes('saas') || combined.includes('chat') || combined.includes('whatsapp') || combined.includes('bot')) {
      if (project.id === 'chatflow-ai') {
        score += 20
        reasons.push('Live production AI SaaS featuring WhatsApp integration, embeddable web chat, and pgvector RAG.')
      }
      if (project.id === 'ai-hub') {
        score += 10
        reasons.push('All-in-one AI productivity workspace with multi-model routing.')
      }
    }

    if (combined.includes('tool') || combined.includes('utility') || combined.includes('developer') || combined.includes('ast') || combined.includes('transpiler')) {
      if (project.id === 'devmaple') {
        score += 20
        reasons.push('Production suite of 38 browser-native developer tools with Babel AST parsing and Express 5 backend.')
      }
    }

    if (combined.includes('pdf') || combined.includes('document') || combined.includes('ocr') || combined.includes('privacy')) {
      if (project.id === 'danix-tools') {
        score += 20
        reasons.push('Comprehensive client-side document suite with 50 tools, Tesseract.js OCR, and zero-server upload privacy.')
      }
    }

    if (combined.includes('health') || combined.includes('medical') || combined.includes('doctor') || combined.includes('triage')) {
      if (project.id === 'doctor-ai') {
        score += 20
        reasons.push('Healthcare triage AI assistant with preliminary diagnostic guidance and clinical safeguards.')
      }
    }

    if (combined.includes('realtime') || combined.includes('socket') || combined.includes('messaging')) {
      if (project.id === 'real-time-chat') {
        score += 15
        reasons.push('Bidirectional instant messaging with friend management.')
      }
    }

    if (
      combined.includes('3d') ||
      combined.includes('three') ||
      combined.includes('webgl') ||
      combined.includes('physics') ||
      combined.includes('shader') ||
      combined.includes('canvas') ||
      combined.includes('simulation')
    ) {
      if (project.id === 'physics-toybox-3d') {
        score += 25
        reasons.push('Demonstrates production Three.js, React Three Fiber, Rapier physics, and WebGL procedural shaders in Danial\'s 3D interactive portfolio.')
      }
    }

    // Technology match
    project.tech?.forEach((t) => {
      if (combined.includes(t.toLowerCase())) {
        score += 4
        reasons.push(`Built using ${t}.`)
      }
    })

    return { project, score, reasons }
  })

  const sorted = scored.filter((s) => s.score > 0).sort((a, b) => b.score - a.score)
  const topRecommendations = sorted.slice(0, 3)

  // Default fallback if no specific keyword matched
  if (topRecommendations.length === 0) {
    const defaults = ['chatflow-ai', 'devmaple', 'mern-internship']
    return {
      recommendations: defaults
        .map((id) => projectsData.find((p) => p.id === id))
        .filter(Boolean)
        .map((p) => ({
          ...p,
          matchRationale: 'Premier project showcasing Danial\'s core engineering capabilities.',
        })),
    }
  }

  return {
    recommendations: topRecommendations.map((r) => ({
      ...r.project,
      matchRationale: r.reasons.join(' '),
    })),
  }
}

/**
 * Tool 3: Service Discovery
 * Matches visitor requirements to Danial's core engineering services.
 */
export function toolServiceDiscovery({ need, category = '' }) {
  const query = `${need || ''} ${category || ''}`.toLowerCase()
  let matchedService = KNOWLEDGE_BASE.services[0] // Default to AI

  if (query.includes('3d') || query.includes('webgl') || query.includes('shader') || query.includes('animation') || query.includes('canvas')) {
    matchedService = KNOWLEDGE_BASE.services.find((s) => s.id === 'interactive-3d') || matchedService
  } else if (query.includes('fullstack') || query.includes('mern') || query.includes('store') || query.includes('ecommerce') || query.includes('backend') || query.includes('api')) {
    matchedService = KNOWLEDGE_BASE.services.find((s) => s.id === 'fullstack-mern') || matchedService
  } else if (query.includes('tool') || query.includes('pdf') || query.includes('converter') || query.includes('utility') || query.includes('client-side')) {
    matchedService = KNOWLEDGE_BASE.services.find((s) => s.id === 'web-utilities') || matchedService
  } else {
    matchedService = KNOWLEDGE_BASE.services.find((s) => s.id === 'ai-automation') || matchedService
  }

  return {
    matchedService,
    allServices: KNOWLEDGE_BASE.services.map((s) => ({ id: s.id, title: s.title, shortDesc: s.shortDesc })),
  }
}

/**
 * Tool 4: Lead Qualification
 * Evaluates conversational information and identifies visitor stage and missing fields.
 */
export function toolLeadQualification(leadData = {}) {
  const {
    name = '',
    email = '',
    company = '',
    projectType = '',
    description = '',
    features = [],
    preferredTech = '',
    budget = '',
    timeline = '',
    notes = '',
  } = leadData

  const collectedFields = []
  const missingFields = []

  if (name.trim()) collectedFields.push('name')
  else missingFields.push('name')

  if (email.trim() && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) collectedFields.push('email')
  else missingFields.push('email')

  if (projectType.trim()) collectedFields.push('projectType')
  else missingFields.push('projectType')

  if (description.trim() || (Array.isArray(features) && features.length > 0)) collectedFields.push('scope')
  else missingFields.push('scope')

  if (budget.trim()) collectedFields.push('budget')
  else missingFields.push('budget (optional)')

  if (timeline.trim()) collectedFields.push('timeline')
  else missingFields.push('timeline (optional)')

  // Visitor Readiness Assessment
  let stage = 'exploring'
  if (budget && timeline && email) {
    stage = 'ready_to_start'
  } else if (projectType && (description || features.length > 0) && (budget || timeline)) {
    stage = 'planning_project'
  } else if (projectType || description) {
    stage = 'looking_for_guidance'
  }

  const isReadyForBrief = Boolean(
    (projectType.trim() && (description.trim() || (Array.isArray(features) && features.length > 0))) ||
    collectedFields.length >= 3
  )

  return {
    stage,
    collectedCount: collectedFields.length,
    collectedFields,
    missingFields,
    isReadyForBrief,
    data: {
      name,
      email,
      company,
      projectType,
      description,
      features,
      preferredTech,
      budget,
      timeline,
      notes,
    },
    suggestedNextQuestion: !projectType
      ? 'What type of project are you planning (e.g., AI SaaS, E-Commerce, 3D Web, Web Utility)?'
      : !description && features.length === 0
      ? 'Could you describe the main problem or key features your project needs?'
      : !budget && !timeline
      ? 'Do you have an approximate target timeline or budget range in mind?'
      : !email
      ? 'If you would like Danial to follow up with a proposal, what is the best email or WhatsApp to reach you?'
      : null,
  }
}

/**
 * Tool 5: Project Brief Generator
 * Produces a structured Markdown brief from collected requirements.
 */
export function toolGenerateProjectBrief(requirements = {}) {
  const {
    name = 'Project Stakeholder',
    company = 'Confidential',
    projectType = 'Custom Web Application / AI System',
    description = 'Full-stack software development project.',
    features = [],
    preferredTech = 'To be determined based on performance requirements',
    budget = 'Flexible / Discuss with Danial',
    timeline = 'Standard milestone delivery',
    notes = '',
  } = requirements

  // Determine suggested architecture
  let suggestedArchitecture = 'Modern Decoupled Frontend + Scalable Serverless / REST Backend'
  let suggestedTech = 'React 19 / Next.js 15, TypeScript, Tailwind CSS, Node.js, Express 5'
  let estimatedComplexity = 'Moderate'

  const lowerType = `${projectType} ${description}`.toLowerCase()

  if (lowerType.includes('ai') || lowerType.includes('saas') || lowerType.includes('rag') || lowerType.includes('bot')) {
    suggestedArchitecture = 'Multi-tenant AI SaaS with RAG Vector Pipeline & Async LLM Gateway'
    suggestedTech = 'Next.js 15, Supabase (PostgreSQL + pgvector), Groq AI LPU, Baileys WhatsApp API, Vercel'
    estimatedComplexity = 'High'
  } else if (lowerType.includes('ecommerce') || lowerType.includes('store') || lowerType.includes('stripe')) {
    suggestedArchitecture = 'MERN E-Commerce Architecture with Stripe Webhook Reconciliation & RBAC'
    suggestedTech = 'React 19, Node.js, Express 5, MongoDB, Stripe Checkout, JWT Authentication'
    estimatedComplexity = 'Moderate to High'
  } else if (lowerType.includes('3d') || lowerType.includes('webgl') || lowerType.includes('canvas')) {
    suggestedArchitecture = 'Interactive WebGL Canvas with Optimized Shaders & Physics Pipeline'
    suggestedTech = 'Three.js, React Three Fiber, Rapier Physics, Framer Motion, Tailwind CSS'
    estimatedComplexity = 'Moderate'
  } else if (lowerType.includes('tool') || lowerType.includes('pdf') || lowerType.includes('utility')) {
    suggestedArchitecture = 'Privacy-First Browser-Native Execution with Client-Side Web Workers'
    suggestedTech = 'React 19, TypeScript, pdf-lib, Tesseract.js, Web Cryptography API, Vite'
    estimatedComplexity = 'Moderate'
  }

  const featuresList = Array.isArray(features) && features.length > 0
    ? features.map((f) => `- ${f}`).join('\n')
    : `- Core application workflow & responsive user interface\n- Secure API integration & data validation\n- Performance optimization & production deployment`

  const dateStr = new Date().toISOString().split('T')[0]

  const markdown = `
# PROJECT BRIEF: ${projectType.toUpperCase()}
*Generated by DANIAL AI Assistant — Preliminary Architecture Document*
*Date: ${dateStr} | Prepared for: ${name} (${company || 'Direct Inquiry'})*

---

### 1. PROJECT OVERVIEW
- **Project Type:** ${projectType}
- **Primary Goal:** ${description}
- **Client / Sponsor:** ${name} ${company ? `(${company})` : ''}

### 2. CORE REQUIRED FEATURES
${featuresList}

### 3. RECOMMENDED TECHNICAL ARCHITECTURE
> *Note: These are preliminary technical recommendations based on Danial's verified engineering patterns.*
- **System Architecture:** ${suggestedArchitecture}
- **Recommended Stack:** ${suggestedTech}
- **Client-Specified Tech:** ${preferredTech}

### 4. PROJECT SCOPE & PARAMETERS
- **Estimated Engineering Complexity:** ${estimatedComplexity}
- **Client Target Timeline:** ${timeline}
- **Client Budget Range:** ${budget}
- **Additional Considerations:** ${notes || 'Standard testing, responsive mobile layouts, and security best practices.'}

### 5. OUTSTANDING ARCHITECTURAL QUESTIONS
1. Are there existing third-party APIs, legacy databases, or authentication systems to integrate?
2. What are the expected peak traffic volumes and user concurrency targets?
3. Does the system require multi-tier role-based permissions or multi-tenant isolation?

---
*Disclaimer: This brief provides architectural recommendations and scoping guidance. Fixed schedules and deliverables are finalized directly upon agreement with Muhammad Danial (DANIAL®).*
  `.trim()

  return {
    title: `${projectType} — Project Brief`,
    complexity: estimatedComplexity,
    suggestedTech,
    suggestedArchitecture,
    markdown,
    summary: `${projectType} brief generated with estimated ${estimatedComplexity} complexity using ${suggestedTech}.`,
  }
}

/**
 * Format structured tool output into a rich, informative, grounded fallback response
 * used when the second-turn LLM synthesis fails, times out, or returns empty text.
 */
export function formatToolResultFallback(toolName, toolResult, query = '') {
  if (!toolResult) {
    return "I reviewed Danial's verified technical records. Muhammad Danial (DANIAL®) specializes in modern full-stack web applications, AI engineering (Agentic workflows, RAG), and interactive 3D WebGL experiences. Please specify what technical stack or project type you would like to explore.";
  }

  if (toolResult.error) {
    return `The requested portfolio inquiry encountered a constraint: ${toolResult.error}. Please feel free to ask directly about Danial's projects, skills, or services.`;
  }

  // 1. Project Brief Generator
  if (toolName === 'project_brief_generator') {
    if (toolResult.markdown) {
      return `Here is the structured **Project Brief** prepared from verified portfolio engineering standards:\n\n${toolResult.markdown}\n\n*Note: This architectural brief is a preliminary recommendation. You can copy, download (.md), or submit it directly to Danial.*`;
    }
    return `Project brief prepared: ${toolResult.summary || 'Architecture scoping complete.'}`;
  }

  // 2. Project Recommendation
  if (toolName === 'project_recommendation') {
    const recs = toolResult.recommendations || [];
    if (recs.length > 0) {
      let text = `Based on your requirements, here are the most relevant verified projects from Danial's portfolio:\n\n`;
      recs.forEach((p, idx) => {
        text += `**${idx + 1}. ${p.title}** (${p.tag || p.category})\n`;
        text += `- **Status:** ${p.status}\n`;
        text += `- **Tech Stack:** ${Array.isArray(p.tech) ? p.tech.slice(0, 6).join(', ') : 'React, TypeScript, Node.js'}\n`;
        text += `- **Overview:** ${p.shortDesc || p.description}\n`;
        if (p.liveUrl) {
          text += `- **Live Platform:** [${p.liveUrl}](${p.liveUrl})\n`;
        } else if (p.githubUrl) {
          text += `- **Source Repository:** [${p.githubUrl}](${p.githubUrl})\n`;
        } else if (p.repoStatus) {
          text += `- **Deployment / Repository Status:** ${p.repoStatus}\n`;
        }
        if (p.matchRationale) {
          text += `- *Match Rationale:* ${p.matchRationale}\n`;
        }
        text += `\n`;
      });
      text += `Would you like more architectural details on any of these, or should we draft a custom project brief for your build?`;
      return text;
    }
  }

  // 3. Portfolio Search
  if (toolName === 'portfolio_search') {
    const parts = [];

    // Academic Education
    if (toolResult.education) {
      parts.push(
        `**Academic Background:**\n- **${toolResult.education.degree}** from ${toolResult.education.institution}.\n  *Details:* ${toolResult.education.status}`
      );
    }

    // Matching Projects
    if (Array.isArray(toolResult.projects) && toolResult.projects.length > 0) {
      let pText = `**Matching Projects:**\n`;
      toolResult.projects.slice(0, 4).forEach((p) => {
        pText += `- **${p.title}** (${p.status}) — ${p.shortDesc || ''}`;
        if (p.liveUrl) pText += ` [Live Demo](${p.liveUrl})`;
        pText += `\n`;
      });
      parts.push(pText);
    }

    // Matching Skills
    if (Array.isArray(toolResult.skills) && toolResult.skills.length > 0) {
      let sText = `**Related Skills & Proficiencies:**\n`;
      toolResult.skills.slice(0, 8).forEach((s) => {
        sText += `- **${s.name}** (${s.category})\n`;
      });
      parts.push(sText);
    }

    // Matching FAQs
    if (Array.isArray(toolResult.faqs) && toolResult.faqs.length > 0) {
      let fText = `**Verified Portfolio Information:**\n`;
      toolResult.faqs.slice(0, 2).forEach((f) => {
        fText += `- **${f.question}**\n  ${f.answer}\n`;
      });
      parts.push(fText);
    }

    if (parts.length > 0) {
      return `Here is the verified information from Danial's portfolio regarding your inquiry:\n\n${parts.join('\n')}\nWould you like more details on any of these items?`;
    }
  }

  // 4. Service Discovery
  if (toolName === 'service_discovery') {
    const s = toolResult.matchedService;
    if (s) {
      let text = `**Recommended Service: ${s.title}**\n\n`;
      text += `${s.description}\n\n`;
      text += `**Key Deliverables:**\n`;
      s.deliverables?.forEach((d) => {
        text += `- ${d}\n`;
      });
      text += `\n**Core Technologies:** ${s.technologies?.join(', ')}\n`;
      text += `**Ideal For:** ${s.idealFor}\n\n`;
      text += `Would you like to initiate a project inquiry or prepare a structured project brief for this?`;
      return text;
    }
  }

  // 5. Lead Qualification
  if (toolName === 'lead_qualification') {
    let text = `Thank you for sharing your project details.\n\n`;
    if (toolResult.suggestedNextQuestion) {
      text += `${toolResult.suggestedNextQuestion}\n\n`;
    }
    if (toolResult.isReadyForBrief) {
      text += `We have enough preliminary details to compile an architectural Project Brief. Would you like me to generate that now?`;
    }
    return text;
  }

  return "I reviewed Danial's verified portfolio and engineering records. Muhammad Danial (DANIAL®) specializes in full-stack web development, Agentic AI architectures, Three.js 3D web experiences, and developer utilities. Feel free to ask about specific projects, technical proficiencies, or generating a project brief.";
}
