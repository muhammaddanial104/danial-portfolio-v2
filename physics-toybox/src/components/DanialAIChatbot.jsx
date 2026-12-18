import React, { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  MessageSquare,
  X,
  Send,
  Sparkles,
  Bot,
  User,
  ArrowUpRight,
  RotateCcw,
  Minimize2,
  Copy,
  Check,
  Download,
  SendHorizontal,
  FileText,
  Layers,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  Terminal,
} from 'lucide-react'
import {
  toolPortfolioSearch,
  toolProjectRecommendation,
  toolGenerateProjectBrief,
  toolLeadQualification,
} from '../data/knowledgeBase.js'

const QUICK_ACTIONS = [
  { label: '🚀 Recommend a Project', prompt: 'Recommend a project based on my needs' },
  { label: '💼 Show Best Projects', prompt: 'Show me your best production projects' },
  { label: '📋 Generate Project Brief', prompt: 'I want to generate a project brief for my idea' },
  { label: '⚡ Danial\'s Skills', prompt: 'What technologies and skills does Danial specialize in?' },
  { label: '📱 How to Hire Danial', prompt: 'How can I hire Danial or start a collaboration?' },
]

const INITIAL_WELCOME = {
  id: 'welcome-agent',
  role: 'assistant',
  content: `Hello! I'm **DANIAL AI**, Muhammad Danial's autonomous portfolio agent.

I can help you:
- **Discover matching projects** from Danial's verified portfolio
- **Analyze technical capabilities** (AI Engineering, MERN, Three.js, Python)
- **Generate a structured Project Brief** with suggested architecture
- **Qualify requirements** and deliver your project inquiry directly to Danial

What are you building or exploring today?`,
  toolExecuted: null,
  toolResult: null,
  timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
}

export default function DanialAIChatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([INITIAL_WELCOME])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [hasUnread, setHasUnread] = useState(true)
  const [showTooltip, setShowTooltip] = useState(true)
  const [copiedId, setCopiedId] = useState(null)
  const [isSubmittingLead, setIsSubmittingLead] = useState(false)
  const [submissionFeedback, setSubmissionFeedback] = useState(null)

  const messagesEndRef = useRef(null)
  const inputRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    if (isOpen) {
      scrollToBottom()
      setHasUnread(false)
      setShowTooltip(false)
      setTimeout(() => inputRef.current?.focus(), 250)
    }
  }, [isOpen, messages, isLoading])

  // Handle ESC key to close chat
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen])

  // Copy message content to clipboard
  const handleCopyMessage = async (msgId, text) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedId(msgId)
      setTimeout(() => setCopiedId(null), 2000)
    } catch (err) {
      console.error('Failed to copy message:', err)
    }
  }

  // Download project brief as a Markdown file
  const handleDownloadBrief = (briefMarkdown, title = 'Danial_Project_Brief') => {
    try {
      const blob = new Blob([briefMarkdown], { type: 'text/markdown;charset=utf-8' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `${title.toLowerCase().replace(/[^a-z0-9]/g, '_')}.md`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)
    } catch (err) {
      console.error('Download brief error:', err)
    }
  }

  // Direct Lead Submission to /api/contact from the Chatbot
  const handleSubmitLeadFromChat = async (briefData) => {
    setIsSubmittingLead(true)
    setSubmissionFeedback(null)

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: briefData.name || 'Chat Visitor',
          email: briefData.email || 'inquiry_via_chat@danial.tech',
          projectType: briefData.projectType || 'Project Brief via AI Agent',
          message: briefData.markdown || briefData.summary || 'Project brief submitted via portfolio AI agent.',
          budget: briefData.budget || 'Flexible',
          timeline: briefData.timeline || 'Discuss with Danial',
          source: 'danial_ai_agent_chat',
        }),
      })

      const data = await res.json()

      if (res.ok && data.success) {
        setSubmissionFeedback({
          success: true,
          message: 'Project details received! Danial will review your brief and reach out shortly.',
        })
      } else {
        setSubmissionFeedback({
          success: false,
          message: data.error || 'Submission could not be completed. Please message Danial on WhatsApp: +92 313 7525862.',
        })
      }
    } catch (err) {
      // Local fallback simulation if serverless function not running in dev
      setSubmissionFeedback({
        success: true,
        message: 'Project details staged for Danial. You can also message him directly on WhatsApp: +92 313 7525862.',
      })
    } finally {
      setIsSubmittingLead(false)
    }
  }

  // Send message to AI Agent
  const handleSend = async (textToSend) => {
    const query = (textToSend || input).trim()
    if (!query || isLoading) return

    setInput('')
    const userMsg = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }

    const newHistory = [...messages, userMsg]
    setMessages(newHistory)
    setIsLoading(true)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: newHistory.map((m) => ({ role: m.role, content: m.content })),
          query,
        }),
      })

      if (response.ok) {
        const data = await response.json()
        setMessages((prev) => [
          ...prev,
          {
            id: `agent-${Date.now()}`,
            role: 'assistant',
            content: data.reply || 'I processed your inquiry.',
            toolExecuted: data.toolExecuted || null,
            toolResult: data.toolResult || null,
            engine: data.engine || 'agent',
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          },
        ])
      } else {
        throw new Error(`HTTP ${response.status}`)
      }
    } catch (err) {
      console.warn('Backend /api/chat error, switching to resilient client agent engine:', err.message)

      // Client-Side Resilient Agent Engine Fallback
      let clientReply = ''
      let clientTool = null
      let clientResult = null

      const lowerQ = query.toLowerCase()

      if (lowerQ.includes('brief') || lowerQ.includes('scope') || lowerQ.includes('proposal')) {
        clientTool = 'project_brief_generator'
        clientResult = toolGenerateProjectBrief({
          projectType: lowerQ.includes('ai') ? 'AI SaaS Platform' : lowerQ.includes('store') ? 'MERN E-Commerce Store' : 'Custom Web Application',
          description: query,
          features: ['Modern responsive UI', 'API & Database Integration', 'Authentication & Security'],
        })
        clientReply = `Here is a preliminary **Project Brief** generated for your inquiry:\n\n${clientResult.markdown}\n\nYou can copy, download, or submit this brief directly to Danial.`
      } else if (lowerQ.includes('project') || lowerQ.includes('store') || lowerQ.includes('ecommerce') || lowerQ.includes('saas') || lowerQ.includes('work')) {
        clientTool = 'project_recommendation'
        clientResult = toolProjectRecommendation({ intent: query, description: query })
        clientReply = `Here are Danial's verified projects that closely match your inquiry:`
      } else {
        const search = toolPortfolioSearch(query)
        clientTool = 'portfolio_search'
        clientResult = search
        clientReply = `Here is what I found in Danial's portfolio regarding your inquiry:`
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `agent-fallback-${Date.now()}`,
          role: 'assistant',
          content: clientReply,
          toolExecuted: clientTool,
          toolResult: clientResult,
          engine: 'client_knowledge_agent',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ])
    } finally {
      setIsLoading(false)
    }
  }

  const handleReset = () => {
    setMessages([INITIAL_WELCOME])
    setSubmissionFeedback(null)
  }

  // Format simple markdown (bold, links, bullet points, headers)
  const renderFormattedText = (text) => {
    if (!text) return null
    const lines = text.split('\n')

    return lines.map((line, lineIdx) => {
      // Markdown Headings
      if (line.startsWith('### ')) {
        return (
          <h4 key={lineIdx} className="font-editorial text-xs sm:text-sm font-bold text-[#FF884B] mt-2.5 mb-1">
            {line.replace('### ', '')}
          </h4>
        )
      }
      if (line.startsWith('## ') || line.startsWith('# ')) {
        return (
          <h3 key={lineIdx} className="font-editorial text-sm sm:text-base font-bold text-[#F9FAFB] mt-3 mb-1">
            {line.replace(/^#+ /, '')}
          </h3>
        )
      }

      // Blockquotes
      if (line.startsWith('> ')) {
        return (
          <blockquote key={lineIdx} className="border-l-2 border-[#FF5757]/60 pl-2.5 my-1.5 font-display text-[11px] text-[#9CA3AF] italic">
            {line.replace('> ', '')}
          </blockquote>
        )
      }

      // Bullet points
      const isBullet = line.trim().startsWith('- ') || line.trim().startsWith('* ')
      const content = isBullet ? line.trim().slice(2) : line

      // Process bold and markdown links
      const parts = content.split(/(\*\*.*?\*\*|\[.*?\]\(.*?\))/g)
      const renderedContent = parts.map((part, pIdx) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          return (
            <strong key={pIdx} className="text-[#F9FAFB] font-semibold">
              {part.slice(2, -2)}
            </strong>
          )
        }
        const linkMatch = part.match(/^\[(.*?)\]\((.*?)\)$/)
        if (linkMatch) {
          const [, linkText, linkUrl] = linkMatch
          return (
            <a
              key={pIdx}
              href={linkUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#FF884B] underline hover:text-[#F9FAFB] inline-flex items-center gap-0.5"
            >
              {linkText}
              <ArrowUpRight className="w-2.5 h-2.5 inline" />
            </a>
          )
        }
        return part
      })

      return (
        <span
          key={lineIdx}
          className={`block leading-relaxed min-h-[1.15em] ${
            isBullet ? 'flex items-start gap-1.5 pl-1.5 my-0.5' : ''
          }`}
        >
          {isBullet && <span className="text-[#FF5757] select-none">•</span>}
          <span className="flex-1">{renderedContent}</span>
        </span>
      )
    })
  }

  return (
    <>
      {/* Floating Trigger Button */}
      <div className="fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-50 flex items-center gap-3">
        {/* First-load tooltip */}
        <AnimatePresence>
          {showTooltip && !isOpen && (
            <motion.div
              initial={{ opacity: 0, x: 20, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="relative hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-full glass-panel border border-[#232738] shadow-glow-sm cursor-pointer"
              onClick={() => setIsOpen(true)}
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="font-display text-xs text-[#9CA3AF]">
                Chat with <strong className="text-[#F9FAFB]">DANIAL AI</strong>
              </span>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  setShowTooltip(false)
                }}
                className="text-[#6B7280] hover:text-[#F9FAFB] ml-1 p-0.5"
                title="Dismiss"
                aria-label="Dismiss tooltip"
              >
                <X className="w-3 h-3" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Floating Bubble — Bespoke Neural Prism AI Emblem */}
        <motion.button
          type="button"
          whileHover={{ scale: 1.07 }}
          whileTap={{ scale: 0.94 }}
          onClick={() => setIsOpen(!isOpen)}
          className="group relative rounded-full p-[1.5px] transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#FF5757]"
          style={{
            background: isOpen
              ? 'linear-gradient(135deg, #232738 0%, #343A52 100%)'
              : 'linear-gradient(135deg, #FF884B 0%, #FF5757 45%, #A855F7 100%)',
            boxShadow: isOpen
              ? '0 8px 24px rgba(0,0,0,0.5)'
              : '0 0 26px rgba(255, 87, 87, 0.35), 0 0 42px rgba(168, 85, 247, 0.25)',
          }}
          aria-label={isOpen ? 'Close Danial AI Chat' : 'Open Danial AI Chat'}
          aria-expanded={isOpen}
        >
          <span className="relative flex h-12 w-12 sm:h-13 sm:w-13 items-center justify-center rounded-full bg-[#0D101B] transition-colors duration-300 group-hover:bg-[#131728]">
            {isOpen ? (
              <Minimize2 className="w-5 h-5 text-[#FF884B]" />
            ) : (
              <>
                {/* Custom Geometric Neural Prism AI Logo */}
                <svg
                  viewBox="0 0 32 32"
                  fill="none"
                  className="w-6 h-6 sm:w-7 sm:h-7 transition-transform duration-500 group-hover:rotate-12"
                  aria-hidden="true"
                >
                  {/* Outer Hexagonal Neural Ring */}
                  <path
                    d="M16 3L27 9.5V22.5L16 29L5 22.5V9.5L16 3Z"
                    stroke="url(#danialAiRing)"
                    strokeWidth="1.5"
                    strokeOpacity="0.85"
                  />
                  {/* Inner Orbital Arc */}
                  <circle
                    cx="16"
                    cy="16"
                    r="8.5"
                    stroke="url(#danialAiCore)"
                    strokeWidth="0.9"
                    strokeDasharray="3 3"
                    strokeOpacity="0.65"
                  />
                  {/* Center 4-Point AI Spark Core */}
                  <path
                    d="M16 9L17.9 14.1L23 16L17.9 17.9L16 23L14.1 17.9L9 16L14.1 14.1L16 9Z"
                    fill="url(#danialAiCore)"
                  />
                  {/* Micro Neural Nodes */}
                  <circle cx="16" cy="3" r="1.6" fill="#FF884B" />
                  <circle cx="27" cy="22.5" r="1.5" fill="#A855F7" />
                  <circle cx="5" cy="22.5" r="1.5" fill="#FF5757" />
                  <defs>
                    <linearGradient id="danialAiRing" x1="5" y1="3" x2="27" y2="29" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#FF884B" />
                      <stop offset="0.5" stopColor="#FF5757" />
                      <stop offset="1" stopColor="#A855F7" />
                    </linearGradient>
                    <linearGradient id="danialAiCore" x1="9" y1="9" x2="23" y2="23" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#FFF5F0" />
                      <stop offset="0.45" stopColor="#FF884B" />
                      <stop offset="1" stopColor="#FF5757" />
                    </linearGradient>
                  </defs>
                </svg>

                {hasUnread && (
                  <span className="absolute -top-0.5 -right-0.5 flex h-3.5 w-3.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-400 border-2 border-[#090A10]"></span>
                  </span>
                )}
              </>
            )}
          </span>
        </motion.button>
      </div>

      {/* Chat Window Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 25, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: 'spring', damping: 25, stiffness: 320 }}
            className="fixed inset-x-2 bottom-20 sm:inset-auto sm:bottom-24 sm:right-6 z-50 sm:w-[440px] h-[82vh] max-h-[640px] flex flex-col rounded-2xl glass-panel border border-[#232738] shadow-glass overflow-hidden bg-[#090A10]/98 backdrop-blur-2xl"
            role="dialog"
            aria-modal="true"
            aria-label="Danial AI Portfolio Representative Chat"
          >
            {/* Header */}
            <div className="px-4 py-3 border-b border-[#232738] bg-[#10121C] flex items-center justify-between flex-shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="relative">
                  <div className="w-9 h-9 rounded-xl bg-[#151826] border border-[#FF5757]/30 flex items-center justify-center shadow-[0_0_14px_rgba(255,87,87,0.2)]">
                    <svg viewBox="0 0 32 32" fill="none" className="w-5 h-5" aria-hidden="true">
                      <path
                        d="M16 3L27 9.5V22.5L16 29L5 22.5V9.5L16 3Z"
                        stroke="url(#hdrAiRing)"
                        strokeWidth="1.6"
                      />
                      <path
                        d="M16 9.5L17.8 14.2L22.5 16L17.8 17.8L16 22.5L14.2 17.8L9.5 16L14.2 14.2L16 9.5Z"
                        fill="url(#hdrAiCore)"
                      />
                      <defs>
                        <linearGradient id="hdrAiRing" x1="5" y1="3" x2="27" y2="29" gradientUnits="userSpaceOnUse">
                          <stop stopColor="#FF884B" />
                          <stop offset="1" stopColor="#A855F7" />
                        </linearGradient>
                        <linearGradient id="hdrAiCore" x1="9.5" y1="9.5" x2="22.5" y2="22.5" gradientUnits="userSpaceOnUse">
                          <stop stopColor="#FF884B" />
                          <stop offset="1" stopColor="#FF5757" />
                        </linearGradient>
                      </defs>
                    </svg>
                  </div>
                  <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-[#10121C]" title="Online"></span>
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="font-editorial font-bold text-sm text-[#F9FAFB] tracking-wide">
                      DANIAL AI
                    </h3>
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#FF5757] fill-[#151826]" />
                    <span className="rounded-full bg-[#151826] border border-[#232738] px-1.5 py-0.2 font-mono text-[9px] text-[#FF884B] uppercase">
                      Agent
                    </span>
                  </div>
                  <p className="font-mono text-[10px] text-[#6B7280] flex items-center gap-1">
                    Verified Portfolio Representative
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={handleReset}
                  className="p-1.5 rounded-lg text-[#6B7280] hover:text-[#F9FAFB] hover:bg-white/5 transition-colors"
                  title="Reset Conversation"
                  aria-label="Reset Conversation"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 rounded-lg text-[#6B7280] hover:text-[#F9FAFB] hover:bg-white/5 transition-colors"
                  title="Close"
                  aria-label="Close Chat"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Quick WhatsApp Bar */}
            <div className="px-3.5 py-1.5 bg-[#10121C] border-b border-[#232738] flex items-center justify-between flex-shrink-0">
              <div className="flex items-center gap-1.5 text-[11px] text-emerald-400 font-display">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                Direct WhatsApp Channel
              </div>
              <a
                href="https://wa.me/923137525862"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] font-mono text-emerald-400 hover:text-emerald-300 flex items-center gap-0.5 underline transition-colors"
              >
                +92 313 7525862 <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-3.5 sm:p-4 space-y-3 font-display text-xs sm:text-sm custom-scrollbar">
              {messages.map((msg) => (
                <div key={msg.id} className="space-y-2">
                  <div
                    className={`flex gap-2 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    {msg.role === 'assistant' && (
                      <div className="w-6 h-6 rounded-full bg-[#151826] border border-[#232738] flex items-center justify-center shrink-0 mt-0.5 text-[#FF884B]">
                        <Bot className="w-3.5 h-3.5" />
                      </div>
                    )}

                    <div
                      className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl leading-relaxed text-xs sm:text-sm ${
                        msg.role === 'user'
                          ? 'bg-gradient-to-r from-[#FF5757] to-[#FF884B] text-white rounded-tr-xs shadow-sm font-medium'
                          : 'bg-[#10121C] border border-[#232738] text-[#F9FAFB] rounded-tl-xs'
                      }`}
                    >
                      {/* Tool Execution Tag */}
                      {msg.toolExecuted && (
                        <div className="mb-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#151826] border border-[#232738] text-[10px] font-mono text-[#FF884B]">
                          <Terminal className="w-3 h-3 text-[#FF884B]" />
                          <span>Tool: {msg.toolExecuted.replace(/_/g, ' ')}</span>
                        </div>
                      )}

                      {renderFormattedText(msg.content)}

                      {/* Message Footer Controls */}
                      <div className="mt-2 pt-1.5 border-t border-[#1C2030] flex items-center justify-between text-[10px] text-[#6B7280] font-mono">
                        <span>{msg.timestamp || ''}</span>
                        {msg.role === 'assistant' && (
                          <button
                            type="button"
                            onClick={() => handleCopyMessage(msg.id, msg.content)}
                            className="hover:text-[#F9FAFB] flex items-center gap-1 transition-colors px-1 py-0.5 rounded"
                            title="Copy reply"
                            aria-label="Copy reply"
                          >
                            {copiedId === msg.id ? (
                              <>
                                <Check className="w-3 h-3 text-emerald-400" />
                                <span className="text-emerald-400">Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3 h-3" />
                                <span>Copy</span>
                              </>
                            )}
                          </button>
                        )}
                      </div>
                    </div>

                    {msg.role === 'user' && (
                      <div className="w-6 h-6 rounded-full bg-[#1C2033] border border-[#232738] flex items-center justify-center shrink-0 mt-0.5 text-[#FF5757]">
                        <User className="w-3.5 h-3.5" />
                      </div>
                    )}
                  </div>

                  {/* INTERACTIVE WIDGET: Project Recommendations */}
                  {msg.toolExecuted === 'project_recommendation' && msg.toolResult?.recommendations && (
                    <div className="ml-8 my-2 space-y-2">
                      <div className="text-[11px] font-mono text-[#FF884B] uppercase tracking-wider flex items-center gap-1">
                        <Layers className="w-3 h-3 text-[#FF884B]" />
                        <span>Recommended Works</span>
                      </div>
                      <div className="grid gap-2">
                        {msg.toolResult.recommendations.map((proj) => (
                          <div
                            key={proj.id}
                            className="p-3 rounded-xl bg-[#151826] border border-[#232738] hover:border-[#FF5757] transition-all text-xs"
                          >
                            <div className="flex items-center justify-between">
                              <span className="font-editorial font-bold text-[#F9FAFB] text-xs">{proj.title}</span>
                              <span className="text-[9px] font-mono px-2 py-0.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-300">
                                {proj.status}
                              </span>
                            </div>
                            <p className="mt-1 text-[11px] text-[#9CA3AF] line-clamp-2">
                              {proj.shortDesc || proj.description}
                            </p>
                            <div className="mt-2 flex flex-wrap items-center gap-1.5">
                              {proj.tech?.slice(0, 3).map((t) => (
                                <span key={t} className="px-1.5 py-0.5 rounded bg-[#10121C] border border-[#232738] text-[9px] font-mono text-[#FF884B]">
                                  {t}
                                </span>
                              ))}
                              {proj.liveUrl && (
                                <a
                                  href={proj.liveUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="ml-auto text-[10px] font-mono text-[#FF884B] hover:text-[#F9FAFB] flex items-center gap-1 underline"
                                >
                                  Demo <ArrowUpRight className="w-2.5 h-2.5" />
                                </a>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* INTERACTIVE WIDGET: Project Brief Generator */}
                  {msg.toolExecuted === 'project_brief_generator' && msg.toolResult && (
                    <div className="ml-8 my-2 p-3.5 rounded-xl bg-[#151826] border border-[#232738] shadow-sm">
                      <div className="flex items-center justify-between border-b border-[#1C2030] pb-2 mb-2">
                        <div className="flex items-center gap-1.5 text-xs font-editorial font-bold text-[#F9FAFB]">
                          <FileText className="w-4 h-4 text-[#FF5757]" />
                          <span>Structured Project Brief</span>
                        </div>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#1C2033] border border-[#232738] text-[#FF884B]">
                          {msg.toolResult.complexity || 'Moderate'}
                        </span>
                      </div>

                      <p className="text-[11px] text-[#9CA3AF] font-display mb-3">
                        {msg.toolResult.summary || 'Architecture brief ready for download or submission.'}
                      </p>

                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleCopyMessage(`brief-${msg.id}`, msg.toolResult.markdown)}
                          className="px-2.5 py-1.5 rounded-lg bg-[#10121C] border border-[#232738] text-[11px] font-mono text-[#FF884B] hover:text-[#F9FAFB] hover:bg-[#1C2033] flex items-center gap-1 transition-all"
                        >
                          <Copy className="w-3 h-3" />
                          <span>Copy Brief</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDownloadBrief(msg.toolResult.markdown, msg.toolResult.title)}
                          className="px-2.5 py-1.5 rounded-lg bg-[#10121C] border border-[#232738] text-[11px] font-mono text-[#FF884B] hover:text-[#F9FAFB] hover:bg-[#1C2033] flex items-center gap-1 transition-all"
                        >
                          <Download className="w-3 h-3" />
                          <span>Download .md</span>
                        </button>

                        <button
                          type="button"
                          disabled={isSubmittingLead}
                          onClick={() => handleSubmitLeadFromChat(msg.toolResult)}
                          className="ml-auto px-3 py-1.5 rounded-lg btn-primary text-white text-[11px] font-mono font-semibold flex items-center gap-1 transition-all disabled:opacity-50"
                        >
                          <SendHorizontal className="w-3 h-3" />
                          <span>{isSubmittingLead ? 'Sending...' : 'Send to Danial'}</span>
                        </button>
                      </div>

                      {submissionFeedback && (
                        <div className={`mt-2.5 p-2 rounded-lg text-[11px] font-display flex items-start gap-1.5 ${submissionFeedback.success ? 'bg-emerald-950/60 text-emerald-300 border border-emerald-500/30' : 'bg-red-950/60 text-red-300 border border-red-500/30'}`}>
                          {submissionFeedback.success ? <CheckCircle2 className="w-3.5 h-3.5 mt-0.5 shrink-0 text-emerald-400" /> : <AlertCircle className="w-3.5 h-3.5 mt-0.5 shrink-0 text-red-400" />}
                          <span>{submissionFeedback.message}</span>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}

              {isLoading && (
                <div className="flex gap-2 justify-start items-center">
                  <div className="w-6 h-6 rounded-full bg-[#151826] border border-[#232738] flex items-center justify-center shrink-0 text-[#FF884B]">
                    <Bot className="w-3.5 h-3.5" />
                  </div>
                  <div className="bg-[#10121C] border border-[#232738] px-3.5 py-2 rounded-2xl rounded-tl-xs flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FF5757] animate-pulse"></span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FF884B] animate-pulse [animation-delay:200ms]"></span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#A855F7] animate-pulse [animation-delay:400ms]"></span>
                    <span className="text-[10px] font-mono text-[#6B7280] ml-1.5">Danial AI thinking...</span>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick Action Chips */}
            {messages.length <= 3 && (
              <div className="px-3 pb-2 pt-1 border-t border-[#232738] flex flex-wrap gap-1.5 flex-shrink-0 bg-[#090A10]">
                {QUICK_ACTIONS.map((action, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => handleSend(action.prompt)}
                    className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-[#10121C] border border-[#232738] text-[#FF884B] hover:bg-[#151826] hover:text-[#F9FAFB] hover:border-[#FF5757] transition-all text-left"
                  >
                    {action.label}
                  </button>
                ))}
              </div>
            )}

            {/* Input Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault()
                handleSend()
              }}
              className="p-3 border-t border-[#232738] bg-[#10121C] flex items-center gap-2 flex-shrink-0"
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about projects, skills, or generate a brief..."
                disabled={isLoading}
                className="flex-1 bg-[#090A10] border border-[#232738] rounded-xl px-3.5 py-2 text-xs text-[#F9FAFB] placeholder:text-[#6B7280] focus:outline-none focus:border-[#FF5757] focus:ring-1 focus:ring-[#FF5757] font-display transition-all disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={!input.trim() || isLoading}
                className="p-2 sm:p-2.5 rounded-xl btn-primary text-white disabled:opacity-40 disabled:cursor-not-allowed transition-all focus:outline-none focus:ring-2 focus:ring-[#FF5757]"
                title="Send message"
                aria-label="Send message"
              >
                <Send className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
