import React, { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowRight,
  Minus,
  Maximize2,
  X,
  Mic,
  Paperclip,
  Loader2,
  ExternalLink,
  RotateCcw,
} from 'lucide-react'
import {
  toolPortfolioSearch,
  toolProjectRecommendation,
  toolGenerateProjectBrief,
} from '../data/knowledgeBase.js'

const QUICK_CHIPS = [
  { label: 'Show AI SaaS', prompt: 'Show me Danial\'s AI SaaS and automation projects' },
  { label: 'Tech Stack', prompt: 'What is Danial\'s core tech stack and AI architecture?' },
  { label: 'Start Project', prompt: 'I want to generate a project brief to start a project with Danial' },
]

const INITIAL_MESSAGE = {
  id: 'hero-welcome',
  role: 'assistant',
  content:
    "Hello! I can walk you through Danial's core AI architectures, GitHub repositories, or live agents. What are you building?",
  projects: null,
}

function SparkleStarIcon({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 2L14.3 9.7L22 12L14.3 14.3L12 22L9.7 14.3L2 12L9.7 9.7L12 2Z"
        fill="url(#heroSparkleGrad)"
      />
      <defs>
        <linearGradient id="heroSparkleGrad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FF884B" />
          <stop offset="1" stopColor="#FF5757" />
        </linearGradient>
      </defs>
    </svg>
  )
}

function formatCompactReply(text) {
  if (!text) return ''
  // Strip heavy markdown headings for clean compact hero bubble rendering
  return text
    .replace(/^#{1,3}\s+/gm, '')
    .replace(/\*\*(.*?)\*\*/g, '$1')
    .trim()
}

export default function HeroAICommandCard() {
  const [messages, setMessages] = useState([INITIAL_MESSAGE])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)
  const [isExpanded, setIsExpanded] = useState(false)

  const inputRef = useRef(null)
  const scrollContainerRef = useRef(null)

  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = scrollContainerRef.current.scrollHeight
    }
  }, [messages, isLoading])

  const handleReset = () => {
    setMessages([INITIAL_MESSAGE])
    setInput('')
    setIsLoading(false)
    setIsMinimized(false)
  }

  const handleSend = async (overrideText) => {
    const query = (overrideText ?? input).trim()
    if (!query || isLoading) return

    setInput('')
    setIsMinimized(false)

    const userMsg = {
      id: `hero-user-${Date.now()}`,
      role: 'user',
      content: query,
    }

    const nextHistory = [...messages, userMsg]
    setMessages(nextHistory)
    setIsLoading(true)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: nextHistory.map((m) => ({ role: m.role, content: m.content })),
          query,
        }),
      })

      if (response.ok) {
        const data = await response.json()
        const projects =
          data.toolResult?.recommendations ||
          data.toolResult?.matchedProjects ||
          null

        setMessages((prev) => [
          ...prev,
          {
            id: `hero-ai-${Date.now()}`,
            role: 'assistant',
            content: formatCompactReply(data.reply || 'Here are the details from Danial\'s portfolio.'),
            projects: Array.isArray(projects) ? projects.slice(0, 3) : null,
          },
        ])
      } else {
        throw new Error(`HTTP ${response.status}`)
      }
    } catch {
      // Resilient client-side fallback when local dev doesn't run Vercel serverless /api/chat
      const lowerQ = query.toLowerCase()
      let reply = ''
      let matchedProjects = null

      if (lowerQ.includes('brief') || lowerQ.includes('start') || lowerQ.includes('hire')) {
        const brief = toolGenerateProjectBrief({
          projectType: lowerQ.includes('ai') ? 'AI SaaS Platform' : 'Full-Stack Web & AI System',
          description: query,
          features: ['Autonomous AI Workflow', 'Modern React + Node Architecture', 'Production Deployment'],
        })
        reply = `Project brief initialized (${brief.estimatedComplexity} complexity). Reach Danial directly via the Contact page or WhatsApp (+92 313 7525862) to kick off!`
      } else if (
        lowerQ.includes('saas') ||
        lowerQ.includes('project') ||
        lowerQ.includes('work') ||
        lowerQ.includes('ai')
      ) {
        const rec = toolProjectRecommendation({ intent: query, description: query })
        matchedProjects = rec.recommendations?.slice(0, 3) || null
        reply =
          "Here are Danial's top verified production projects matching your query:"
      } else if (lowerQ.includes('stack') || lowerQ.includes('tech') || lowerQ.includes('skill')) {
        reply =
          'Core Stack: React 18, Next.js, Node.js, Express, MongoDB, Three.js / R3F, Python, LangGraph & Groq LLM Agents, Tailwind CSS, and Vercel Serverless.'
      } else {
        const search = toolPortfolioSearch(query)
        matchedProjects = search.matchedProjects?.slice(0, 2) || null
        reply =
          search.summary ||
          "Danial builds full-stack MERN applications, 3D WebGL experiences, and autonomous AI agent pipelines. Ask about any project or click 'Start Project'!"
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `hero-fallback-${Date.now()}`,
          role: 'assistant',
          content: reply,
          projects: matchedProjects,
        },
      ])
    } finally {
      setIsLoading(false)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    handleSend()
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 28, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.85, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className="relative w-full max-w-[520px] mx-auto lg:ml-auto lg:mr-0"
    >
      {/* Gentle Continuous Zero-Gravity Levitation Wrapper */}
      <motion.div
        animate={{ y: [0, -7, 0] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
        whileHover={{ scale: 1.012, transition: { type: 'spring', stiffness: 280, damping: 22 } }}
        className="relative"
      >
      {/* Ambient Coral-Left & Electric-Violet-Right Outer Aura Glow (Animated breathing pulse) */}
      <motion.div
        aria-hidden="true"
        animate={{ opacity: [0.68, 0.92, 0.68], scale: [1, 1.025, 1] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -inset-6 -z-10 rounded-[32px] blur-3xl"
        style={{
          background:
            'radial-gradient(circle at 12% 35%, rgba(255, 120, 75, 0.42), transparent 52%), radial-gradient(circle at 88% 72%, rgba(168, 85, 247, 0.48), transparent 54%), radial-gradient(circle at 22% 92%, rgba(255, 87, 87, 0.34), transparent 50%)',
        }}
      />

      {/* Glowing Gradient Rim Wrapper (1.5px Coral -> Orange -> Violet Border) */}
      <div
        className="relative rounded-[20px] p-[1.5px] shadow-[0_24px_80px_rgba(0,0,0,0.75)]"
        style={{
          background:
            'linear-gradient(135deg, rgba(255, 136, 75, 0.85) 0%, rgba(255, 87, 87, 0.55) 35%, rgba(168, 85, 247, 0.8) 78%, rgba(168, 85, 247, 0.5) 100%)',
        }}
      >
        {/* Inner Deep Frosted Glass Card */}
        <div className="relative flex flex-col rounded-[18.5px] bg-[#0B0E18]/95 backdrop-blur-2xl overflow-hidden">
          {/* Card Header */}
          <div className="flex items-start justify-between gap-2 sm:gap-3 px-4 sm:px-5 pt-4 pb-3.5 border-b border-white/[0.07]">
            <div className="flex items-center gap-3 min-w-0">
              {/* 4-Point Coral Sparkle Avatar Badge */}
              <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl bg-[#1A1525] border border-[#FF5757]/25 shadow-[inset_0_0_12px_rgba(255,87,87,0.18)]">
                <SparkleStarIcon className="w-4 h-4" />
              </div>

              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h2 className="font-display text-[13px] font-bold tracking-[0.06em] text-[#F9FAFB] uppercase truncate">
                    DANIAL AI AGENT
                  </h2>
                  <span
                    className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.85)] flex-shrink-0"
                    title="Online"
                  />
                </div>
                <p className="text-[11px] text-[#9CA3AF] truncate mt-0.5">
                  v2.4 <span className="mx-1 text-[#4B5563]">•</span> Autonomous Portfolio Assistant
                </p>
              </div>
            </div>

            {/* Right Controls + Ready Status Pill */}
            <div className="flex flex-col items-end gap-1.5 flex-shrink-0">
              <div className="flex items-center gap-2 text-[#6B7280]">
                <button
                  type="button"
                  onClick={() => setIsMinimized((prev) => !prev)}
                  className="p-0.5 hover:text-[#F9FAFB] transition-colors"
                  aria-label="Toggle compact view"
                  title="Minimize"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsExpanded((prev) => !prev)}
                  className="p-0.5 hover:text-[#F9FAFB] transition-colors"
                  aria-label="Expand chat height"
                  title="Expand"
                >
                  <Maximize2 className="w-3 h-3" />
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="p-0.5 hover:text-[#FF5757] transition-colors"
                  aria-label="Reset conversation"
                  title="Reset chat"
                >
                  {messages.length > 1 ? <RotateCcw className="w-3 h-3" /> : <X className="w-3.5 h-3.5" />}
                </button>
              </div>

              <span className="inline-flex items-center rounded-md border border-white/[0.08] bg-[#141826] px-2 py-0.5 font-mono text-[10px] tracking-wide text-[#9CA3AF]">
                {isLoading ? 'Thinking...' : 'Ready'}
              </span>
            </div>
          </div>

          {/* Collapsible Interactive Body */}
          <AnimatePresence initial={false}>
            {!isMinimized && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="flex flex-col px-4 sm:px-5 pt-4 pb-3"
              >
                {/* Top Command Prompt Bar (Exact Design 4 Signature Element) */}
                <button
                  type="button"
                  onClick={() => inputRef.current?.focus()}
                  className="w-full text-left rounded-xl border border-white/[0.08] bg-[#141827]/90 hover:border-[#FF5757]/35 px-3.5 sm:px-4 py-2.5 text-[12px] sm:text-[13px] text-[#9CA3AF] transition-colors flex items-center gap-1.5 mb-3.5"
                >
                  <span className="inline-block h-3.5 w-[1.5px] bg-[#9CA3AF] animate-pulse" />
                  <span className="truncate">Ask about my projects, stack, or generate a brief...</span>
                </button>

                {/* Scrollable Messages Area */}
                <div
                  ref={scrollContainerRef}
                  className={`flex flex-col gap-3 overflow-y-auto pr-1 transition-all duration-300 ${
                    isExpanded ? 'min-h-[290px] max-h-[340px]' : 'min-h-[210px] max-h-[245px]'
                  }`}
                >
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
                    >
                      <div
                        className={`max-w-[92%] rounded-xl px-4 py-3 text-[13px] leading-relaxed ${
                          msg.role === 'user'
                            ? 'bg-gradient-to-r from-[#FF5757]/20 to-[#FF884B]/15 border border-[#FF5757]/35 text-[#F9FAFB]'
                            : 'bg-[#151929]/95 border border-white/[0.07] text-[#E5E7EB]'
                        }`}
                      >
                        <p className="whitespace-pre-line">{msg.content}</p>

                        {/* Optional Matched Project Links */}
                        {msg.projects && msg.projects.length > 0 && (
                          <div className="mt-2.5 flex flex-wrap gap-1.5">
                            {msg.projects.map((proj, idx) => (
                              <a
                                key={proj.id || idx}
                                href={proj.liveUrl || proj.url || '/projects'}
                                target={proj.liveUrl ? '_blank' : undefined}
                                rel={proj.liveUrl ? 'noreferrer' : undefined}
                                className="inline-flex items-center gap-1 rounded-lg border border-white/[0.1] bg-[#0D101B] px-2.5 py-1 text-[11px] font-medium text-[#FF884B] hover:border-[#FF5757]/50 hover:text-[#F9FAFB] transition-colors"
                              >
                                <span>{proj.title || proj.name}</span>
                                <ExternalLink className="w-2.5 h-2.5" />
                              </a>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}

                  {/* Quick-Action Pill Chips (Visible right below welcome message) */}
                  {messages.length === 1 && !isLoading && (
                    <div className="flex flex-wrap items-center gap-2 pt-0.5">
                      {QUICK_CHIPS.map((chip) => (
                        <button
                          key={chip.label}
                          type="button"
                          onClick={() => handleSend(chip.prompt)}
                          className="rounded-full border border-white/[0.1] bg-[#141827] hover:bg-[#1C2136] hover:border-[#FF5757]/50 px-3.5 py-1.5 text-[12px] font-medium text-[#D1D5DB] hover:text-[#F9FAFB] transition-all duration-200"
                        >
                          {chip.label}
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Loading Bubble */}
                  {isLoading && (
                    <div className="flex items-center gap-2 self-start rounded-xl border border-white/[0.07] bg-[#151929]/95 px-3.5 py-2.5 text-xs text-[#9CA3AF]">
                      <Loader2 className="w-3.5 h-3.5 animate-spin text-[#FF884B]" />
                      <span>Synthesizing response...</span>
                    </div>
                  )}
                </div>

                {/* Bottom Input Bar */}
                <form
                  onSubmit={handleSubmit}
                  className="mt-4 flex items-center gap-2 rounded-xl border border-white/[0.08] bg-[#131725] focus-within:border-[#FF5757]/50 px-3.5 py-2 transition-colors"
                >
                  <input
                    ref={inputRef}
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask anything..."
                    aria-label="Ask Danial AI Agent anything"
                    className="w-full bg-transparent text-[13px] text-[#F9FAFB] placeholder-[#6B7280] focus:outline-none"
                  />

                  <div className="flex items-center gap-1.5 flex-shrink-0">
                    <button
                      type="button"
                      onClick={() => handleSend('What is Danial\'s core tech stack?')}
                      className="p-1.5 text-[#6B7280] hover:text-[#D1D5DB] transition-colors"
                      aria-label="Quick voice prompt"
                      title="Quick stack query"
                    >
                      <Mic className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSend('Generate a project brief for my idea')}
                      className="p-1.5 text-[#6B7280] hover:text-[#D1D5DB] transition-colors"
                      aria-label="Attach or generate brief"
                      title="Generate project brief"
                    >
                      <Paperclip className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="submit"
                      disabled={isLoading || !input.trim()}
                      aria-label="Send message"
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-r from-[#FF5757] to-[#FF884B] text-white shadow-[0_0_16px_rgba(255,87,87,0.45)] hover:brightness-110 disabled:opacity-60 transition-all"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </form>

                {/* Subtle Footer Attribution */}
                <p className="mt-2.5 text-center font-mono text-[10.5px] text-[#6B7280] tracking-wide">
                  Powered by custom LLM mesh <span className="mx-1">•</span> Danial OS v2.4
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
      </motion.div>
    </motion.div>
  )
}
