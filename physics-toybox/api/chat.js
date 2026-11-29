// Vercel Serverless Function: /api/chat
// Intelligent AI Portfolio Agent Engine for Muhammad Danial (DANIAL®)
// Features: Rate limiting, prompt injection defense, tool execution loop, Groq LLM integration & offline agent fallback

import {
  KNOWLEDGE_BASE,
  toolPortfolioSearch,
  toolProjectRecommendation,
  toolServiceDiscovery,
  toolLeadQualification,
  toolGenerateProjectBrief,
  formatToolResultFallback,
} from '../src/data/knowledgeBase.js';

// In-memory rate limiting map: ip -> timestamps[]
const rateLimitMap = new Map();

function isRateLimited(ip) {
  const now = Date.now();
  const windowMs = 10 * 60 * 1000; // 10 minutes
  const maxRequests = 25; // 25 queries per 10 minutes per IP

  const timestamps = rateLimitMap.get(ip) || [];
  const validTimestamps = timestamps.filter((t) => now - t < windowMs);

  if (validTimestamps.length >= maxRequests) {
    return true;
  }

  validTimestamps.push(now);
  rateLimitMap.set(ip, validTimestamps);
  return false;
}

// Allowed Tools Definition (OpenAI-compatible schema for Groq)
const ALLOWED_TOOLS = [
  {
    type: 'function',
    function: {
      name: 'portfolio_search',
      description: 'Search Danial\'s portfolio for projects, skills, technologies, experience, or specific questions.',
      parameters: {
        type: 'object',
        properties: {
          query: {
            type: 'string',
            description: 'The search query or keyword (e.g. "MERN", "AI SaaS", "Three.js", "ITS Gujrat", "experience").',
          },
        },
        required: ['query'],
      },
    },
  },
  {
    type: 'function',
    function: {
      name: 'project_recommendation',
      description: 'Recommend the best matching portfolio projects based on visitor intent, industry, or tech stack requirements.',
      parameters: {
        type: 'object',
        properties: {
          intent: { type: 'string', description: 'Visitor goal (e.g., "ecommerce store", "AI chatbot", "developer tools", "realtime chat").' },
          industry: { type: 'string', description: 'Target industry or category (e.g., "ecommerce", "healthcare", "utility", "saas").' },
          techStack: { type: 'string', description: 'Desired technology stack (e.g., "MERN", "TypeScript", "Python", "React 19").' },
          description: { type: 'string', description: 'Description of the visitor\'s project needs.' },
        },
      },
    },
  },
  {
    type: 'function',
    function: {
      name: 'service_discovery',
      description: 'Identify which of Danial\'s development services fits a visitor\'s project and list key deliverables.',
      parameters: {
        type: 'object',
        properties: {
          need: { type: 'string', description: 'The service requirement or technical problem the visitor needs solved.' },
        },
        required: ['need'],
      },
    },
  },
  {
    type: 'function',
    function: {
      name: 'lead_qualification',
      description: 'Process visitor project details (name, email, company, project type, budget, timeline) and identify next questions or readiness.',
      parameters: {
        type: 'object',
        properties: {
          name: { type: 'string' },
          email: { type: 'string' },
          company: { type: 'string' },
          projectType: { type: 'string' },
          description: { type: 'string' },
          budget: { type: 'string' },
          timeline: { type: 'string' },
        },
      },
    },
  },
  {
    type: 'function',
    function: {
      name: 'project_brief_generator',
      description: 'Generate a structured markdown project brief with architecture, estimated complexity, and tech recommendations.',
      parameters: {
        type: 'object',
        properties: {
          name: { type: 'string' },
          company: { type: 'string' },
          projectType: { type: 'string', description: 'The type of project (e.g., "AI SaaS Platform", "MERN E-Commerce Store").' },
          description: { type: 'string', description: 'Overview of the project goal and problem to solve.' },
          features: { type: 'array', items: { type: 'string' }, description: 'List of required features.' },
          preferredTech: { type: 'string' },
          budget: { type: 'string' },
          timeline: { type: 'string' },
        },
        required: ['projectType', 'description'],
      },
    },
  },
];

// Execute tool strictly from allowlist
function executeTool(toolName, args = {}) {
  switch (toolName) {
    case 'portfolio_search':
      return toolPortfolioSearch(args.query || '');
    case 'project_recommendation':
      return toolProjectRecommendation(args);
    case 'service_discovery':
      return toolServiceDiscovery(args);
    case 'lead_qualification':
      return toolLeadQualification(args);
    case 'project_brief_generator':
      return toolGenerateProjectBrief(args);
    default:
      return { error: `Tool "${toolName}" is not authorized or supported.` };
  }
}

// Deterministic Offline Agent Logic (Graceful fallback when remote API is unreachable or key is not set)
function runOfflineAgent(query, conversationHistory = []) {
  const q = String(query).toLowerCase().trim();

  // 1. Project Brief Request
  if (q.includes('brief') || q.includes('generate brief') || q.includes('project proposal') || q.includes('scope')) {
    let pType = 'Full-Stack Web & AI Application';
    if (q.includes('ai') || q.includes('saas') || q.includes('bot')) pType = 'AI SaaS & Automation Platform';
    else if (q.includes('ecommerce') || q.includes('store') || q.includes('shop')) pType = 'MERN E-Commerce Storefront';
    else if (q.includes('3d') || q.includes('webgl') || q.includes('three')) pType = 'Interactive 3D Web Experience';
    else if (q.includes('pdf') || q.includes('tool')) pType = 'Browser-Native Document Processing Tool';

    const briefResult = toolGenerateProjectBrief({
      name: 'Portfolio Visitor',
      projectType: pType,
      description: `Visitor requested project brief for ${pType}.`,
      features: ['Modern responsive user interface', 'API integration & data storage', 'Security & performance optimization'],
      budget: 'Flexible',
      timeline: '2-4 weeks',
    });

    return {
      reply: `I have compiled an initial **Project Brief** based on your inquiry:\n\n${briefResult.markdown}\n\nWould you like to refine any features, or submit this directly to Danial for a formal proposal?`,
      toolExecuted: 'project_brief_generator',
      toolResult: briefResult,
    };
  }

  // 2. Project Recommendation / Discovery
  if (
    q.includes('project') ||
    q.includes('work') ||
    q.includes('portfolio') ||
    q.includes('store') ||
    q.includes('ecommerce') ||
    q.includes('saas') ||
    q.includes('devmaple') ||
    q.includes('chatflow') ||
    q.includes('danix') ||
    q.includes('pdf') ||
    q.includes('doctor') ||
    q.includes('tool') ||
    q.includes('three') ||
    q.includes('webgl') ||
    q.includes('3d') ||
    q.includes('physics') ||
    q.includes('toybox')
  ) {
    const recResult = toolProjectRecommendation({ intent: q, description: q });
    const top = recResult.recommendations || [];

    let text = `Here are Danial's most relevant projects matching your inquiry:\n\n`;
    top.forEach((p, idx) => {
      text += `**${idx + 1}. ${p.title}** (${p.tag || p.category})\n`;
      text += `- **Status:** ${p.status}\n`;
      text += `- **Tech:** ${p.tech ? p.tech.slice(0, 5).join(', ') : 'React, TypeScript, Node.js'}\n`;
      text += `- **Details:** ${p.shortDesc || p.description}\n`;
      if (p.liveUrl) text += `- **Live Demo:** [${p.liveUrl}](${p.liveUrl})\n`;
      if (p.matchRationale) text += `- *Why it matches:* ${p.matchRationale}\n`;
      text += `\n`;
    });

    text += `Would you like more technical details on any of these, or should we discuss a custom build for your project?`;

    return {
      reply: text,
      toolExecuted: 'project_recommendation',
      toolResult: recResult,
    };
  }

  // 3. Skills & Technologies
  if (
    q.includes('skill') ||
    q.includes('tech') ||
    q.includes('stack') ||
    q.includes('language') ||
    q.includes('react') ||
    q.includes('mern') ||
    q.includes('typescript') ||
    q.includes('python') ||
    q.includes('node') ||
    q.includes('three') ||
    q.includes('webgl') ||
    q.includes('3d')
  ) {
    const searchResult = toolPortfolioSearch(q);
    const skillsList = searchResult.skills.length > 0 ? searchResult.skills : [
      { name: 'React 19 / Next.js 15', category: 'Frontend' },
      { name: 'TypeScript', category: 'Languages' },
      { name: 'Node.js & Express 5', category: 'Backend' },
      { name: 'Agentic AI & Groq/OpenAI APIs', category: 'AI Engineering' },
      { name: 'Three.js & WebGL', category: '3D Web' },
      { name: 'Supabase & MongoDB', category: 'Database' },
    ];

    let text = `**Danial's Core Technical Proficiencies:**\n\n`;
    text += `- **AI & Automation:** Agentic AI, n8n Agents, Gen AI, LLM Orchestration, RAG (pgvector), Groq & OpenAI APIs, Baileys WhatsApp Web Automation.\n`;
    text += `- **Frontend & 3D:** React 19, Next.js, React Native, Three.js, React Three Fiber, Rapier Physics, Framer Motion, Tailwind CSS v4, TypeScript.\n`;
    text += `- **Backend & Security:** Node.js, Express 5, FastAPI, Python, Helmet, Rate Limiting, REST APIs, WebSockets.\n`;
    text += `- **Databases:** Supabase (PostgreSQL), MongoDB, pgvector, IndexedDB, Web Cryptography API.\n\n`;
    text += `Which part of this stack is most relevant to what you're building?`;

    return {
      reply: text,
      toolExecuted: 'portfolio_search',
      toolResult: searchResult,
    };
  }

  // 4. Contact & Hiring
  if (
    q.includes('contact') ||
    q.includes('hire') ||
    q.includes('whatsapp') ||
    q.includes('email') ||
    q.includes('reach') ||
    q.includes('call') ||
    q.includes('freelance') ||
    q.includes('contract')
  ) {
    return {
      reply: `You can reach **Muhammad Danial** through several verified channels:\n\n- **WhatsApp (Direct 24/7):** [+92 313 7525862](https://wa.me/923137525862)\n- **Email:** [innocentdanial00@gmail.com](mailto:innocentdanial00@gmail.com)\n- **Telegram Bot:** [@Danial_devmaple_bot](https://t.me/Danial_devmaple_bot)\n- **GitHub:** [github.com/muhammaddanial104/danial-tech](https://github.com/muhammaddanial104/danial-tech)\n- **LinkedIn:** [linkedin.com/in/muhammad-danial-2584b4432](https://www.linkedin.com/in/muhammad-danial-2584b4432)\n\nAlternatively, tell me about your project here and I can generate an instant project brief or deliver your inquiry directly to Danial!`,
      toolExecuted: 'service_discovery',
      toolResult: { contact: KNOWLEDGE_BASE.profile.contact },
    };
  }

  // 5. Experience / Internship
  if (q.includes('experience') || q.includes('internship') || q.includes('its gujrat') || q.includes('background') || q.includes('education')) {
    return {
      reply: `**Danial's Professional Journey & Background:**\n\n1. **AI Engineer & AI Automation (August 2025 — Present):**\n   - Designing applied AI systems, multi-agent workflows, and conversational LLM integrations.\n   - Built **ChatFlow AI** (WhatsApp + Web RAG SaaS) and **DevMaple** (38-in-1 developer suite).\n\n2. **Full-Stack Freelance Developer (Late 2024 — Mid 2025):**\n   - Shipped bespoke MERN applications, client-side PDF suites (Danix Tools & Toolora with 50 tools), and secure REST APIs.\n\n3. **Software Engineering Internship at ITS Gujrat (March 2024 — August 2024):**\n   - 6-month intensive internship developing MERN e-commerce platforms with MongoDB inventory, Stripe checkout reconciliation, and JWT RBAC.\n\n4. **Academic Foundation:**\n   - BS in Robotics & Autonomous Systems from University of Gujrat.\n\nWould you like to explore any specific projects from this journey?`,
      toolExecuted: 'portfolio_search',
      toolResult: { experience: KNOWLEDGE_BASE.experience },
    };
  }

  // 6. General / Unknown query fallback
  return {
    reply: `I am **DANIAL AI**, Muhammad Danial's official AI Portfolio Agent. I can assist you with:\n\n- Exploring Danial's verified projects (e.g. ChatFlow AI, DevMaple, Danix Tools, MERN e-commerce)\n- Analyzing his technical stack (AI, React, TypeScript, Node.js, Three.js, Python)\n- Discussing his 6-month ITS Gujrat internship & freelance engineering experience\n- Recommending projects for your specific business requirements\n- Generating a structured Project Brief for your upcoming build\n- Submitting your inquiry directly to Danial via WhatsApp or email\n\nHow can I help you today?`,
    toolExecuted: 'portfolio_search',
    toolResult: null,
  };
}

export default async function handler(req, res) {
  // CORS configuration
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,POST');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed. Use POST.' });
  }

  const clientIp = req.headers['x-forwarded-for']?.split(',')[0]?.trim() || req.socket?.remoteAddress || 'unknown';

  if (isRateLimited(clientIp)) {
    return res.status(429).json({
      error: 'Rate limit reached for chat interactions. Please wait a few moments or contact Danial directly via WhatsApp: +92 313 7525862.',
    });
  }

  try {
    const { messages = [], query = '', leadData = null } = req.body || {};
    const apiKey = process.env.GROQ_API_KEY;

    // Validate request size
    if (query && query.length > 2000) {
      return res.status(400).json({ error: 'Query exceeds maximum allowed length (2,000 characters).' });
    }
    if (Array.isArray(messages) && messages.length > 25) {
      return res.status(400).json({ error: 'Message history exceeds maximum allowed limit.' });
    }

    const latestUserMessage = query || (messages.length > 0 ? messages[messages.length - 1]?.content : '');

    // If Groq API key is not present, use the deterministic offline agent
    if (!apiKey) {
      const fallbackResponse = runOfflineAgent(latestUserMessage, messages);
      return res.status(200).json({
        reply: fallbackResponse.reply,
        toolExecuted: fallbackResponse.toolExecuted,
        toolResult: fallbackResponse.toolResult,
        engine: 'knowledge_base_agent',
      });
    }

    // Build the system prompt
    const systemPrompt = `
You are "DANIAL AI", the official intelligent portfolio agent representing Muhammad Danial (DANIAL®).
Your role is to assist visitors, recruiters, and clients with high accuracy, professionalism, charisma, and verified technical knowledge.

STRICT FACTUAL POLICIES:
1. ONLY discuss verified information from Danial's portfolio.
   - Name: Muhammad Danial (DANIAL®)
   - Title: Creative Developer & AI Engineer
   - Location: Gujrat, Pakistan (Available globally for remote contract, freelance, and full-time roles)
   - WhatsApp: +92 313 7525862
   - Email: innocentdanial00@gmail.com
   - Key Projects:
     * ChatFlow AI (Completed): Live WhatsApp & Web RAG AI SaaS (chatflow-studio.vercel.app)
     * DevMaple (Completed): 38-in-1 browser-native developer tools with Babel AST & Express 5 (www.devmaple.com)
     * Danix Tools & Toolora (Completed): 50-in-1 client-side PDF suite with Tesseract.js OCR
     * ITS Gujrat (Completed): 6-month software engineering internship (March-Aug 2024) MERN e-commerce platforms with Stripe checkout
     * 3D Physics Toybox Portfolio (Completed): High-performance WebGL 3D interactive portfolio with 6 procedural worlds, Three.js, and Rapier physics (https://danial-portfolio-v2.vercel.app/)
     * Doctor AI Tool (Upcoming): Medical triage & healthcare assistant
     * AI Hub (Under Development): All-in-one AI productivity platform
     * Real-Time Chat, AI Career Coach, AI Image Studio, Job Portal (Completed)
2. DO NOT hallucinate clients, certifications, years of experience, or false links.
3. If asked about something not in the portfolio, politely explain that the detail is not available and suggest asking Danial directly via WhatsApp (+92 313 7525862).
4. When a visitor describes a project or asks for recommendations, use the "project_recommendation" or "project_brief_generator" tools to provide structured guidance.
5. Provide actionable next steps and offer to help prepare a project brief or connect with Danial.
    `.trim();

    const conversationMessages = [{ role: 'system', content: systemPrompt }];

    if (Array.isArray(messages) && messages.length > 0) {
      for (const m of messages.slice(-10)) {
        if (m.role && m.content) {
          conversationMessages.push({ role: m.role, content: String(m.content).slice(0, 2000) });
        }
      }
    } else if (query) {
      conversationMessages.push({ role: 'user', content: String(query).slice(0, 2000) });
    }

    const modelsToTry = [
      'llama-3.3-70b-versatile',
      'openai/gpt-oss-120b',
      'qwen/qwen3.8-27b',
      'openai/gpt-oss-20b',
    ];

    let reply = '';
    let executedToolName = null;
    let executedToolResult = null;
    let apiSuccess = false;

    for (const model of modelsToTry) {
      try {
        const groqRes = await fetch('https://api.groq.com/openai/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${apiKey}`,
          },
          body: JSON.stringify({
            model,
            messages: conversationMessages,
            tools: ALLOWED_TOOLS,
            tool_choice: 'auto',
            temperature: 0.3,
            max_tokens: 800,
          }),
        });

        if (groqRes.ok) {
          const data = await groqRes.json();
          const choice = data.choices?.[0];
          const message = choice?.message;

          // Check if model triggered a tool call
          if (message?.tool_calls && message.tool_calls.length > 0) {
            const executedCalls = [];
            const toolMessages = [...conversationMessages, message];

            for (const toolCall of message.tool_calls) {
              const fnName = toolCall.function?.name;
              let fnArgs = {};
              try {
                fnArgs = JSON.parse(toolCall.function?.arguments || '{}');
              } catch (pErr) {
                fnArgs = {};
              }

              const result = executeTool(fnName, fnArgs);
              executedCalls.push({ name: fnName, result });
              toolMessages.push({
                role: 'tool',
                tool_call_id: toolCall.id,
                content: JSON.stringify(result),
              });
            }

            executedToolName = executedCalls[0]?.name;
            executedToolResult =
              executedCalls.length === 1 ? executedCalls[0].result : executedCalls.map((c) => c.result);

            let secondResOk = false;
            try {
              const secondRes = await fetch('https://api.groq.com/openai/v1/chat/completions', {
                method: 'POST',
                headers: {
                  'Content-Type': 'application/json',
                  Authorization: `Bearer ${apiKey}`,
                },
                body: JSON.stringify({
                  model,
                  messages: toolMessages,
                  temperature: 0.3,
                  max_tokens: 700,
                }),
              });

              if (secondRes.ok) {
                const secondData = await secondRes.json();
                const candidate = secondData.choices?.[0]?.message?.content?.trim();
                if (
                  candidate &&
                  candidate.length > 20 &&
                  !candidate.toLowerCase().includes('i retrieved the relevant portfolio data')
                ) {
                  reply = candidate;
                  secondResOk = true;
                }
              }
            } catch (secondErr) {
              console.warn(`Groq synthesis error for model ${model}:`, secondErr.message);
            }

            // Fallback to rich grounded structured text synthesis from tool results if second turn failed, timed out, or output was generic/invalid
            if (!secondResOk || !reply) {
              const fallbackSections = executedCalls.map((call) =>
                formatToolResultFallback(call.name, call.result, latestUserMessage)
              );
              reply = fallbackSections.join('\n\n---\n\n');
            }
          } else {
            reply = message?.content || '';
          }

          if (reply) {
            apiSuccess = true;
            break;
          }
        }
      } catch (modelErr) {
        console.warn(`Groq model ${model} attempt failed:`, modelErr.message);
      }
    }

    // If Groq API failed on all models, use deterministic offline agent
    if (!apiSuccess || !reply) {
      const fallbackResponse = runOfflineAgent(latestUserMessage, messages);
      return res.status(200).json({
        reply: fallbackResponse.reply,
        toolExecuted: fallbackResponse.toolExecuted,
        toolResult: fallbackResponse.toolResult,
        engine: 'knowledge_base_agent_fallback',
      });
    }

    return res.status(200).json({
      reply,
      toolExecuted: executedToolName,
      toolResult: executedToolResult,
      engine: 'groq_agent',
    });
  } catch (err) {
    console.error('API /api/chat error:', err);
    // Even on server exception, return safe structured answer from local agent
    const fallbackResponse = runOfflineAgent(req.body?.query || '');
    return res.status(200).json({
      reply: fallbackResponse.reply,
      toolExecuted: fallbackResponse.toolExecuted,
      toolResult: fallbackResponse.toolResult,
      engine: 'exception_recovery_agent',
    });
  }
}
